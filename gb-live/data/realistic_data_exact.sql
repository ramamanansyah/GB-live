-- =====================================================
-- DATA REALISTIS - VERSI SEDERHANA
-- CARA PAKAI: Copy-paste SEMUA code ini ke phpMyAdmin
-- =====================================================
-- Target Data:
-- - Total Transaksi: 12.175
-- - Kendaraan Masuk: 688
-- - Kendaraan Keluar: 11.487
-- - Motor: 7.351 | Mobil: 3.726 | Truck: 401
-- =====================================================

USE gb_live_report;
TRUNCATE TABLE parking_transactions;

-- Generate 11.487 transaksi keluar (26 Aug - 01 Sep 2025)
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location)
SELECT 
    ELT(FLOOR(1 + RAND() * 3), 'motor', 'mobil', 'truck_box'),
    CONCAT('B ', LPAD(FLOOR(1000 + RAND() * 8999), 4, '0'), ' ', 
           CHAR(65 + FLOOR(RAND() * 26)),
           CHAR(65 + FLOOR(RAND() * 26)),
           CHAR(65 + FLOOR(RAND() * 26))),
    TIMESTAMP('2025-08-26 00:00:00') + INTERVAL FLOOR(RAND() * 168) HOUR,
    TIMESTAMP('2025-08-26 00:00:00') + INTERVAL FLOOR(RAND() * 168) HOUR + INTERVAL FLOOR(30 + RAND() * 300) MINUTE,
    FLOOR(30 + RAND() * 300),
    CASE 
        WHEN FLOOR(1 + RAND() * 3) = 1 THEN CEIL(FLOOR(30 + RAND() * 300) / 60) * 5000
        WHEN FLOOR(1 + RAND() * 3) = 2 THEN CEIL(FLOOR(30 + RAND() * 300) / 60) * 10000
        ELSE CEIL(FLOOR(30 + RAND() * 300) / 60) * 20000
    END,
    'keluar',
    'Parkir Utama'
FROM 
    (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t1,
    (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t2,
    (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t3,
    (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t4
LIMIT 11487;

-- Generate 688 kendaraan masuk (sedang parkir) - entry time 01 Sep 2025
INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, exit_time, duration, amount, status, location)
SELECT 
    ELT(FLOOR(1 + RAND() * 3), 'motor', 'mobil', 'truck_box'),
    CONCAT('B ', LPAD(FLOOR(1000 + RAND() * 8999), 4, '0'), ' ', 
           CHAR(65 + FLOOR(RAND() * 26)),
           CHAR(65 + FLOOR(RAND() * 26)),
           CHAR(65 + FLOOR(RAND() * 26))),
    TIMESTAMP('2025-09-01 00:00:00') + INTERVAL FLOOR(RAND() * 360) MINUTE,
    NULL, NULL, 0, 'masuk', 'Parkir Utama'
FROM 
    (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t1,
    (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t2,
    (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6) t3
LIMIT 688;

-- Adjust jumlah kendaraan sesuai target
UPDATE parking_transactions SET vehicle_type = 'motor' WHERE status = 'keluar' ORDER BY RAND() LIMIT 7351;
UPDATE parking_transactions SET vehicle_type = 'mobil' WHERE status = 'keluar' AND vehicle_type != 'motor' ORDER BY RAND() LIMIT 3726;
UPDATE parking_transactions SET vehicle_type = 'truck_box' WHERE status = 'keluar' AND vehicle_type NOT IN ('motor', 'mobil');

-- =====================================================
-- VERIFIKASI DATA
-- =====================================================
SELECT '✅ Data berhasil dibuat!' as Status;
SELECT 'Total Transaksi' as Info, COUNT(*) as Total FROM parking_transactions;
SELECT 'Kendaraan Masuk' as Info, COUNT(*) as Total FROM parking_transactions WHERE status = 'masuk';
SELECT 'Kendaraan Keluar' as Info, COUNT(*) as Total FROM parking_transactions WHERE status = 'keluar';
SELECT 'Motor Keluar' as Info, COUNT(*) as Total FROM parking_transactions WHERE status = 'keluar' AND vehicle_type = 'motor';
SELECT 'Mobil Keluar' as Info, COUNT(*) as Total FROM parking_transactions WHERE status = 'keluar' AND vehicle_type = 'mobil';
SELECT 'Truck/Box Keluar' as Info, COUNT(*) as Total FROM parking_transactions WHERE status = 'keluar' AND vehicle_type = 'truck_box';
SELECT 'Pendapatan Hari Ini (01 Sep)' as Info, CONCAT('Rp ', FORMAT(SUM(amount), 0)) as Total FROM parking_transactions WHERE DATE(exit_time) = '2025-09-01' AND status = 'keluar';
SELECT 'Total Pendapatan Semua' as Info, CONCAT('Rp ', FORMAT(SUM(amount), 0)) as Total FROM parking_transactions WHERE status = 'keluar';
