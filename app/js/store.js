// store.js — satu sumber kebenaran, disimpan di localStorage.

import { seed } from "./data.js";

const KUNCI = {
  income: "ak.income",
  budget: "ak.budget",
  expenses: "ak.expenses",
  goals: "ak.goals",
  bills: "ak.bills",
};

function baca(kunci) {
  try {
    const raw = localStorage.getItem(kunci);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

function tulis(kunci, nilai) {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai));
  } catch {
    /* penyimpanan penuh atau diblokir — biarkan jalan di memori */
  }
}

function idBaru(prefix) {
  return prefix + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

const awal = seed();

const state = {
  income: baca(KUNCI.income) ?? awal.income,
  budget: baca(KUNCI.budget) ?? awal.budget,
  expenses: baca(KUNCI.expenses) ?? awal.expenses,
  goals: baca(KUNCI.goals) ?? awal.goals,
  bills: baca(KUNCI.bills) ?? awal.bills,
};

// pastikan kunjungan pertama langsung punya isi tersimpan
if (baca(KUNCI.income) === undefined) tulis(KUNCI.income, state.income);
if (baca(KUNCI.budget) === undefined) tulis(KUNCI.budget, state.budget);
if (baca(KUNCI.expenses) === undefined) tulis(KUNCI.expenses, state.expenses);
if (baca(KUNCI.goals) === undefined) tulis(KUNCI.goals, state.goals);
if (baca(KUNCI.bills) === undefined) tulis(KUNCI.bills, state.bills);

const pendengar = new Set();

export function subscribe(fn) {
  pendengar.add(fn);
  return () => pendengar.delete(fn);
}

export function emit() {
  for (const fn of pendengar) {
    try {
      fn();
    } catch (err) {
      console.error("render gagal", err);
    }
  }
}

function simpan(semua = true) {
  if (semua) {
    tulis(KUNCI.income, state.income);
    tulis(KUNCI.budget, state.budget);
    tulis(KUNCI.expenses, state.expenses);
    tulis(KUNCI.goals, state.goals);
    tulis(KUNCI.bills, state.bills);
  }
  emit();
}

/* ---------------- pendapatan ---------------- */

export function getIncome() {
  return { ...state.income };
}

export function totalPemasukan() {
  return (Number(state.income.gaji) || 0) + (Number(state.income.tambahan) || 0);
}

export function setIncome(patch) {
  state.income = { ...state.income, ...patch };
  simpan();
}

/* ---------------- anggaran ---------------- */

export function getBudget() {
  return { ...state.budget };
}

export function setBudget(kat, nilai) {
  state.budget = { ...state.budget, [kat]: Math.max(0, Number(nilai) || 0) };
  simpan();
}

export function totalAnggaran() {
  return Object.values(state.budget).reduce((a, b) => a + (Number(b) || 0), 0);
}

/* ---------------- pengeluaran ---------------- */

export function getExpenses() {
  return state.expenses.slice();
}

export function pengeluaranBulan(ym = "2026-11") {
  return state.expenses.filter((e) => String(e.tanggal).slice(0, 7) === ym);
}

export function totalPengeluaran(ym = "2026-11") {
  return pengeluaranBulan(ym).reduce((a, e) => a + (Number(e.jumlah) || 0), 0);
}

export function tambahPengeluaran({ tanggal, kat, ket, jumlah }) {
  const entri = {
    id: idBaru("e"),
    tanggal: tanggal || "2026-11-28",
    kat: kat || "dapur",
    ket: (ket || "").trim() || "Pengeluaran",
    jumlah: Math.max(0, Math.round(Number(jumlah) || 0)),
  };
  state.expenses = [entri, ...state.expenses];
  simpan();
  return entri;
}

export function hapusPengeluaran(id) {
  state.expenses = state.expenses.filter((e) => e.id !== id);
  simpan();
}

export function ubahPengeluaran(id, patch) {
  state.expenses = state.expenses.map((e) => (e.id === id ? { ...e, ...patch } : e));
  simpan();
}

/* ---------------- tujuan tabungan ---------------- */

export function getGoals() {
  return state.goals.map((g) => ({ ...g }));
}

export function tambahTujuan({ nama, target, tempo }) {
  const baru = {
    id: idBaru("t"),
    nama: (nama || "").trim() || "Target baru",
    target: Math.max(1, Math.round(Number(target) || 0)),
    terkumpul: 0,
    tempo: tempo || "2027-12-31",
  };
  state.goals = [...state.goals, baru];
  simpan();
  return baru;
}

export function setorTujuan(id, jumlah) {
  const n = Math.max(0, Math.round(Number(jumlah) || 0));
  if (!n) return;
  state.goals = state.goals.map((g) =>
    g.id === id ? { ...g, terkumpul: Math.min(g.target, (Number(g.terkumpul) || 0) + n) } : g
  );
  simpan();
}

export function totalTerkumpul() {
  return state.goals.reduce((a, g) => a + (Number(g.terkumpul) || 0), 0);
}

/* ---------------- tagihan ---------------- */

export function getBills() {
  return state.bills.map((b) => ({ ...b }));
}

export function bayarTagihan(id) {
  state.bills = state.bills.map((b) => (b.id === id ? { ...b, lunas: true } : b));
  simpan();
}

export function totalTagihanBelum() {
  return state.bills
    .filter((b) => !b.lunas)
    .reduce((a, b) => a + (Number(b.jumlah) || 0), 0);
}

export function totalTagihanSemua() {
  return state.bills.reduce((a, b) => a + (Number(b.jumlah) || 0), 0);
}
