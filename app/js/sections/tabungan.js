// tabungan.js — tujuan tabungan dengan cincin kemajuan.

import { rupiah, tanggalPendek } from "../money.js";
import { HARI_INI } from "../data.js";
import { ringDenganTeks } from "../ring.js";
import { subscribe, getGoals, setorTujuan, tambahTujuan } from "../store.js";

let sudahPasang = false;

export function pasangTabungan() {
  if (sudahPasang) return;
  sudahPasang = true;

  const btn = document.getElementById("setor-btn");
  const inp = document.getElementById("setor");

  if (btn) {
    btn.addEventListener("click", () => {
      const jumlah = Number(inp ? inp.value : 0) || 0;
      if (!jumlah) {
        if (inp) inp.focus();
        return;
      }
      const tujuan = getGoals();
      if (!tujuan.length) return;
      setorTujuan(tujuan[0].id, jumlah);
      if (inp) inp.value = "";
    });
  }

  if (inp) {
    inp.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        if (btn) btn.click();
      }
    });
  }

  const form = document.getElementById("form-target");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const nama = document.getElementById("nama-target");
      const jumlah = document.getElementById("jumlah-target");
      const tanggal = document.getElementById("tanggal-target");

      const target = Number(jumlah ? jumlah.value : 0) || 0;
      if (!target) {
        if (jumlah) jumlah.focus();
        return;
      }

      tambahTujuan({
        nama: nama ? nama.value : "",
        target,
        tempo: tanggal && tanggal.value ? tanggal.value : "2027-12-31",
      });

      if (nama) nama.value = "";
      if (jumlah) jumlah.value = "";
      if (tanggal) tanggal.value = "2027-06-30";
    });
  }

  subscribe(render);
  render();
}

/** Perkiraan bulan sampai tempo, minimal 1. */
function bulanSampai(tempo) {
  const a = new Date(HARI_INI + "T00:00:00");
  const b = new Date(String(tempo) + "T00:00:00");
  if (isNaN(b.getTime())) return 1;
  let bulan = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
  if (b.getDate() > a.getDate()) bulan += 1;
  return Math.max(1, bulan);
}

export function render() {
  const wadah = document.getElementById("daftar-tujuan");
  if (!wadah) return;

  wadah.textContent = "";

  for (const g of getGoals()) {
    wadah.appendChild(buatKartu(g));
  }
}

function buatKartu(g) {
  const target = Number(g.target) || 0;
  const terkumpul = Math.min(Number(g.terkumpul) || 0, target || Infinity);
  const persen = target > 0 ? (terkumpul / target) * 100 : 0;
  const sisa = Math.max(0, target - terkumpul);
  const bulan = bulanSampai(g.tempo);
  const perBulan = Math.ceil(sisa / bulan);

  const kartu = document.createElement("article");
  kartu.className = "tujuan-kartu";
  kartu.setAttribute("data-id", g.id);

  const kepala = document.createElement("div");
  kepala.className = "tujuan-kepala";

  const ring = ringDenganTeks(84, 8);
  ring.atur(persen);

  const info = document.createElement("div");
  info.className = "tujuan-info";

  const nama = document.createElement("p");
  nama.className = "tujuan-nama";
  nama.textContent = g.nama;

  const tempo = document.createElement("p");
  tempo.className = "tujuan-tempo";
  tempo.textContent = "Target " + tanggalPendek(g.tempo);

  info.appendChild(nama);
  info.appendChild(tempo);

  kepala.appendChild(ring.kotak);
  kepala.appendChild(info);

  const teks = document.createElement("p");
  teks.className = "ring-teks";
  teks.textContent = `${rupiah(terkumpul)} dari ${rupiah(target)} · ${Math.round(persen)}%`;

  const setoran = document.createElement("p");
  setoran.className = "tujuan-setoran";
  if (sisa <= 0) {
    setoran.textContent = "Target tercapai. Mantap!";
  } else {
    setoran.textContent = `${rupiah(perBulan)} per bulan selama ${bulan} bulan`;
  }

  kartu.appendChild(kepala);
  kartu.appendChild(teks);
  kartu.appendChild(setoran);

  return kartu;
}
