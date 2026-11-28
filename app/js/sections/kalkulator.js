// kalkulator.js — wizard tiga langkah untuk rencana bulanan.

import { rupiah, parseAngka } from "../money.js";
import { KATEGORI } from "../data.js";
import { getIncome, getBudget, setIncome, setBudget, totalPemasukan } from "../store.js";

let langkah = 1;
let sudahPasang = false;
let batasLangkah = 3;

export function pasangKalkulator() {
  if (sudahPasang) return;
  sudahPasang = true;

  bangunChip();
  isiDariState();

  const gaji = document.getElementById("gaji");
  const tambahan = document.getElementById("tambahan");

  if (gaji) {
    gaji.addEventListener("input", () => {
      setIncome({ gaji: parseAngka(gaji.value) });
      hitung();
    });
  }

  if (tambahan) {
    tambahan.addEventListener("input", () => {
      setIncome({ tambahan: parseAngka(tambahan.value) });
      hitung();
    });
  }

  document.querySelectorAll(".chip-input").forEach((inp) => {
    inp.addEventListener("input", () => {
      const kat = inp.getAttribute("data-kat");
      if (!kat) return;
      setBudget(kat, parseAngka(inp.value));
      hitung();
    });
  });

  const next = document.getElementById("langkah-next");
  const back = document.getElementById("langkah-back");

  if (next) {
    next.addEventListener("click", () => {
      if (langkah >= batasLangkah) return;
      pindah(langkah + 1);
    });
  }

  if (back) {
    back.addEventListener("click", () => {
      if (langkah <= 1) return;
      pindah(langkah - 1);
    });
  }

  pindah(1);
  hitung();
}

function bangunChip() {
  const wadah = document.getElementById("chip-grid");
  if (!wadah) return;
  wadah.textContent = "";

  for (const k of KATEGORI) {
    const baris = document.createElement("label");
    baris.className = "chip-baris";

    const nama = document.createElement("span");
    nama.className = "chip-nama";
    nama.textContent = k.nama;

    const inp = document.createElement("input");
    inp.type = "number";
    inp.className = "chip-input";
    inp.setAttribute("data-kat", k.id);
    inp.min = "0";
    inp.step = "50000";
    inp.inputMode = "numeric";
    inp.placeholder = "0";

    baris.appendChild(nama);
    baris.appendChild(inp);
    wadah.appendChild(baris);
  }
}

function isiDariState() {
  const inc = getIncome();
  const gaji = document.getElementById("gaji");
  const tambahan = document.getElementById("tambahan");
  if (gaji && !gaji.value) gaji.value = String(inc.gaji ?? 0);
  if (tambahan && !tambahan.value) tambahan.value = String(inc.tambahan ?? 0);

  const budget = getBudget();
  document.querySelectorAll(".chip-input").forEach((inp) => {
    const kat = inp.getAttribute("data-kat");
    if (kat && !inp.value) {
      const v = Number(budget[kat]) || 0;
      inp.value = v ? String(v) : "";
    }
  });
}

function pindah(n) {
  langkah = Math.max(1, Math.min(batasLangkah, n));

  for (let i = 1; i <= batasLangkah; i++) {
    const panel = document.getElementById("langkah-" + i);
    if (panel) panel.hidden = i !== langkah;
  }

  document.querySelectorAll(".langkah-titik").forEach((t) => {
    const n2 = Number(t.getAttribute("data-langkah"));
    t.classList.toggle("aktif", n2 === langkah);
    t.classList.toggle("selesai", n2 < langkah);
  });

  const next = document.getElementById("langkah-next");
  const back = document.getElementById("langkah-back");

  if (back) back.disabled = langkah === 1;

  if (next) {
    next.disabled = langkah === batasLangkah;
    next.textContent = langkah === batasLangkah ? "Selesai" : "Lanjut";
  }

  if (langkah === batasLangkah) hitung();
}

function bacaRencana() {
  const hasil = {};
  let total = 0;
  document.querySelectorAll(".chip-input").forEach((inp) => {
    const kat = inp.getAttribute("data-kat");
    const v = Math.max(0, parseAngka(inp.value));
    if (kat) hasil[kat] = v;
    total += v;
  });
  return { rincian: hasil, total };
}

export function hitung() {
  const masuk = totalPemasukan();
  const { total } = bacaRencana();
  const sisa = masuk - total;

  const elRencana = document.getElementById("hasil-rencana");
  const elSisa = document.getElementById("hasil-sisa");
  const elBagian = document.getElementById("hasil-bagian");
  const elVerdict = document.getElementById("verdict");
  const elTip = document.getElementById("verdict-tip");

  if (elRencana) elRencana.textContent = rupiah(total);
  if (elSisa) {
    elSisa.textContent = rupiah(sisa);
    elSisa.classList.toggle("merah", sisa < 0);
  }

  const bagian = masuk > 0 ? Math.round((total / masuk) * 100) : 0;
  if (elBagian) elBagian.textContent = bagian + "%";

  let teks = "masih aman";
  let kelas = "";
  let tip = "Rencana ini masih punya ruang. Sisihkan sebagian untuk tabungan.";

  if (sisa < 0) {
    teks = "melebihi pemasukan";
    kelas = "bahaya";
    tip = "Rencananya lebih besar dari uang yang masuk. Kurangi satu-dua kategori dulu.";
  } else if (bagian > 90) {
    teks = "harus dirapikan";
    kelas = "waspada";
    tip = "Hampir semua pemasukan terpakai. Longgarkan sedikit untuk kejadian tak terduga.";
  }

  if (elVerdict) {
    elVerdict.textContent = teks;
    elVerdict.classList.remove("waspada", "bahaya");
    if (kelas) elVerdict.classList.add(kelas);
  }

  if (elTip) elTip.textContent = tip;
}
