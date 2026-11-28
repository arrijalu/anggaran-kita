// tagihan.js — kartu tagihan, hitung mundur, dan aturan 50-30-20.

import { rupiah, bedaHari } from "../money.js";
import { HARI_INI } from "../data.js";
import {
  subscribe,
  getBills,
  bayarTagihan,
  totalTagihanBelum,
  totalPemasukan,
} from "../store.js";

let sudahPasang = false;

export function pasangTagihan() {
  if (sudahPasang) return;
  sudahPasang = true;

  subscribe(render);
  render();
}

export function render() {
  renderDaftar();
  renderAturan();
}

function renderDaftar() {
  const wadah = document.getElementById("daftar-tagihan");
  const totalEl = document.getElementById("total-tagihan");
  if (!wadah) return;

  const daftar = getBills().map((b) => ({ ...b, sisaHari: bedaHari(HARI_INI, b.tempo) }));
  daftar.sort((a, b) => {
    if (a.lunas !== b.lunas) return a.lunas ? 1 : -1;
    return a.sisaHari - b.sisaHari;
  });

  wadah.textContent = "";

  for (const b of daftar) {
    wadah.appendChild(buatKartu(b));
  }

  if (totalEl) totalEl.textContent = rupiah(totalTagihanBelum());
}

function buatKartu(b) {
  const kartu = document.createElement("article");
  kartu.className = "tagihan-kartu";
  if (b.lunas) kartu.classList.add("lunas");

  const atas = document.createElement("div");
  atas.className = "tagihan-atas";

  const nama = document.createElement("p");
  nama.className = "tagihan-nama";
  nama.textContent = b.nama;

  const pil = document.createElement("span");
  pil.className = "pil";

  if (b.lunas) {
    pil.classList.add("lunas");
    pil.textContent = "sudah dibayar";
  } else if (b.sisaHari < 0) {
    pil.classList.add("lewat");
    pil.textContent = `terlambat ${Math.abs(b.sisaHari)} hari`;
  } else if (b.sisaHari === 0) {
    pil.classList.add("dekat");
    pil.textContent = "hari ini";
  } else if (b.sisaHari <= 7) {
    pil.classList.add("dekat");
    pil.textContent = `${b.sisaHari} hari lagi`;
  } else {
    pil.textContent = `${b.sisaHari} hari lagi`;
  }

  atas.appendChild(nama);
  atas.appendChild(pil);

  const jumlah = document.createElement("p");
  jumlah.className = "tagihan-jumlah";
  jumlah.textContent = rupiah(b.jumlah);

  const bawah = document.createElement("div");
  bawah.className = "tagihan-bawah";

  const tempo = document.createElement("span");
  tempo.className = "entri-kat";
  tempo.textContent = "Jatuh tempo " + formatTempo(b.tempo);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bayar";
  btn.textContent = b.lunas ? "Lunas" : "Sudah bayar";
  btn.disabled = Boolean(b.lunas);
  btn.addEventListener("click", () => bayarTagihan(b.id));

  bawah.appendChild(tempo);
  bawah.appendChild(btn);

  kartu.appendChild(atas);
  kartu.appendChild(jumlah);
  kartu.appendChild(bawah);

  return kartu;
}

function formatTempo(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y) return iso;
  const bulan = [
    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
    "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
  ];
  return `${d} ${bulan[m - 1]} ${y}`;
}

function renderAturan() {
  const masuk = totalPemasukan();

  const isi = (id, persen) => {
    const kartu = document.getElementById(id);
    if (!kartu) return;
    const angka = kartu.querySelector(".aturan-angka");
    if (angka) angka.textContent = rupiah(Math.round((masuk * persen) / 100));
  };

  isi("kebutuhan", 50);
  isi("keinginan", 30);
  isi("tabungan", 20);
}
