// ringkasan.js — tab pertama: sisa uang, tiga kartu, donat, tagihan terdekat.

import { rupiah, bedaHari } from "../money.js";
import { HARI_INI } from "../data.js";
import { gambarDonat, kategoriAktif } from "../donut.js";
import {
  subscribe,
  totalPemasukan,
  pengeluaranBulan,
  totalPengeluaran,
  totalTerkumpul,
  getBills,
} from "../store.js";

let sudahPasang = false;

export function pasangRingkasan() {
  if (sudahPasang) return;
  sudahPasang = true;

  subscribe(render);
  render();
}

export function render() {
  const masuk = totalPemasukan();
  const keluar = totalPengeluaran("2026-11");
  const ditabung = totalTerkumpul();
  const sisa = masuk - keluar;

  const hero = document.getElementById("sisa-hero");
  const catatan = document.getElementById("hero-catatan");
  const elMasuk = document.getElementById("masuk");
  const elKeluar = document.getElementById("keluar");
  const elDitabung = document.getElementById("ditabung");

  if (hero) {
    hero.textContent = rupiah(sisa);
    hero.classList.toggle("merah", sisa < 0);
  }

  if (elMasuk) elMasuk.textContent = rupiah(masuk);
  if (elKeluar) elKeluar.textContent = rupiah(keluar);
  if (elDitabung) elDitabung.textContent = rupiah(ditabung);

  if (catatan) {
    if (masuk <= 0) {
      catatan.textContent = "Isi pemasukan dulu di tab Kalkulator.";
    } else {
      const pakai = Math.round((keluar / masuk) * 100);
      catatan.textContent =
        sisa >= 0
          ? `Terpakai ${pakai}% dari pemasukan bulan ini.`
          : `Pengeluaran ${Math.abs(pakai - 100)}% lebih besar dari pemasukan.`;
    }
  }

  const wadahDonat = document.getElementById("donat");
  const legenda = document.getElementById("legenda-donat");
  if (wadahDonat && legenda) {
    gambarDonat(wadahDonat, kategoriAktif(pengeluaranBulan("2026-11")), legenda);
  }

  renderTerdekat();
}

function renderTerdekat() {
  const wadah = document.getElementById("tagihan-terdekat");
  if (!wadah) return;

  const daftar = getBills()
    .filter((b) => !b.lunas)
    .map((b) => ({ ...b, sisaHari: bedaHari(HARI_INI, b.tempo) }))
    .sort((a, b) => a.sisaHari - b.sisaHari)
    .slice(0, 3);

  wadah.textContent = "";

  if (!daftar.length) {
    const li = document.createElement("li");
    li.className = "kosong";
    li.textContent = "Semua tagihan sudah dibayar. Lega.";
    wadah.appendChild(li);
    return;
  }

  for (const b of daftar) {
    const li = document.createElement("li");

    const nama = document.createElement("span");
    nama.className = "dekat-nama";
    nama.textContent = b.nama;

    const kapan = document.createElement("span");
    kapan.className = "pil";
    if (b.sisaHari < 0) {
      kapan.classList.add("lewat");
      kapan.textContent = `terlambat ${Math.abs(b.sisaHari)} hari`;
    } else if (b.sisaHari === 0) {
      kapan.classList.add("dekat");
      kapan.textContent = "hari ini";
    } else {
      kapan.textContent = `${b.sisaHari} hari lagi`;
    }

    const nilai = document.createElement("span");
    nilai.className = "dekat-nilai";
    nilai.textContent = rupiah(b.jumlah);

    li.appendChild(nama);
    li.appendChild(kapan);
    li.appendChild(nilai);
    wadah.appendChild(li);
  }
}
