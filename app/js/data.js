// data.js — data awal rumah tangga (dipakai saat kunjungan pertama).

export const HARI_INI = "2026-11-28";

export const KATEGORI = [
  { id: "dapur",        nama: "Dapur",        warna: "#4f46e5" },
  { id: "transportasi", nama: "Transportasi", warna: "#84cc16" },
  { id: "pendidikan",   nama: "Pendidikan",   warna: "#0ea5e9" },
  { id: "kesehatan",    nama: "Kesehatan",    warna: "#14b8a6" },
  { id: "tagihan",      nama: "Tagihan",      warna: "#f59e0b" },
  { id: "arisan",       nama: "Arisan",       warna: "#a855f7" },
  { id: "zakat",        nama: "Zakat",        warna: "#e11d48" },
  { id: "hiburan",      nama: "Hiburan",      warna: "#f97316" },
];

export const KATEGORI_MAP = KATEGORI.reduce((acc, k) => {
  acc[k.id] = k;
  return acc;
}, {});

export function warnaKategori(id) {
  return (KATEGORI_MAP[id] && KATEGORI_MAP[id].warna) || "#94a3b8";
}

export function namaKategori(id) {
  return (KATEGORI_MAP[id] && KATEGORI_MAP[id].nama) || "Lainnya";
}

export const PENDAPATAN = {
  gaji: 6_000_000,
  tambahan: 750_000,
};

export const ANGGARAN = {
  dapur: 1_500_000,
  transportasi: 400_000,
  pendidikan: 500_000,
  kesehatan: 250_000,
  tagihan: 700_000,
  arisan: 200_000,
  zakat: 150_000,
  hiburan: 300_000,
};

export const PENGELUARAN = [
  { id: "e1",  tanggal: "2026-11-02", kat: "dapur",        ket: "Belanja bulanan di pasar",      jumlah: 620_000 },
  { id: "e2",  tanggal: "2026-11-03", kat: "transportasi", ket: "Bensin motor",                  jumlah: 45_000 },
  { id: "e3",  tanggal: "2026-11-04", kat: "tagihan",      ket: "Token listrik",                 jumlah: 150_000 },
  { id: "e4",  tanggal: "2026-11-05", kat: "pendidikan",   ket: "Buku sekolah anak",             jumlah: 85_000 },
  { id: "e5",  tanggal: "2026-11-07", kat: "dapur",        ket: "Sayur dan buah",                jumlah: 78_000 },
  { id: "e6",  tanggal: "2026-11-08", kat: "transportasi", ket: "Parkir dan tol",                jumlah: 32_000 },
  { id: "e7",  tanggal: "2026-11-10", kat: "kesehatan",    ket: "Vitamin dan obat",              jumlah: 96_000 },
  { id: "e8",  tanggal: "2026-11-11", kat: "arisan",       ket: "Setoran arisan RT",             jumlah: 200_000 },
  { id: "e9",  tanggal: "2026-11-13", kat: "dapur",        ket: "Beras dan minyak",              jumlah: 210_000 },
  { id: "e10", tanggal: "2026-11-15", kat: "hiburan",      ket: "Nonton bareng",                 jumlah: 75_000 },
  { id: "e11", tanggal: "2026-11-17", kat: "transportasi", ket: "Servis motor",                  jumlah: 130_000 },
  { id: "e12", tanggal: "2026-11-19", kat: "zakat",        ket: "Zakat penghasilan",             jumlah: 150_000 },
  { id: "e13", tanggal: "2026-11-21", kat: "dapur",        ket: "Lauk mingguan",                 jumlah: 165_000 },
  { id: "e14", tanggal: "2026-11-23", kat: "pendidikan",   ket: "Les tambahan",                  jumlah: 250_000 },
  { id: "e15", tanggal: "2026-11-25", kat: "tagihan",      ket: "Iuran sampah dan keamanan",     jumlah: 60_000 },
  { id: "e16", tanggal: "2026-11-27", kat: "hiburan",      ket: "Kuota internet keluarga",       jumlah: 100_000 },
];

export const TUJUAN = [
  {
    id: "t1",
    nama: "Dana darurat",
    target: 6_000_000,
    terkumpul: 1_200_000,
    tempo: "2027-06-30",
  },
  {
    id: "t2",
    nama: "Motor baru",
    target: 25_000_000,
    terkumpul: 4_000_000,
    tempo: "2027-12-31",
  },
];

export const TAGIHAN = [
  { id: "b1", nama: "Listrik",  jumlah: 320_000, tempo: "2026-11-25", lunas: false },
  { id: "b2", nama: "Air",      jumlah: 145_000, tempo: "2026-11-30", lunas: false },
  { id: "b3", nama: "Internet", jumlah: 350_000, tempo: "2026-12-02", lunas: false },
  { id: "b4", nama: "Sekolah",  jumlah: 450_000, tempo: "2026-12-05", lunas: false },
  { id: "b5", nama: "Arisan",   jumlah: 200_000, tempo: "2026-11-20", lunas: false },
  { id: "b6", nama: "Zakat",    jumlah: 150_000, tempo: "2026-12-10", lunas: false },
];

export function seed() {
  return {
    income: { gaji: PENDAPATAN.gaji, tambahan: PENDAPATAN.tambahan },
    budget: { ...ANGGARAN },
    expenses: PENGELUARAN.map((e) => ({ ...e })),
    goals: TUJUAN.map((t) => ({ ...t })),
    bills: TAGIHAN.map((b) => ({ ...b })),
  };
}
