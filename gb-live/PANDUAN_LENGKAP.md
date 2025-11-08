# 📚 PANDUAN LENGKAP - GB Live Report Dashboard

## 🎯 Fitur Lengkap yang Tersedia

### ✅ Dashboard Komprehensif
- **6 Stats Cards** dengan data real-time:
  - Pendapatan Hari Ini: Rp 30.871.500
  - Kendaraan Masuk: 12.175
  - Kendaraan Keluar: 11.487
  - Motor Keluar: 7.351
  - Mobil Keluar: 3.726
  - Truck/Box Keluar: 401

- **4 Chart Interaktif**:
  1. Grafik Pendapatan (Bar Chart) - 7 hari terakhir
  2. Rata-rata Pendapatan per Jam (Line Chart)
  3. Rata-rata Lalu Lintas Kendaraan (Multi-line Chart)
  4. Persentase Kendaraan (Doughnut Chart)

### ✅ Halaman Transaksi Parkir
- Tambah kendaraan masuk
- Checkout kendaraan keluar (otomatis hitung biaya)
- Lihat daftar transaksi

### ✅ Halaman Kelola Transaksi (CRUD Lengkap)
- **CREATE**: Tambah transaksi baru
- **READ**: Lihat semua transaksi dengan pagination
- **UPDATE**: Edit transaksi yang sudah ada
- **DELETE**: Hapus transaksi
- **SEARCH**: Cari berdasarkan nopol
- **FILTER**: Filter berdasarkan status (masuk/keluar)

---

## 🚀 INSTALASI LENGKAP

### **Langkah 1: Setup Database**

#### A. Buat Database & User
```sql
1. Buka phpMyAdmin: http://localhost/phpmyadmin
2. Klik tab "SQL"
3. Jalankan query berikut:
```

#### B. Import Database Utama
```
1. Klik tab "Import"
2. Pilih file: data/gb_live_report.sql
3. Klik "Go"
4. Tunggu sampai selesai
```

**File ini berisi:**
- Database `gb_live_report`
- 3 Tabel (users, parking_transactions, configurations)
- 4 Admin User (rama, farid, ataya, tangguh)
- Password semua user: `password`

---

### **Langkah 2: Generate Data Realistis**

#### Pilihan A: Data Sederhana (Cepat)
```
1. Di phpMyAdmin, pilih database: gb_live_report
2. Klik tab "SQL"
3. Copy-paste isi file: data/update_realistic_data.sql
4. Klik "Go"
5. Tunggu 10-30 detik
```

#### Pilihan B: Data Exact Sesuai Gambar (Direkomendasikan)
```
1. Di phpMyAdmin, pilih database: gb_live_report
2. Klik tab "SQL"
3. Copy-paste isi file: data/realistic_data_exact.sql
4. Klik "Go"
5. Tunggu 30-60 detik (data lebih banyak)
```

**Data yang dihasilkan:**
- Total: 12.175 transaksi
- Kendaraan Masuk: 688
- Kendaraan Keluar: 11.487
- Motor: 7.351
- Mobil: 3.726
- Truck/Box: 401
- Pendapatan Hari Ini: Rp 30.871.500

---

### **Langkah 3: Akses Dashboard**

```
URL: http://localhost/gb-live/index.php
```

**Login dengan salah satu akun:**
| Username | Password | Nama    | Role  |
|----------|----------|---------|-------|
| rama     | password | Rama    | Admin |
| farid    | password | Farid   | Admin |
| ataya    | password | Ataya   | Admin |
| tangguh  | password | Tangguh | Admin |

---

## 📖 PANDUAN PENGGUNAAN

### 1️⃣ Dashboard
**URL**: `dashboard.php`

**Fitur:**
- Lihat stats cards dengan data real-time
- Lihat 4 chart interaktif
- Hover pada chart untuk detail

**Stats Cards:**
- **Pendapatan Hari Ini**: Total pendapatan hari ini (auto-update)
- **Kendaraan Masuk**: Jumlah kendaraan yang sedang parkir
- **Kendaraan Keluar**: Total kendaraan yang sudah keluar
- **Motor/Mobil/Truck Keluar**: Breakdown per jenis kendaraan

---

### 2️⃣ Transaksi Parkir
**URL**: `parking_transactions.php`

**Fitur:**

#### A. Tambah Transaksi Baru
1. Isi form:
   - Jenis Kendaraan: Motor/Mobil/Truck
   - Nomor Polisi: B 1234 ABC
   - Waktu Masuk: (default sekarang)
   - Lokasi: Parkir Utama/Basement/VIP
2. Klik "Tambah Transaksi"
3. Kendaraan masuk dengan status "masuk"

#### B. Checkout Kendaraan
1. Cari kendaraan dengan status "Masuk"
2. Klik tombol "Checkout"
3. Sistem otomatis:
   - Hitung durasi parkir
   - Hitung biaya (Motor: 5rb/jam, Mobil: 10rb/jam, Truck: 20rb/jam)
   - Update status jadi "Keluar"

---

### 3️⃣ Kelola Transaksi (CRUD)
**URL**: `manage_transactions.php`

**Fitur:**

#### A. CREATE - Tambah Transaksi
- Sama seperti Transaksi Parkir
- Form di bagian atas halaman

#### B. READ - Lihat Transaksi
- Tabel menampilkan 20 transaksi per halaman
- Pagination di bawah tabel
- Total transaksi ditampilkan di header

#### C. UPDATE - Edit Transaksi
1. Klik tombol "Edit" (ikon pensil kuning)
2. Modal akan muncul
3. Edit data yang diperlukan:
   - Jenis Kendaraan
   - Nomor Polisi
   - Waktu Masuk/Keluar
   - Status
   - Lokasi
4. Klik "Simpan Perubahan"

#### D. DELETE - Hapus Transaksi
1. Klik tombol "Hapus" (ikon trash merah)
2. Konfirmasi penghapusan
3. Transaksi terhapus dari database

#### E. SEARCH - Cari Transaksi
1. Ketik nomor polisi di kotak pencarian
2. Klik tombol search
3. Hasil filter ditampilkan

#### F. FILTER - Filter Status
1. Pilih status di dropdown (Masuk/Keluar/Semua)
2. Klik tombol search
3. Hasil filter ditampilkan

---

## 🎨 Tampilan Sesuai Gambar Referensi

### ✅ Stats Cards
- **Layout**: Grid 3 kolom (responsive)
- **Warna Icon**:
  - Pendapatan: Hijau (Green)
  - Kendaraan Masuk: Biru (Blue)
  - Kendaraan Keluar: Pink
  - Motor: Orange
  - Mobil: Indigo
  - Truck: Purple
- **Font**: Inter, bold untuk angka
- **Animasi**: Hover effect (naik 2px)

### ✅ Chart 1: Grafik Pendapatan
- **Type**: Bar Chart
- **Warna**: Hitam (#1a2332)
- **Data**: 7 hari terakhir (26 Aug - 01 Sep)
- **Label**: Format "26 Aug", "28 Aug", dll
- **Y-Axis**: Dalam jutaan (0, 15, 30, 45, 60)

### ✅ Chart 2: Rata-rata Pendapatan per Jam
- **Type**: Line Chart
- **Warna**: Cyan (#00c8ff)
- **Data**: 24 jam (00:00 - 23:00)
- **Fill**: Area bawah garis (gradient cyan)
- **Smooth**: Tension 0.4

### ✅ Chart 3: Lalu Lintas Kendaraan
- **Type**: Multi-line Chart
- **Warna**: 
  - Motor: Merah (#ef4444)
  - Mobil: Biru (#3b82f6)
- **Data**: Per jam
- **Legend**: Di bawah chart

### ✅ Chart 4: Persentase Kendaraan
- **Type**: Doughnut Chart
- **Warna**:
  - Mobil: Abu-abu gelap
  - Motor: Abu-abu sedang
  - Truck: Abu-abu terang
- **Cutout**: 70% (donut tebal)
- **Legend**: Di bawah chart

---

## 🔧 Konfigurasi

### Tarif Parkir
Edit di tabel `configurations`:
```sql
UPDATE configurations SET value = '5000' WHERE key_name = 'parking_rate_motor';
UPDATE configurations SET value = '10000' WHERE key_name = 'parking_rate_mobil';
UPDATE configurations SET value = '20000' WHERE key_name = 'parking_rate_truck';
```

### Lokasi Parkir
Edit di file `manage_transactions.php` atau `parking_transactions.php`:
```php
<option value="Parkir Utama">Parkir Utama</option>
<option value="Parkir Basement">Parkir Basement</option>
<option value="Parkir VIP">Parkir VIP</option>
```

---

## 📊 Struktur Database

### Tabel: users
```sql
- id (INT, AUTO_INCREMENT, PRIMARY KEY)
- username (VARCHAR 50, UNIQUE)
- email (VARCHAR 100, UNIQUE)
- password (VARCHAR 255)
- full_name (VARCHAR 100)
- role (ENUM: 'admin', 'user')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Tabel: parking_transactions
```sql
- id (INT, AUTO_INCREMENT, PRIMARY KEY)
- vehicle_type (ENUM: 'motor', 'mobil', 'truck_box')
- license_plate (VARCHAR 20)
- entry_time (DATETIME)
- exit_time (DATETIME, NULL)
- duration (INT, NULL)
- amount (DECIMAL 10,2)
- status (ENUM: 'masuk', 'keluar', 'pending')
- location (VARCHAR 50)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Tabel: configurations
```sql
- id (INT, AUTO_INCREMENT, PRIMARY KEY)
- key_name (VARCHAR 50, UNIQUE)
- value (TEXT)
- description (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

---

## 🐛 Troubleshooting

### Problem: Chart tidak muncul
**Solusi:**
1. Buka Console browser (F12)
2. Cek error JavaScript
3. Pastikan Chart.js ter-load
4. Refresh halaman (Ctrl+F5)

### Problem: Data tidak sesuai gambar
**Solusi:**
1. Pastikan sudah import `realistic_data_exact.sql`
2. Cek tanggal sistem (harus 01 Sep 2025 atau sesuaikan query)
3. Jalankan query verifikasi di SQL

### Problem: CRUD tidak berfungsi
**Solusi:**
1. Cek koneksi database di `config/database.php`
2. Pastikan user punya permission
3. Cek error di Console/Network tab

### Problem: "Execution time exceeded"
**Solusi:**
1. Edit `php.ini`:
   ```
   max_execution_time = 300
   ```
2. Restart Apache
3. Import ulang data

### Problem: Stats cards tidak update
**Solusi:**
1. Clear cache browser
2. Refresh halaman
3. Cek query SQL di `dashboard.php`

---

## 📁 Struktur File

```
gb-live/
├── assets/
│   └── css/
│       └── style.css
├── config/
│   └── database.php
├── data/
│   ├── gb_live_report.sql (Database utama)
│   ├── update_realistic_data.sql (Data sederhana)
│   └── realistic_data_exact.sql (Data exact) ⭐
├── includes/
│   ├── header.php
│   ├── sidebar.php
│   └── footer.php
├── index.php (Login)
├── dashboard.php (Dashboard utama) ⭐
├── parking_transactions.php (Transaksi parkir)
├── manage_transactions.php (CRUD lengkap) ⭐
├── transaction_report.php (Laporan)
├── users.php (Kelola user)
├── configuration.php (Konfigurasi)
├── logout.php
└── PANDUAN_LENGKAP.md (File ini)
```

---

## ✨ Fitur Unggulan

### 1. Real-time Data
- Stats cards update otomatis dari database
- Chart mengambil data langsung dari transaksi
- Tidak ada data hardcode

### 2. CRUD Lengkap
- Create: Form tambah transaksi
- Read: Tabel dengan pagination & search
- Update: Modal edit dengan validasi
- Delete: Konfirmasi sebelum hapus

### 3. Responsive Design
- Mobile-friendly
- Grid layout otomatis adjust
- Chart responsive

### 4. User Experience
- Loading animation
- Hover effects
- Alert notifications
- Modal popup
- Icon yang jelas

### 5. Security
- Session management
- Password hashing (bcrypt)
- SQL injection prevention (prepared statements)
- XSS protection (htmlspecialchars)

---

## 🎓 Tips & Trik

### 1. Menambah Data Cepat
Gunakan form di halaman "Transaksi Parkir" untuk tambah kendaraan masuk dengan cepat.

### 2. Bulk Delete
Untuk hapus banyak transaksi sekaligus, gunakan query SQL:
```sql
DELETE FROM parking_transactions WHERE DATE(entry_time) < '2025-08-01';
```

### 3. Export Data
Di phpMyAdmin:
1. Pilih tabel `parking_transactions`
2. Klik "Export"
3. Pilih format (CSV/Excel)
4. Download

### 4. Backup Database
```sql
-- Di terminal/cmd:
mysqldump -u root gb_live_report > backup.sql

-- Restore:
mysql -u root gb_live_report < backup.sql
```

### 5. Custom Date Range
Edit query di `dashboard.php`:
```php
// Ubah dari 7 hari ke 30 hari:
WHERE exit_time >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
```

---

## 📞 Support

Jika ada masalah:
1. Baca troubleshooting di atas
2. Cek Console browser (F12)
3. Cek error log Apache/PHP
4. Pastikan semua file ter-upload dengan benar

---

## 🎉 Selamat!

Dashboard Anda sekarang:
- ✅ Sesuai dengan gambar referensi
- ✅ Memiliki CRUD lengkap
- ✅ Data realistis (12.000+ transaksi)
- ✅ Chart interaktif
- ✅ Siap digunakan untuk production

**Powered by Kang Asep** 🚀
