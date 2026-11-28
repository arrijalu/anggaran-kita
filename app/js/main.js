// main.js — titik masuk: pasang tab dan semua bagian.

import { pasangTabs } from "./tabs.js";
import { pasangRingkasan, render as renderRingkasan } from "./sections/ringkasan.js";
import { pasangKalkulator } from "./sections/kalkulator.js";
import { pasangPengeluaran } from "./sections/pengeluaran.js";
import { pasangTabungan } from "./sections/tabungan.js";
import { pasangTagihan } from "./sections/tagihan.js";

function mulai() {
  pasangTabs();

  pasangRingkasan();
  pasangKalkulator();
  pasangPengeluaran();
  pasangTabungan();
  pasangTagihan();

  // gambar ulang ringkasan sekali lagi setelah semua bagian siap
  renderRingkasan();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mulai, { once: true });
} else {
  mulai();
}
