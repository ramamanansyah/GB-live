<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$page_title = 'Konfigurasi';

$stmt = $pdo->query("SELECT * FROM configurations ORDER BY key_name");
$configs = $stmt->fetchAll();

include 'includes/header.php';
include 'includes/sidebar.php';
?>

<div class="main-content">
    <div class="header">
        <h2><?php echo $page_title; ?></h2>
        <div class="header-actions">
            <div class="location-filter">
                Cakupan: <strong>Semua Lokasi</strong>
            </div>
            <div class="user-info">
                Akun Anda
                <div class="user-initials"><?php echo strtoupper(substr($_SESSION['full_name'], 0, 2)); ?></div>
            </div>
        </div>
    </div>
    
    <div class="table-container">
        <h3>Konfigurasi Sistem</h3>
        <table>
            <thead>
                <tr>
                    <th>Kunci</th>
                    <th>Nilai</th>
                    <th>Deskripsi</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($configs as $config): ?>
                <tr>
                    <td><?php echo htmlspecialchars($config['key_name']); ?></td>
                    <td><?php echo htmlspecialchars($config['value']); ?></td>
                    <td><?php echo htmlspecialchars($config['description']); ?></td>
                    <td>
                        <button class="action-btn btn-primary">Edit</button>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<?php include 'includes/footer.php'; ?>