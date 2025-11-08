# 🚀 GB Live Report - Panduan Instalasi Database

## ✅ File SQL yang Harus Digunakan

**HANYA 1 FILE**: `data/gb_live_report.sql`

File ini sudah **LENGKAP** berisi:
- ✅ Database `gb_live_report`
- ✅ 3 Tabel (users, parking_transactions, configurations)
- ✅ 4 Admin User (Rama, Farid, Ataya, Tangguh)
- ✅ 80+ Data transaksi parkir (7 hari terakhir)
- ✅ Terintegrasi dengan Dashboard & Chart

---

## 📋 Cara Install (3 Langkah)

### **Langkah 1: Buka phpMyAdmin**
1. Pastikan XAMPP sudah running (Apache & MySQL hijau)
2. Buka browser: `http://localhost/phpmyadmin`

### **Langkah 2: Import Database**
1. Klik tab **"Import"** di menu atas
2. Klik **"Choose File"** atau **"Pilih File"**
3. Pilih file: **`data/gb_live_report.sql`**
4. Scroll ke bawah, klik **"Go"** atau **"Kirim"**
5. Tunggu sampai muncul pesan sukses ✅

### **Langkah 3: Login ke Aplikasi**
1. Buka: `http://localhost/gb-live/index.php`
2. Login dengan salah satu akun:

| Username | Password | Nama    |
|----------|----------|---------|
| rama     | password | Rama    |
| farid    | password | Farid   |
| ataya    | password | Ataya   |
| tangguh  | password | Tangguh |

---

## 📊 Apa yang Akan Anda Dapatkan?

Setelah import berhasil:

### **Database**
- Database: `gb_live_report`
- Tabel: `users` (4 admin)
- Tabel: `parking_transactions` (80+ data)
- Tabel: `configurations` (5 config)

### **Dashboard dengan 4 Chart**
1. **Grafik Pendapatan** - Bar chart hitam (7 hari terakhir)
2. **Rata-rata Pendapatan per Jam** - Line chart cyan
3. **Lalu Lintas Kendaraan** - Multi-line chart (motor & mobil)
4. **Persentase Kendaraan** - Doughnut chart

### **Stats Cards**
- Pendapatan Hari Ini
- Kendaraan Masuk (4 kendaraan)
- Kendaraan Keluar (77 kendaraan)
- Motor Keluar
- Mobil Keluar
- Truck/Box Keluar

---

## ❌ File yang TIDAK Perlu Dijalankan

- ~~`install_database.sql`~~ (versi lama)
- ~~`database_full_install.sql`~~ (versi kompleks)
- ~~`data/add_email_column.sql`~~ (hanya update)
- ~~`data/add_sample_data.sql`~~ (sudah termasuk)

**Cukup 1 file**: `data/gb_live_report.sql` ⭐

---

## 🔍 Cara Verifikasi

Setelah import, cek di phpMyAdmin:

1. **Database `gb_live_report`** harus muncul di sidebar kiri
2. Klik database tersebut, akan muncul 3 tabel:
   - `users` (4 rows)
   - `parking_transactions` (81 rows)
   - `configurations` (5 rows)

Jika sudah ada, **instalasi berhasil!** 🎉

---

## 🎯 Data Transaksi

Data transaksi mencakup:
- **Tanggal**: 14 - 20 Oktober 2025 (7 hari)
- **Jam**: 02:00, 06:00, 10:00, 14:00, 18:00
- **Jenis Kendaraan**: Motor, Mobil, Truck/Box
- **Status**: 77 keluar, 4 masuk (sedang parkir)

Data ini akan membuat chart terlihat bagus dan informatif!

---

## 🔧 Troubleshooting

### Problem: "Table already exists"
**Solusi**: File SQL sudah include `DROP DATABASE`, jadi akan otomatis hapus database lama dan buat baru.

### Problem: Chart tidak muncul
**Solusi**:
1. Pastikan database sudah ter-import
2. Refresh halaman (F5)
3. Cek Console browser (F12) untuk error

### Problem: "Cannot connect to database"
**Solusi**:
1. Pastikan MySQL running di XAMPP
2. Cek `config/database.php`:
   ```php
   $dbname = 'gb_live_report';
   $username = 'root';
   $password = ''; // Kosong untuk XAMPP
   ```

---

## 📞 Informasi Penting

- **Password semua user**: `password`
- **Database**: `gb_live_report`
- **Charset**: utf8mb4_unicode_ci
- **Engine**: InnoDB
- **Total Data**: 81 transaksi + 4 user + 5 config

---

## ✨ Fitur Dashboard

- **Real-time Data**: Semua data dari database
- **Interactive Charts**: Hover untuk detail
- **Responsive Design**: Mobile-friendly
- **4 Admin Users**: Rama, Farid, Ataya, Tangguh

---

**Selamat menggunakan GB Live Report! 🚀**

Jika ada pertanyaan, pastikan semua langkah sudah diikuti dengan benar.
