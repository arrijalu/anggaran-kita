// tabs.js — tab bar berbasis location.hash.

const TAB = ["ringkasan", "kalkulator", "pengeluaran", "tabungan", "tagihan"];
const DEFAULT = "ringkasan";

export function tabAktif() {
  const h = String(location.hash || "").replace(/^#/, "");
  const nama = h.replace(/^tab-/, "");
  return TAB.includes(nama) ? nama : DEFAULT;
}

export function tampilkanTab(nama) {
  const aktif = TAB.includes(nama) ? nama : DEFAULT;

  for (const n of TAB) {
    const panel = document.getElementById("tab-" + n);
    if (panel) panel.hidden = n !== aktif;
  }

  document.querySelectorAll(".tab-bar a").forEach((a) => {
    const t = a.getAttribute("data-tab");
    a.classList.toggle("aktif", t === aktif);
    if (t === aktif) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function pasangTabs() {
  document.querySelectorAll(".tab-bar a").forEach((a) => {
    a.addEventListener("click", (ev) => {
      const t = a.getAttribute("data-tab");
      if (!t) return;
      // biarkan hash berubah sendiri; cukup pastikan panel berganti
      if (location.hash === "#tab-" + t) {
        ev.preventDefault();
        tampilkanTab(t);
      }
    });
  });

  window.addEventListener("hashchange", () => tampilkanTab(tabAktif()));
  tampilkanTab(tabAktif());
}
