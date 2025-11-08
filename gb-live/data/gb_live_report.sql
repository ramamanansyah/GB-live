-- =====================================================
-- GB LIVE REPORT - DATABASE LENGKAP
-- =====================================================

-- Hapus database lama jika ada, buat baru
DROP DATABASE IF EXISTS gb_live_report;
CREATE DATABASE gb_live_report CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gb_live_report;

-- =====================================================
-- Tabel Users
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert 3 Admin Users + 1 Regular User (Password untuk semua: password)
INSERT INTO users (username, email, password, full_name, role) VALUES 
('rama', 'rama@gblive.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Rama', 'admin'),
('farid', 'farid@gblive.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Farid', 'admin'),
('ataya', 'ataya@gblive.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Ataya', 'admin'),
('tangguh', 'tangguh@gblive.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Tangguh', 'user');

-- =====================================================
-- Tabel Transaksi Parkir
-- =====================================================
CREATE TABLE IF NOT EXISTS parking_transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vehicle_type ENUM('motor', 'mobil', 'truck_box') NOT NULL,
    license_plate VARCHAR(20) NOT NULL,
    entry_time DATETIME NOT NULL,
    exit_time DATETIME DEFAULT NULL,
    duration INT DEFAULT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status ENUM('masuk', 'keluar', 'pending') DEFAULT 'masuk',
    location VARCHAR(50) DEFAULT 'Parkir Utama',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_vehicle_type (vehicle_type),
    INDEX idx_status (status),
    INDEX idx_entry_time (entry_time),
    INDEX idx_exit_time (exit_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- DATA TRANSAKSI UNTUK CHART (7 Hari Terakhir)
-- =====================================================

-- Data 14 Oktober 2025
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 1001 AA', '2025-10-14 02:00:00', '2025-10-14 04:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 1002 BB', '2025-10-14 02:30:00', '2025-10-14 05:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 1003 CC', '2025-10-14 06:00:00', '2025-10-14 08:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 1004 DD', '2025-10-14 06:30:00', '2025-10-14 09:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 1005 EE', '2025-10-14 10:00:00', '2025-10-14 12:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 1006 FF', '2025-10-14 10:30:00', '2025-10-14 13:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 1007 GG', '2025-10-14 14:00:00', '2025-10-14 16:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 1008 HH', '2025-10-14 14:30:00', '2025-10-14 17:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 1009 II', '2025-10-14 18:00:00', '2025-10-14 20:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 1010 JJ', '2025-10-14 18:30:00', '2025-10-14 21:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('truck_box', 'B 1011 KK', '2025-10-14 10:00:00', '2025-10-14 14:00:00', 240, 80000, 'keluar', 'Parkir Utama');

-- Data 15 Oktober 2025
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 2001 AA', '2025-10-15 02:00:00', '2025-10-15 04:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 2002 BB', '2025-10-15 02:30:00', '2025-10-15 05:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 2003 CC', '2025-10-15 06:00:00', '2025-10-15 08:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 2004 DD', '2025-10-15 06:30:00', '2025-10-15 09:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 2005 EE', '2025-10-15 10:00:00', '2025-10-15 12:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 2006 FF', '2025-10-15 10:30:00', '2025-10-15 13:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 2007 GG', '2025-10-15 14:00:00', '2025-10-15 16:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 2008 HH', '2025-10-15 14:30:00', '2025-10-15 17:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 2009 II', '2025-10-15 18:00:00', '2025-10-15 20:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 2010 JJ', '2025-10-15 18:30:00', '2025-10-15 21:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('truck_box', 'B 2011 KK', '2025-10-15 10:00:00', '2025-10-15 14:00:00', 240, 80000, 'keluar', 'Parkir Utama');

-- Data 16 Oktober 2025
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 3001 AA', '2025-10-16 02:00:00', '2025-10-16 04:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 3002 BB', '2025-10-16 02:30:00', '2025-10-16 05:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 3003 CC', '2025-10-16 06:00:00', '2025-10-16 08:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 3004 DD', '2025-10-16 06:30:00', '2025-10-16 09:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 3005 EE', '2025-10-16 10:00:00', '2025-10-16 12:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 3006 FF', '2025-10-16 10:30:00', '2025-10-16 13:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 3007 GG', '2025-10-16 14:00:00', '2025-10-16 16:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 3008 HH', '2025-10-16 14:30:00', '2025-10-16 17:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 3009 II', '2025-10-16 18:00:00', '2025-10-16 20:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 3010 JJ', '2025-10-16 18:30:00', '2025-10-16 21:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('truck_box', 'B 3011 KK', '2025-10-16 10:00:00', '2025-10-16 14:00:00', 240, 80000, 'keluar', 'Parkir Utama');

-- Data 17 Oktober 2025
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 4001 AA', '2025-10-17 02:00:00', '2025-10-17 04:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 4002 BB', '2025-10-17 02:30:00', '2025-10-17 05:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 4003 CC', '2025-10-17 06:00:00', '2025-10-17 08:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 4004 DD', '2025-10-17 06:30:00', '2025-10-17 09:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 4005 EE', '2025-10-17 10:00:00', '2025-10-17 12:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 4006 FF', '2025-10-17 10:30:00', '2025-10-17 13:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 4007 GG', '2025-10-17 14:00:00', '2025-10-17 16:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 4008 HH', '2025-10-17 14:30:00', '2025-10-17 17:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 4009 II', '2025-10-17 18:00:00', '2025-10-17 20:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 4010 JJ', '2025-10-17 18:30:00', '2025-10-17 21:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('truck_box', 'B 4011 KK', '2025-10-17 10:00:00', '2025-10-17 14:00:00', 240, 80000, 'keluar', 'Parkir Utama');

-- Data 18 Oktober 2025
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 5001 AA', '2025-10-18 02:00:00', '2025-10-18 04:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 5002 BB', '2025-10-18 02:30:00', '2025-10-18 05:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 5003 CC', '2025-10-18 06:00:00', '2025-10-18 08:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 5004 DD', '2025-10-18 06:30:00', '2025-10-18 09:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 5005 EE', '2025-10-18 10:00:00', '2025-10-18 12:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 5006 FF', '2025-10-18 10:30:00', '2025-10-18 13:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 5007 GG', '2025-10-18 14:00:00', '2025-10-18 16:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 5008 HH', '2025-10-18 14:30:00', '2025-10-18 17:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 5009 II', '2025-10-18 18:00:00', '2025-10-18 20:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 5010 JJ', '2025-10-18 18:30:00', '2025-10-18 21:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('truck_box', 'B 5011 KK', '2025-10-18 10:00:00', '2025-10-18 14:00:00', 240, 80000, 'keluar', 'Parkir Utama');

-- Data 19 Oktober 2025
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 6001 AA', '2025-10-19 02:00:00', '2025-10-19 04:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 6002 BB', '2025-10-19 02:30:00', '2025-10-19 05:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 6003 CC', '2025-10-19 06:00:00', '2025-10-19 08:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 6004 DD', '2025-10-19 06:30:00', '2025-10-19 09:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 6005 EE', '2025-10-19 10:00:00', '2025-10-19 12:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 6006 FF', '2025-10-19 10:30:00', '2025-10-19 13:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 6007 GG', '2025-10-19 14:00:00', '2025-10-19 16:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 6008 HH', '2025-10-19 14:30:00', '2025-10-19 17:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 6009 II', '2025-10-19 18:00:00', '2025-10-19 20:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 6010 JJ', '2025-10-19 18:30:00', '2025-10-19 21:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('truck_box', 'B 6011 KK', '2025-10-19 10:00:00', '2025-10-19 14:00:00', 240, 80000, 'keluar', 'Parkir Utama');

-- Data 20 Oktober 2025 (Hari Ini)
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 7001 AA', '2025-10-20 02:00:00', '2025-10-20 04:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 7002 BB', '2025-10-20 02:30:00', '2025-10-20 05:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 7003 CC', '2025-10-20 06:00:00', '2025-10-20 08:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 7004 DD', '2025-10-20 06:30:00', '2025-10-20 09:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 7005 EE', '2025-10-20 10:00:00', '2025-10-20 12:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 7006 FF', '2025-10-20 10:30:00', '2025-10-20 13:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('motor', 'B 7007 GG', '2025-10-20 14:00:00', '2025-10-20 16:00:00', 120, 10000, 'keluar', 'Parkir Utama'),
('mobil', 'B 7008 HH', '2025-10-20 14:30:00', '2025-10-20 17:00:00', 150, 25000, 'keluar', 'Parkir Utama'),
('truck_box', 'B 7009 II', '2025-10-20 10:00:00', '2025-10-20 14:00:00', 240, 80000, 'keluar', 'Parkir Utama');

-- Kendaraan yang sedang parkir (status masuk)
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location) VALUES
('motor', 'B 8001 XX', '2025-10-20 13:00:00', NULL, NULL, 0, 'masuk', 'Parkir Utama'),
('mobil', 'B 8002 YY', '2025-10-20 13:30:00', NULL, NULL, 0, 'masuk', 'Parkir Utama'),
('motor', 'B 8003 ZZ', '2025-10-20 14:00:00', NULL, NULL, 0, 'masuk', 'Parkir Utama'),
('truck_box', 'B 8004 WW', '2025-10-20 14:30:00', NULL, NULL, 0, 'masuk', 'Parkir Utama');

-- =====================================================
-- Tabel Konfigurasi
-- =====================================================
CREATE TABLE IF NOT EXISTS configurations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(50) NOT NULL UNIQUE,
    value TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_key_name (key_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO configurations (key_name, value, description) VALUES
('parking_rate_motor', '5000', 'Tarif motor per jam'),
('parking_rate_mobil', '10000', 'Tarif mobil per jam'),
('parking_rate_truck', '20000', 'Tarif truck/box per jam'),
('default_location', 'Parkir Utama', 'Lokasi default'),
('company_name', 'GB Live Report', 'Nama perusahaan');

-- =====================================================
-- SELESAI! Database siap digunakan
-- =====================================================
SELECT 'Database gb_live_report berhasil dibuat!' as Status;
SELECT 'Total Users' as Info, COUNT(*) as Total FROM users;
SELECT 'Total Transaksi' as Info, COUNT(*) as Total FROM parking_transactions;
SELECT 'Kendaraan Masuk' as Info, COUNT(*) as Total FROM parking_transactions WHERE status = 'masuk';
SELECT 'Kendaraan Keluar' as Info, COUNT(*) as Total FROM parking_transactions WHERE status = 'keluar';