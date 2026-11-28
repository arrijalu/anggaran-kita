// pengeluaran.js — catat cepat dan daftar per tanggal.

import { rupiah, tanggalPanjang, parseAngka } from "../money.js";
import { KATEGORI, warnaKategori, namaKategori, HARI_INI } from "../data.js";
import {
  subscribe,
  pengeluaranBulan,
  totalPengeluaran,
  tambahPengeluaran,
  hapusPengeluaran,
} from "../store.js";

let katTerpilih = "dapur";
let sudahPasang = false;

export function pasangPengeluaran() {
  if (sudahPasang) return;
  sudahPasang = true;

  bangunChip();

  const catat = document.getElementById("catat");
  if (catat) {
    catat.addEventListener("click", () => {
      const ket = document.getElementById("keterangan");
      const jml = document.getElementById("jumlah");
      const jumlah = parseAngka(jml ? jml.value : 0);

      if (!jumlah) {
        if (jml) {
          jml.focus();
          jml.classList.add("salah");
          setTimeout(() => jml.classList.remove("salah"), 900);
        }
        return;
      }

      tambahPengeluaran({
        tanggal: HARI_INI,
        kat: katTerpilih,
        ket: ket ? ket.value : "",
        jumlah,
      });

      if (ket) ket.value = "";
      if (jml) jml.value = "";
      if (ket) ket.focus();
    });
  }

  const jml = document.getElementById("jumlah");
  if (jml) {
    jml.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        const btn = document.getElementById("catat");
        if (btn) btn.click();
      }
    });
  }

  subscribe(render);
  render();
}

function bangunChip() {
  const wadah = document.getElementById("kat-chips");
  if (!wadah) return;
  wadah.textContent = "";

  for (const k of KATEGORI) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-kat";
    btn.setAttribute("data-kat", k.id);
    btn.classList.toggle("aktif", k.id === katTerpilih);

    const tanda = document.createElement("span");
    tanda.className = "chip-tanda";
    tanda.style.background = k.warna;

    btn.appendChild(tanda);
    btn.appendChild(document.createTextNode(k.nama));

    btn.addEventListener("click", () => {
      katTerpilih = k.id;
      document.querySelectorAll("#kat-chips .chip-kat").forEach((b) => {
        b.classList.toggle("aktif", b.getAttribute("data-kat") === katTerpilih);
      });
    });

    wadah.appendChild(btn);
  }
}

export function render() {
  const wadah = document.getElementById("daftar-entri");
  const totalEl = document.getElementById("total-keluar");
  if (!wadah) return;

  const daftar = pengeluaranBulan("2026-11");

  if (totalEl) totalEl.textContent = rupiah(totalPengeluaran("2026-11"));

  wadah.textContent = "";

  if (!daftar.length) {
    const p = document.createElement("p");
    p.className = "kosong";
    p.textContent = "Belum ada pengeluaran tercatat bulan ini.";
    wadah.appendChild(p);
    return;
  }

  // kelompokkan per tanggal, tanggal terbaru di atas
  const peta = new Map();
  for (const e of daftar) {
    if (!peta.has(e.tanggal)) peta.set(e.tanggal, []);
    peta.get(e.tanggal).push(e);
  }

  const tanggalUrut = Array.from(peta.keys()).sort((a, b) => (a < b ? 1 : -1));

  for (const tgl of tanggalUrut) {
    const grup = document.createElement("div");
    grup.className = "grup-tanggal";

    const judul = document.createElement("p");
    judul.className = "grup-tanggal-judul";
    judul.textContent = tanggalPanjang(tgl);
    grup.appendChild(judul);

    const isi = peta.get(tgl).slice().sort((a, b) => (a.id < b.id ? 1 : -1));

    for (const e of isi) {
      grup.appendChild(buatBaris(e));
    }

    wadah.appendChild(grup);
  }
}

function buatBaris(e) {
  const baris = document.createElement("div");
  baris.className = "entri";
  baris.setAttribute("data-id", e.id);

  const tanda = document.createElement("span");
  tanda.className = "entri-tanda";
  tanda.style.background = warnaKategori(e.kat);

  const isi = document.createElement("div");
  isi.className = "entri-isi";

  const ket = document.createElement("p");
  ket.className = "entri-ket";
  ket.textContent = e.ket;

  const kat = document.createElement("p");
  kat.className = "entri-kat";
  kat.textContent = namaKategori(e.kat);

  isi.appendChild(ket);
  isi.appendChild(kat);

  const nilai = document.createElement("span");
  nilai.className = "entri-nilai";
  nilai.textContent = rupiah(e.jumlah);

  const hapus = document.createElement("button");
  hapus.type = "button";
  hapus.className = "hapus";
  hapus.setAttribute("aria-label", "Hapus " + e.ket);
  hapus.textContent = "×";
  hapus.addEventListener("click", () => hapusPengeluaran(e.id));

  baris.appendChild(tanda);
  baris.appendChild(isi);
  baris.appendChild(nilai);
  baris.appendChild(hapus);

  return baris;
}
