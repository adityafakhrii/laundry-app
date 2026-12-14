# Laundry App (`laundry-ujikom`)

Aplikasi pengelolaan laundry berbasis web untuk Uji Kompetensi Keahlian (Ujikom) SMKN 2 Sukabumi, dibuat oleh Aditya Fakhri Riansyah (XII RPL 2).

## Fitur Utama

- **Super Admin**: Manajemen outlet, owner, dan admin.
- **Admin**: Manajemen kasir, paket laundry, member, keranjang, transaksi, dan ekspor laporan PDF.
- **Kasir**: Manajemen member, keranjang pesanan, transaksi pembayaran (biaya tambahan, diskon, pajak), riwayat transaksi, update status pengerjaan (selesai / diambil), dan ekspor PDF.
- **Owner**: Monitoring data transaksi dan ekspor laporan transaksi PDF.

## Tech Stack

- **Backend**: PHP 8.2+, Laravel 12, Laravel DomPDF
- **Frontend**: Vite, Sass, Axios, Lodash
- **Database**: MySQL / MariaDB (skema tersedia di `laundry-ujikom.sql`)

## Cara Menjalankan

1. Clone repository dan masuk ke folder project:
   ```bash
   git clone https://github.com/adityafakhrii/laundry-app.git
   cd laundry-app
   ```
2. Install dependency PHP dan Node.js:
   ```bash
   composer install
   npm install
   npm run build
   ```
3. Salin file `.env.example` menjadi `.env`, sesuaikan konfigurasi database, lalu import `laundry-ujikom.sql` ke database MySQL/MariaDB Anda.
4. Generate application key dan jalankan server lokal:
   ```bash
   php artisan key:generate
   php artisan serve
   ```

## Akun Demo

Berikut adalah akun untuk mengakses aplikasi ini (`/login`):

| Role | Username | Password |
| :--- | :--- | :--- |
| Super Admin | `super_admin` | `admin` |
| Admin 1 | `admin1` | `admin` |
| Admin 2 | `admin2` | `admin` |
| Owner 1 | `owner1` | `owner` |
| Owner 2 | `owner2` | `owner` |
| Kasir 1 | `kasir1` | `kasir` |
| Kasir 2 | `kasir2` | `kasir` |
