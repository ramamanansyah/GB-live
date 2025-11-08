-- =====================================================
-- UPDATE USER ROLE
-- Mengubah user 'tangguh' menjadi role 'user'
-- =====================================================

USE gb_live_report;

-- Update role tangguh dari 'admin' menjadi 'user'
UPDATE users SET role = 'user' WHERE username = 'tangguh';

-- Verifikasi
SELECT username, email, full_name, role FROM users ORDER BY id;

-- Hasil yang diharapkan:
-- rama    | rama@gblive.com    | Rama    | admin
-- farid   | farid@gblive.com   | Farid   | admin
-- ataya   | ataya@gblive.com   | Ataya   | admin
-- tangguh | tangguh@gblive.com | Tangguh | user
