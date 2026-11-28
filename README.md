[![make.fun - best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/arrijalu/anggaran-kita/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/arrijalu/anggaran-kita/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Anggaran Kita

Situs anggaran rumah tangga satu halaman untuk pasangan muda di Surabaya. Semua angka dalam Rupiah, semua data tersimpan di perangkat sendiri lewat localStorage — tanpa akun, tanpa jaringan. Ada ringkasan sisa uang, kalkulator rencana tiga langkah, catatan pengeluaran harian, tujuan tabungan dengan cincin kemajuan, dan daftar tagihan dengan hitung mundur.

## Bagian

- **Ringkasan** — sisa uang bulan ini, pemasukan, pengeluaran, tabungan, donat per kategori, dan tiga tagihan terdekat.
- **Kalkulator** — wizard tiga langkah: pemasukan, rencana per kategori, lalu hasil dan putusan.
- **Pengeluaran** — catat cepat dengan chip kategori, daftar per tanggal untuk November 2026, total berjalan.
- **Tabungan** — kartu tujuan dengan cincin SVG, setoran bulanan yang dibutuhkan, dan tambah target baru.
- **Tagihan** — enam tagihan dengan pil hitung mundur, tombol sudah bayar, dan aturan 50-30-20.

## Jalankan

```bash
node serve.ts --port 8125
```

```bash
mkdir -p ../out && MAKEFUN_OUTPUT_DIR=../out node main.ts
```
