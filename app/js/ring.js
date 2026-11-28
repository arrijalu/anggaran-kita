// ring.js — cincin kemajuan untuk kartu tujuan tabungan.

const NS = "http://www.w3.org/2000/svg";

function svgEl(nama, attrs) {
  const n = document.createElementNS(NS, nama);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
}

/**
 * Buat cincin SVG. Mengembalikan {svg, atur(persen)}.
 */
export function buatRing(ukuran = 84, tebal = 8) {
  const tengah = ukuran / 2;
  const r = tengah - tebal / 2;
  const keliling = 2 * Math.PI * r;

  const svg = svgEl("svg", {
    class: "ring",
    viewBox: `0 0 ${ukuran} ${ukuran}`,
    width: ukuran,
    height: ukuran,
    role: "img",
    "aria-label": "Kemajuan tabungan",
  });

  svg.appendChild(svgEl("circle", {
    class: "ring-latar",
    cx: tengah,
    cy: tengah,
    r,
    fill: "none",
    "stroke-width": tebal,
  }));

  const isi = svgEl("circle", {
    class: "ring-isi",
    cx: tengah,
    cy: tengah,
    r,
    fill: "none",
    "stroke-width": tebal,
    "stroke-dasharray": String(keliling),
    "stroke-dashoffset": String(keliling),
  });

  svg.appendChild(isi);

  function atur(persen) {
    const p = Math.max(0, Math.min(100, Number(persen) || 0));
    isi.setAttribute("stroke-dashoffset", String(keliling * (1 - p / 100)));
  }

  return { svg, atur, keliling, jariJari: r };
}

/**
 * Bungkus ring + angka persen di tengah.
 * @returns {{kotak: HTMLElement, atur: (p:number)=>void}}
 */
export function ringDenganTeks(ukuran = 84, tebal = 8) {
  const { svg, atur } = buatRing(ukuran, tebal);

  const kotak = document.createElement("div");
  kotak.className = "ring-bungkus";

  const label = document.createElement("span");
  label.className = "ring-persen";
  label.textContent = "0%";

  kotak.appendChild(svg);
  kotak.appendChild(label);

  return {
    kotak,
    atur(p) {
      const bulat = Math.round(Math.max(0, Math.min(100, Number(p) || 0)));
      atur(bulat);
      label.textContent = bulat + "%";
    },
  };
}
