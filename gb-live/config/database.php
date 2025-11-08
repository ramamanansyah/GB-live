<?php
$host = 'localhost';
$dbname = 'gb_live_report'; // Ganti dengan nama DB Anda
$username = 'root'; // Username default XAMPP
$password = ''; // Password default XAMPP (kosong)

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Koneksi gagal: " . $e->getMessage());
}
?>