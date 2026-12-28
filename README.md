# RoPlanner PWA

RoPlanner — Precision Life Planner. Aplikasi web progresif (PWA) untuk agenda,
tugas, kebiasaan, self-care, suplemen, target, dan catatan harian.

## Fitur utama

- Checklist Habits, Self-care, dan Supplements reset setiap hari.
- Agenda, tugas, pengingat, event, dan habit dalam satu daftar Today yang sinkron.
- Suplemen dengan stok, jumlah konsumsi sekali waktu, dan satuan.
- Sub-goals dengan tombol +add.
- Teks panjang di catatan dan vision board membungkus ke bawah.
- Koneksi pengingat Ode lewat fungsi Netlify `netlify/functions/ode-sync.mjs`.

## Deploy

Unggah seluruh isi folder ini ke Netlify. Lihat `PANDUAN.txt` untuk langkah
memasang sebagai aplikasi di Android, iPhone, dan laptop.

Font WOFF2 tertanam sebagai data URI di `vendor/app.css` dan ikon tertanam
di `icons/icon.svg`, jadi aplikasi lengkap tanpa file biner terpisah.
File PNG/WOFF2 asli juga disimpan sebagai teks base64 di `assets-base64/`;
workflow di `docs/restore-assets-and-deploy-pages.yml.txt` dapat dipindah
manual ke `.github/workflows/` untuk memulihkan file biner aslinya.

## GitHub Pages

Settings > Pages > Build and deployment > Source: Deploy from a branch,
Branch: `main`, folder: `/ (root)`. Link aplikasi:
https://rofiqrk.github.io/PWA-roplanner/
