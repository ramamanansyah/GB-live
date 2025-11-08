# 🚀 PANDUAN CEPAT - Setup & Testing

## 📦 INSTALASI (3 Langkah)

### **1. Import Database**
```
phpMyAdmin → Import → data/gb_live_report.sql
```

### **2. Import Data**
```
phpMyAdmin → SQL → Copy-paste isi: data/realistic_data_exact.sql → Go
```

### **3. Update Role User**
```
phpMyAdmin → SQL → Copy-paste isi: data/update_user_role.sql → Go
```

---

## 🔑 LOGIN

### **Admin (Full Access)**
```
Username: rama / farid / ataya
Password: password
```

### **User (Read Only + Checkout)**
```
Username: tangguh
Password: password
```

---

## ✅ TESTING ROLE

### **Test sebagai Admin:**
1. Login: `rama` / `password`
2. Buka: Kelola Transaksi
3. Cek: **Tombol Edit & Delete MUNCUL** ✅

### **Test sebagai User:**
1. Login: `tangguh` / `password`
2. Buka: Kelola Transaksi
3. Cek: **Tombol Edit & Delete TIDAK MUNCUL** ✅
4. Coba: Tambah transaksi → **BISA** ✅
5. Coba: Checkout kendaraan → **BISA** ✅

---

## 📊 VERIFIKASI DATA

### **Dashboard harus menampilkan:**
- Pendapatan Hari Ini: **Rp 30.871.500**
- Kendaraan Masuk: **12.175**
- Kendaraan Keluar: **11.487**
- Motor Keluar: **7.351**
- Mobil Keluar: **3.726**
- Truck/Box Keluar: **401**

### **Grafik Pendapatan:**
- Periode: **26 Aug - 01 Sep 2025**
- Bar Chart: **Hitam**

---

## 🐛 TROUBLESHOOTING

### **Data tidak sesuai?**
```sql
-- Jalankan di SQL:
TRUNCATE TABLE parking_transactions;
-- Lalu import ulang: realistic_data_exact.sql
```

### **User masih bisa edit/delete?**
```sql
-- Cek role:
SELECT username, role FROM users WHERE username = 'tangguh';
-- Harus: tangguh | user

-- Jika masih admin, jalankan:
UPDATE users SET role = 'user' WHERE username = 'tangguh';
```

### **Tombol masih muncul untuk user?**
```
1. Logout
2. Clear cache browser (Ctrl+Shift+Delete)
3. Login ulang sebagai tangguh
```

---

## 📁 FILE PENTING

| File | Fungsi |
|------|--------|
| `data/gb_live_report.sql` | Database + 4 user |
| `data/realistic_data_exact.sql` | Data 12.175 transaksi |
| `data/update_user_role.sql` | Update role tangguh |
| `VERIFIKASI_FINAL.md` | Dokumentasi lengkap |

---

## ✨ SELESAI!

Dashboard siap digunakan dengan:
- ✅ Data sesuai foto referensi
- ✅ Role system berfungsi
- ✅ Security implemented
- ✅ User tangguh read-only

**Happy Testing!** 🎉
