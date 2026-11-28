// money.js — format angka Rupiah dan pembacaan input.

/** Format penuh: 6750000 -> "Rp 6.750.000" */
export function rupiah(n) {
  const v = Math.round(Number(n) || 0);
  const neg = v < 0;
  const s = String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (neg ? "-Rp " : "Rp ") + s;
}

/** Bentuk pendek: 6750000 -> "Rp 6,75 jt", 750000 -> "Rp 750 rb" */
export function ringkas(n) {
  const v = Math.round(Number(n) || 0);
  const neg = v < 0;
  const a = Math.abs(v);
  let out;
  if (a >= 1_000_000_000) {
    out = "Rp " + (a / 1_000_000_000).toFixed(2).replace(".", ",") + " M";
  } else if (a >= 1_000_000) {
    out = "Rp " + (a / 1_000_000).toFixed(2).replace(".", ",") + " jt";
  } else if (a >= 1_000) {
    out = "Rp " + Math.round(a / 1_000) + " rb";
  } else {
    out = "Rp " + a;
  }
  return neg ? "-" + out : out;
}

/** Baca teks bebas jadi angka: "Rp 1.200.000" -> 1200000 */
export function parseAngka(text) {
  if (typeof text === "number") return isFinite(text) ? text : 0;
  if (!text) return 0;
  const bersih = String(text).replace(/[^\d,-]/g, "").replace(/\./g, "").replace(",", ".");
  const n = Number(bersih);
  return isFinite(n) ? n : 0;
}

/** Persen bulat, dibatasi 0..100 bila diminta. */
export function persen(bagian, total, batasi = true) {
  const t = Number(total) || 0;
  if (t <= 0) return 0;
  const p = (Number(bagian) / t) * 100;
  if (!batasi) return p;
  return Math.max(0, Math.min(100, p));
}

/** Selisih hari dari dua tanggal ISO (b - a), dibulatkan. */
export function bedaHari(aIso, bIso) {
  const a = new Date(aIso + "T00:00:00");
  const b = new Date(bIso + "T00:00:00");
  return Math.round((b - a) / 86400000);
}

/** "2026-11-05" -> "5 November 2026" */
const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export function tanggalPanjang(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return d + " " + BULAN[m - 1] + " " + y;
}

export function tanggalPendek(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return d + " " + BULAN[m - 1].slice(0, 3) + " " + y;
}
