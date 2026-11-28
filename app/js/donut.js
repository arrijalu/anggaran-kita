// donut.js — donat kategori sebagai SVG inline.

import { rupiah } from "./money.js";
import { KATEGORI, warnaKategori, namaKategori } from "./data.js";

const NS = "http://www.w3.org/2000/svg";

function el(nama, attrs) {
  const n = document.createElementNS(NS, nama);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
}

/**
 * Gambar donat dari daftar {kat, total}.
 * @param {SVGElement} wadah elemen #donat
 * @param {Array<{kat:string,total:number}>} data
 * @param {HTMLElement} legenda elemen #legenda-donat
 */
export function gambarDonat(wadah, data, legenda) {
  const ukuran = 200;
  const tengah = ukuran / 2;
  const luar = 84;
  const dalam = 54;

  const bersih = data.filter((d) => Number(d.total) > 0);
  const total = bersih.reduce((a, d) => a + Number(d.total), 0);

  wadah.textContent = "";

  const svg = el("svg", {
    viewBox: `0 0 ${ukuran} ${ukuran}`,
    width: ukuran,
    height: ukuran,
    role: "img",
    "aria-label": "Sebaran pengeluaran per kategori",
  });

  if (total <= 0) {
    svg.appendChild(el("circle", {
      cx: tengah, cy: tengah, r: (luar + dalam) / 2,
      fill: "none", stroke: "#f2efe6", "stroke-width": luar - dalam,
    }));
    wadah.appendChild(svg);
    legenda.textContent = "";
    const li = document.createElement("li");
    li.className = "kosong";
    li.textContent = "Belum ada pengeluaran bulan ini.";
    legenda.appendChild(li);
    return;
  }

  // cincin latar
  svg.appendChild(el("circle", {
    cx: tengah, cy: tengah, r: (luar + dalam) / 2,
    fill: "none", stroke: "#f6f3ea", "stroke-width": luar - dalam,
  }));

  const jariJari = (luar + dalam) / 2;
  const keliling = 2 * Math.PI * jariJari;
  let mulai = 0;

  for (const d of bersih) {
    const bagian = Number(d.total) / total;
    const panjang = bagian * keliling;
    const irisan = el("circle", {
      cx: tengah,
      cy: tengah,
      r: jariJari,
      fill: "none",
      stroke: warnaKategori(d.kat),
      "stroke-width": luar - dalam,
      "stroke-dasharray": `${Math.max(panjang - 2, 0.5)} ${keliling}`,
      "stroke-dashoffset": -mulai,
      transform: `rotate(-90 ${tengah} ${tengah})`,
    });
    const judul = el("title", {});
    judul.textContent = `${namaKategori(d.kat)}: ${rupiah(d.total)}`;
    irisan.appendChild(judul);
    svg.appendChild(irisan);
    mulai += panjang;
  }

  // lubang tengah berwarna latar
  svg.appendChild(el("circle", {
    cx: tengah, cy: tengah, r: dalam - 6,
    fill: "#ffffff",
  }));

  const t1 = el("text", {
    x: tengah, y: tengah - 6,
    "text-anchor": "middle",
    "font-size": "10",
    fill: "#8a949e",
    "font-family": "inherit",
  });
  t1.textContent = "total";

  const t2 = el("text", {
    x: tengah, y: tengah + 12,
    "text-anchor": "middle",
    "font-size": "14",
    "font-weight": "700",
    fill: "#1f2933",
    "font-family": "inherit",
  });
  t2.textContent = ringkasKecil(total);

  svg.appendChild(t1);
  svg.appendChild(t2);
  wadah.appendChild(svg);

  // legenda
  legenda.textContent = "";
  const urut = bersih.slice().sort((a, b) => b.total - a.total);
  for (const d of urut) {
    const li = document.createElement("li");

    const warna = document.createElement("span");
    warna.className = "warna";
    warna.style.background = warnaKategori(d.kat);

    const nama = document.createElement("span");
    nama.className = "nama";
    nama.textContent = namaKategori(d.kat);

    const nilai = document.createElement("span");
    nilai.className = "nilai";
    nilai.textContent = rupiah(d.total);

    li.appendChild(warna);
    li.appendChild(nama);
    li.appendChild(nilai);
    legenda.appendChild(li);
  }
}

function ringkasKecil(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".", ",") + " jt";
  if (n >= 1_000) return Math.round(n / 1_000) + " rb";
  return String(n);
}

export function kategoriAktif(expenses) {
  const peta = new Map();
  for (const e of expenses) {
    const k = e.kat || "lainnya";
    peta.set(k, (peta.get(k) || 0) + (Number(e.jumlah) || 0));
  }
  const hasil = [];
  for (const k of KATEGORI) {
    if (peta.has(k.id)) hasil.push({ kat: k.id, total: peta.get(k.id) });
  }
  return hasil;
}
