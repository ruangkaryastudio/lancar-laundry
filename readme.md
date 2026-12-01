# 🧺 Lancar Laundry — Sistem Kasir, Tracking & Laporan Keuangan (PWA)

Aplikasi kasir berbasis web (*Progressive Web App*) yang ringan, cepat, dan mendukung mode **Hybrid Cloud (Offline-First + Sinkronisasi Google Sheets)** untuk operasional harian **Lancar Laundry**.

---

## ✨ Fitur Utama

1. **Kasir Multi-Item & Pembulatan Otomatis**
   - Autocomplete database pelanggan lama (cari berdasarkan nama atau nomor WhatsApp) sekaligus simpan cepat pelanggan baru.
   - Mendukung berbagai jenis layanan (`kg` maupun `pcs`) dalam satu nota.
   - Pembulatan otomatis ke ribuan terdekat serta kalkulasi estimasi selesai berdasarkan durasi pengerjaan terlama.
   - Pilihan status pembayaran: **BELUM LUNAS**, **DP (Uang Muka)** dengan hitung sisa tagihan otomatis, dan **LUNAS**.

2. **Cetak Struk Thermal 58mm & E-Receipt WhatsApp**
   - Cetak langsung ke printer thermal Bluetooth/USB ukuran `58mm` lengkap dengan **QR Code** otomatis menuju WhatsApp toko untuk pengecekan status cucian.
   - Kirim nota digital (*E-Receipt*) rapi langsung ke WhatsApp pelanggan dalam 1 klik.

3. **Transaksi, Tracking Cucian & Hitung Potong Baju**
   - Pelacakan status cucian secara real-time: **Diproses** $\rightarrow$ **Siap Diambil** $\rightarrow$ **Sudah Diambil**.
   - Fitur catatan internal **Total Potong Baju (`Pcs`)** yang dapat diinput setelah order dibuat (saat proses sortir/cuci).
   - Tombol pelunasan cepat (*Lunasi*) dan export data transaksi ke format `.csv`.

4. **Pencatatan Pengeluaran & Laporan Keuangan Bulanan**
   - Pencatatan biaya operasional harian berdasarkan kategori (*Deterjen & Pewangi, Gas & Listrik, Plastik & Packing, Gaji Karyawan, Perawatan Mesin*, dll).
   - Ringkasan keuangan bulanan: **Pemasukan (Kas Masuk)**, **Piutang (Belum Lunas)**, **Total Pengeluaran**, dan **Laba Bersih**.
   - Grafik batang arus kas 6 bulan terakhir dan export laporan buku kas ke `.csv`.

5. **Mode Offline & Install ke HP (PWA)**
   - Menggunakan Service Worker (`sw.js`) sehingga tetap dapat dibuka dan digunakan saat koneksi internet tidak stabil, serta otomatis tersinkronisasi ke Google Sheets saat online.

---

## 📁 Struktur File Repository

Pastikan seluruh file berikut berada sejajar di folder utama (*root*) repository GitHub:

```text
├── index.html                   # File utama aplikasi (dari lancar_laundry.html)
├── style.css                    # Stylesheet kustom & aturan cetak thermal 58mm
├── manifest.json                # Konfigurasi identitas & ikon PWA
├── sw.js                        # Service Worker untuk caching offline-first
├── icons_lancar-laundry.jpeg    # Logo & ikon aplikasi Lancar Laundry
└── README.md                    # Dokumentasi proyek
```

---

## 🚀 Cara Deploy ke GitHub Pages / Netlify

1. Upload seluruh file di atas ke repository GitHub kamu (pastikan file HTML utama dinamai **`index.html`**).
2. **Jika menggunakan GitHub Pages:**
   - Buka tab **Settings** $\rightarrow$ **Pages** di repository GitHub.
   - Pada bagian **Build and deployment**, pilih Source: **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
   - Klik **Save** dan tunggu 1–2 menit hingga URL aktif muncul.
3. **Jika menggunakan Netlify:**
   - Hubungkan repository GitHub ke Netlify (atau drag-and-drop folder proyek) tanpa perlu perintah *build* tambahan.

---

## 📱 Cara Install Aplikasi di HP (Mode Layar Penuh)

- **Android (Google Chrome):**
  1. Buka URL aplikasi di Chrome.
  2. Ketuk tombol **`Install App`** di pojok kanan atas header (atau menu titik tiga `⋮` $\rightarrow$ **Instal aplikasi**).
  3. Aplikasi akan terpasang di layar utama dan laci aplikasi (*App Drawer*) tanpa bar browser.

- **iPhone / iPad (Safari):**
  1. Buka URL aplikasi di Safari.
  2. Ketuk tombol **`Install App`** di pojok kanan atas atau ikon **Bagikan (*Share*)** di bagian bawah layar.
  3. Pilih **Tambah ke Layar Utama (*Add to Home Screen*)**, lalu ketuk **Tambah**.

---

## 🏪 Informasi Toko Default

- **Nama Usaha:** Lancar Laundry
- **Alamat:** Jl. Breksi (Kost dan Kios Merapi)
- **Kontak / WA:** `082179477873`