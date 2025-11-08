<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$page_title = 'Pengguna';

$stmt = $pdo->query("SELECT * FROM users ORDER BY full_name");
$users = $stmt->fetchAll();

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
        <h3>Data Pengguna</h3>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nama Lengkap</th>
                    <th>Username</th>
                    <th>Peran</th>
                    <th>Dibuat</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($users as $user): ?>
                <tr>
                    <td><?php echo htmlspecialchars($user['id']); ?></td>
                    <td><?php echo htmlspecialchars($user['full_name']); ?></td>
                    <td><?php echo htmlspecialchars($user['username']); ?></td>
                    <td><?php echo htmlspecialchars($user['role']); ?></td>
                    <td><?php echo date('d M Y', strtotime($user['created_at'])); ?></td>
                    <td>
                        <button class="action-btn btn-primary">Edit</button>
                        <button class="action-btn btn-danger">Hapus</button>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<?php include 'includes/footer.php'; ?>