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

Ikon PNG dan font WOFF2 disimpan sebagai teks base64 di `assets-base64/`.
Workflow GitHub Actions memulihkannya menjadi file biner di `icons/` dan
`vendor/fonts/`, lalu men-deploy aplikasi ke GitHub Pages:
https://rofiqrk.github.io/PWA-roplanner/
