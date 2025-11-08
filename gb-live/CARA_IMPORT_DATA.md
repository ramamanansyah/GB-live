# 🚀 CARA IMPORT DATA - SIMPLE & MUDAH

## 📝 Langkah-Langkah

### **1. Buka phpMyAdmin**
```
URL: http://localhost/phpmyadmin
```

### **2. Pilih Database**
```
Klik: gb_live_report (di sidebar kiri)
```

### **3. Buka Tab SQL**
```
Klik tab: SQL (di menu atas)
```

### **4. Copy-Paste Code**
```
1. Buka file: data/realistic_data_exact.sql
2. Copy SEMUA isi file (Ctrl+A, Ctrl+C)
3. Paste ke kotak SQL di phpMyAdmin (Ctrl+V)
```

### **5. Jalankan**
```
Klik tombol: "Go" (pojok kanan bawah)
Tunggu: 10-20 detik
```

### **6. Selesai! ✅**
```
Anda akan melihat hasil verifikasi:
- Total Transaksi: 12.175
- Kendaraan Masuk: 688
- Kendaraan Keluar: 11.487
- Motor: 7.351
- Mobil: 3.726
- Truck: 401
```

---

## 📁 File yang Digunakan

**HANYA 1 FILE:**
- `data/realistic_data_exact.sql` ⭐

**File lain TIDAK PERLU dipakai!**

---

## ⚠️ Troubleshooting

### Jika muncul error "execution time":
```
1. Edit php.ini
2. Cari: max_execution_time
3. Ubah jadi: max_execution_time = 300
4. Restart Apache
5. Coba lagi
```

### Jika data tidak sesuai:
```
1. Jalankan query ini di SQL:
   TRUNCATE TABLE parking_transactions;
2. Ulangi langkah 4-5
```

---

## 🎉 Hasil Akhir

Setelah berhasil, buka:
```
http://localhost/gb-live/dashboard.php
```

Dashboard akan menampilkan:
- ✅ 6 Stats Cards dengan data real
- ✅ 4 Chart interaktif
- ✅ Data sesuai gambar referensi

**Happy Coding!** 🚀
