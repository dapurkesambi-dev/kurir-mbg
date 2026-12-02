# Log Driver MBG — SPPG Indramayu Anjatan Kedungwungu

Aplikasi web untuk driver pengantar paket MBG: log batch pengantaran, kilometer (odometer),
pengambilan ompreng per sekolah, dan laporan PDF.

- Satu file `index.html`, tanpa server.
- Data tersimpan di perangkat masing-masing driver (browser HP).

## Deploy ke GitHub Pages
1. Buat repository baru (mis. `log-driver-mbg`), upload `index.html`, `.nojekyll`, `README.md`.
2. Settings → Pages → Source: **Deploy from a branch** → Branch: `main` / folder `/ (root)` → Save.
3. Tunggu ±1 menit, situs ada di `https://<username>.github.io/log-driver-mbg/`.

## Unggah ke Google Drive (sekali atur oleh admin)
1. Buka https://script.google.com → Proyek baru → tempel isi `apps-script/Code.gs`.
2. Terapkan → Penerapan baru → Aplikasi web:
   - Jalankan sebagai: **Pengguna yang mengakses aplikasi web**
   - Yang memiliki akses: **Siapa saja yang memiliki Akun Google**
3. Salin URL `/exec`.
4. Bagikan folder Drive tujuan sebagai **Editor** hanya ke akun Google para driver.
5. Di aplikasi → Pengaturan: isi link folder Drive + URL `/exec`.
Saat unggah, driver wajib masuk Google; akun tanpa akses edit ke folder akan ditolak.
