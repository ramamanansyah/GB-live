<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$page_title = 'Kelola Transaksi Parkir';
$success = '';
$error = '';

// CREATE - Tambah transaksi baru
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['add_transaction'])) {
    $vehicle_type = $_POST['vehicle_type'];
    $license_plate = strtoupper(trim($_POST['license_plate']));
    $entry_time = $_POST['entry_time'];
    $location = $_POST['location'] ?? 'Parkir Utama';
    
    try {
        $stmt = $pdo->prepare("INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, status, location, amount) VALUES (?, ?, ?, 'masuk', ?, 0)");
        $stmt->execute([$vehicle_type, $license_plate, $entry_time, $location]);
        $success = "✅ Transaksi berhasil ditambahkan!";
    } catch (PDOException $e) {
        $error = "❌ Gagal menambahkan transaksi: " . $e->getMessage();
    }
}

// UPDATE - Edit transaksi (hanya admin)
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update_transaction'])) {
    if ($_SESSION['role'] != 'admin') {
        $error = "❌ Anda tidak memiliki akses untuk mengedit transaksi!";
    } else {
    $id = $_POST['transaction_id'];
    $vehicle_type = $_POST['vehicle_type'];
    $license_plate = strtoupper(trim($_POST['license_plate']));
    $entry_time = $_POST['entry_time'];
    $exit_time = !empty($_POST['exit_time']) ? $_POST['exit_time'] : null;
    $location = $_POST['location'];
    $status = $_POST['status'];
    
    // Calculate duration and amount if exit_time is set
    if ($exit_time && $entry_time) {
        $entry = new DateTime($entry_time);
        $exit = new DateTime($exit_time);
        $duration = $exit->diff($entry)->i + ($exit->diff($entry)->h * 60) + ($exit->diff($entry)->days * 24 * 60);
        
        $rates = ['motor' => 5000, 'mobil' => 10000, 'truck_box' => 20000];
        $rate = $rates[$vehicle_type];
        $hours = ceil($duration / 60);
        $amount = $hours * $rate;
    } else {
        $duration = null;
        $amount = 0;
    }
    
    try {
        $stmt = $pdo->prepare("UPDATE parking_transactions SET vehicle_type = ?, license_plate = ?, entry_time = ?, exit_time = ?, duration = ?, amount = ?, status = ?, location = ? WHERE id = ?");
        $stmt->execute([$vehicle_type, $license_plate, $entry_time, $exit_time, $duration, $amount, $status, $location, $id]);
        $success = "✅ Transaksi berhasil diupdate!";
    } catch (PDOException $e) {
        $error = "❌ Gagal mengupdate transaksi: " . $e->getMessage();
    }
    }
}

// DELETE - Hapus transaksi (hanya admin)
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['delete_transaction'])) {
    if ($_SESSION['role'] != 'admin') {
        $error = "❌ Anda tidak memiliki akses untuk menghapus transaksi!";
    } else {
    $id = $_POST['transaction_id'];
    
    try {
        $stmt = $pdo->prepare("DELETE FROM parking_transactions WHERE id = ?");
        $stmt->execute([$id]);
        $success = "✅ Transaksi berhasil dihapus!";
    } catch (PDOException $e) {
        $error = "❌ Gagal menghapus transaksi: " . $e->getMessage();
    }
    }
}

// CHECKOUT - Proses kendaraan keluar
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['checkout'])) {
    $id = $_POST['transaction_id'];
    $exit_time = date('Y-m-d H:i:s');
    
    $stmt = $pdo->prepare("SELECT * FROM parking_transactions WHERE id = ?");
    $stmt->execute([$id]);
    $transaction = $stmt->fetch();
    
    if ($transaction) {
        $entry = new DateTime($transaction['entry_time']);
        $exit = new DateTime($exit_time);
        $duration = $exit->diff($entry)->i + ($exit->diff($entry)->h * 60) + ($exit->diff($entry)->days * 24 * 60);
        
        $rates = ['motor' => 5000, 'mobil' => 10000, 'truck_box' => 20000];
        $rate = $rates[$transaction['vehicle_type']];
        $hours = ceil($duration / 60);
        $amount = $hours * $rate;
        
        $stmt = $pdo->prepare("UPDATE parking_transactions SET exit_time = ?, duration = ?, amount = ?, status = 'keluar' WHERE id = ?");
        $stmt->execute([$exit_time, $duration, $amount, $id]);
        $success = "✅ Kendaraan berhasil checkout! Biaya: Rp " . number_format($amount, 0, ',', '.');
    }
}

// READ - Ambil semua transaksi dengan pagination
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = 20;
$offset = ($page - 1) * $limit;

$search = isset($_GET['search']) ? $_GET['search'] : '';
$filter_status = isset($_GET['status']) ? $_GET['status'] : '';

$whereClause = "WHERE 1=1";
$params = [];

if ($search) {
    $whereClause .= " AND (license_plate LIKE ? OR vehicle_type LIKE ?)";
    $params[] = "%$search%";
    $params[] = "%$search%";
}

if ($filter_status) {
    $whereClause .= " AND status = ?";
    $params[] = $filter_status;
}

$countStmt = $pdo->prepare("SELECT COUNT(*) FROM parking_transactions $whereClause");
$countStmt->execute($params);
$totalRecords = $countStmt->fetchColumn();
$totalPages = ceil($totalRecords / $limit);

$stmt = $pdo->prepare("SELECT * FROM parking_transactions $whereClause ORDER BY entry_time DESC LIMIT $limit OFFSET $offset");
$stmt->execute($params);
$transactions = $stmt->fetchAll();

include 'includes/header.php';
include 'includes/sidebar.php';
?>

<style>
.main-content {
    flex: 1;
    margin-left: 240px;
    padding: 30px;
    background: #f5f7fa;
}

.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.header h2 {
    font-size: 28px;
    color: #1a2332;
    font-weight: 600;
}

.header-actions {
    display: flex;
    gap: 15px;
    align-items: center;
}

.form-container {
    background: white;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 25px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.form-container h3 {
    color: #1a2332;
    margin-bottom: 20px;
    font-size: 18px;
    font-weight: 600;
}

.form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 15px;
    margin-bottom: 20px;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    margin-bottom: 6px;
    color: #4a5568;
    font-weight: 500;
    font-size: 14px;
}

.form-group input,
.form-group select {
    padding: 10px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 14px;
    transition: all 0.3s;
}

.form-group input:focus,
.form-group select:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn {
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 14px;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-success {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 6px 12px;
    font-size: 12px;
}

.btn-warning {
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    color: white;
    padding: 6px 12px;
    font-size: 12px;
}

.btn-danger {
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
    padding: 6px 12px;
    font-size: 12px;
}

.alert {
    padding: 14px 18px;
    border-radius: 8px;
    margin-bottom: 20px;
    font-weight: 500;
}

.alert-success {
    background: #d1fae5;
    color: #065f46;
    border-left: 4px solid #10b981;
}

.alert-error {
    background: #fee2e2;
    color: #991b1b;
    border-left: 4px solid #ef4444;
}

.table-container {
    background: white;
    border-radius: 12px;
    padding: 25px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    overflow-x: auto;
}

.table-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.table-header h3 {
    color: #1a2332;
    font-size: 18px;
    font-weight: 600;
}

.search-filter {
    display: flex;
    gap: 10px;
}

.search-filter input,
.search-filter select {
    padding: 8px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 14px;
}

table {
    width: 100%;
    border-collapse: collapse;
}

thead {
    background: #f7fafc;
}

th {
    padding: 12px;
    text-align: left;
    font-weight: 600;
    color: #4a5568;
    font-size: 13px;
    border-bottom: 2px solid #e2e8f0;
}

td {
    padding: 12px;
    border-bottom: 1px solid #e2e8f0;
    font-size: 14px;
    color: #2d3748;
}

tr:hover {
    background: #f7fafc;
}

.status-badge {
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
    display: inline-block;
}

.status-masuk {
    background: #dbeafe;
    color: #1e40af;
}

.status-keluar {
    background: #d1fae5;
    color: #065f46;
}

.action-buttons {
    display: flex;
    gap: 5px;
}

.pagination {
    display: flex;
    justify-content: center;
    gap: 5px;
    margin-top: 20px;
}

.pagination a,
.pagination span {
    padding: 8px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    text-decoration: none;
    color: #4a5568;
    font-size: 14px;
}

.pagination a:hover {
    background: #f7fafc;
}

.pagination .active {
    background: #667eea;
    color: white;
    border-color: #667eea;
}

.modal {
    display: none;
    position: fixed;
    z-index: 1000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
}

.modal-content {
    background: white;
    margin: 5% auto;
    padding: 30px;
    border-radius: 12px;
    width: 90%;
    max-width: 600px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.modal-header h3 {
    color: #1a2332;
    font-size: 20px;
    font-weight: 600;
}

.close {
    font-size: 28px;
    font-weight: bold;
    color: #718096;
    cursor: pointer;
}

.close:hover {
    color: #1a2332;
}
</style>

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

    <?php if ($success): ?>
        <div class="alert alert-success"><?php echo $success; ?></div>
    <?php endif; ?>
    
    <?php if ($error): ?>
        <div class="alert alert-error"><?php echo $error; ?></div>
    <?php endif; ?>
    
    <!-- Form Tambah Transaksi -->
    <div class="form-container">
        <h3><i class="fas fa-plus-circle"></i> Tambah Transaksi Baru</h3>
        <form method="POST">
            <div class="form-grid">
                <div class="form-group">
                    <label><i class="fas fa-car"></i> Jenis Kendaraan</label>
                    <select name="vehicle_type" required>
                        <option value="">Pilih Jenis</option>
                        <option value="motor">🏍️ Motor</option>
                        <option value="mobil">🚗 Mobil</option>
                        <option value="truck_box">🚚 Truck/Box</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label><i class="fas fa-id-card"></i> Nomor Polisi</label>
                    <input type="text" name="license_plate" placeholder="B 1234 ABC" required>
                </div>
                
                <div class="form-group">
                    <label><i class="fas fa-clock"></i> Waktu Masuk</label>
                    <input type="datetime-local" name="entry_time" value="<?php echo date('Y-m-d\TH:i'); ?>" required>
                </div>
                
                <div class="form-group">
                    <label><i class="fas fa-map-marker-alt"></i> Lokasi</label>
                    <select name="location">
                        <option value="Parkir Utama">Parkir Utama</option>
                        <option value="Parkir Basement">Parkir Basement</option>
                        <option value="Parkir VIP">Parkir VIP</option>
                    </select>
                </div>
            </div>
            
            <button type="submit" name="add_transaction" class="btn btn-primary">
                <i class="fas fa-plus"></i> Tambah Transaksi
            </button>
        </form>
    </div>
    
    <!-- Tabel Transaksi -->
    <div class="table-container">
        <div class="table-header">
            <h3><i class="fas fa-list"></i> Daftar Transaksi (<?php echo number_format($totalRecords); ?> total)</h3>
            <div class="search-filter">
                <form method="GET" style="display: flex; gap: 10px;">
                    <input type="text" name="search" placeholder="Cari nopol..." value="<?php echo htmlspecialchars($search); ?>">
                    <select name="status">
                        <option value="">Semua Status</option>
                        <option value="masuk" <?php echo $filter_status == 'masuk' ? 'selected' : ''; ?>>Masuk</option>
                        <option value="keluar" <?php echo $filter_status == 'keluar' ? 'selected' : ''; ?>>Keluar</option>
                    </select>
                    <button type="submit" class="btn btn-primary" style="padding: 8px 16px;">
                        <i class="fas fa-search"></i>
                    </button>
                </form>
            </div>
        </div>
        
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Jenis</th>
                    <th>Nopol</th>
                    <th>Waktu Masuk</th>
                    <th>Waktu Keluar</th>
                    <th>Durasi</th>
                    <th>Biaya</th>
                    <th>Status</th>
                    <th>Lokasi</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($transactions as $tx): ?>
                <tr>
                    <td><strong>#<?php echo str_pad($tx['id'], 4, '0', STR_PAD_LEFT); ?></strong></td>
                    <td>
                        <?php 
                        $icons = ['motor' => '🏍️', 'mobil' => '🚗', 'truck_box' => '🚚'];
                        echo $icons[$tx['vehicle_type']] . ' ' . ucfirst(str_replace('_', '/', $tx['vehicle_type'])); 
                        ?>
                    </td>
                    <td><strong><?php echo htmlspecialchars($tx['license_plate']); ?></strong></td>
                    <td><?php echo date('d/m/Y H:i', strtotime($tx['entry_time'])); ?></td>
                    <td><?php echo $tx['exit_time'] ? date('d/m/Y H:i', strtotime($tx['exit_time'])) : '-'; ?></td>
                    <td><?php echo $tx['duration'] ? $tx['duration'] . ' menit' : '-'; ?></td>
                    <td><strong>Rp <?php echo number_format($tx['amount'], 0, ',', '.'); ?></strong></td>
                    <td>
                        <span class="status-badge status-<?php echo $tx['status']; ?>">
                            <?php echo ucfirst($tx['status']); ?>
                        </span>
                    </td>
                    <td><?php echo $tx['location']; ?></td>
                    <td>
                        <div class="action-buttons">
                            <?php if ($tx['status'] == 'masuk'): ?>
                                <form method="POST" style="display: inline;">
                                    <input type="hidden" name="transaction_id" value="<?php echo $tx['id']; ?>">
                                    <button type="submit" name="checkout" class="btn btn-success" title="Checkout">
                                        <i class="fas fa-sign-out-alt"></i>
                                    </button>
                                </form>
                            <?php endif; ?>
                            
                            <?php if ($_SESSION['role'] == 'admin'): ?>
                            <button onclick="openEditModal(<?php echo htmlspecialchars(json_encode($tx)); ?>)" class="btn btn-warning" title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            
                            <form method="POST" style="display: inline;" onsubmit="return confirm('Yakin ingin menghapus transaksi ini?');">
                                <input type="hidden" name="transaction_id" value="<?php echo $tx['id']; ?>">
                                <button type="submit" name="delete_transaction" class="btn btn-danger" title="Hapus">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </form>
                            <?php endif; ?>
                        </div>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
        
        <!-- Pagination -->
        <?php if ($totalPages > 1): ?>
        <div class="pagination">
            <?php if ($page > 1): ?>
                <a href="?page=<?php echo $page - 1; ?>&search=<?php echo urlencode($search); ?>&status=<?php echo $filter_status; ?>">
                    <i class="fas fa-chevron-left"></i>
                </a>
            <?php endif; ?>
            
            <?php for ($i = 1; $i <= $totalPages; $i++): ?>
                <?php if ($i == $page): ?>
                    <span class="active"><?php echo $i; ?></span>
                <?php else: ?>
                    <a href="?page=<?php echo $i; ?>&search=<?php echo urlencode($search); ?>&status=<?php echo $filter_status; ?>">
                        <?php echo $i; ?>
                    </a>
                <?php endif; ?>
            <?php endfor; ?>
            
            <?php if ($page < $totalPages): ?>
                <a href="?page=<?php echo $page + 1; ?>&search=<?php echo urlencode($search); ?>&status=<?php echo $filter_status; ?>">
                    <i class="fas fa-chevron-right"></i>
                </a>
            <?php endif; ?>
        </div>
        <?php endif; ?>
    </div>
</div>

<!-- Modal Edit -->
<div id="editModal" class="modal">
    <div class="modal-content">
        <div class="modal-header">
            <h3><i class="fas fa-edit"></i> Edit Transaksi</h3>
            <span class="close" onclick="closeEditModal()">&times;</span>
        </div>
        <form method="POST" id="editForm">
            <input type="hidden" name="transaction_id" id="edit_id">
            <div class="form-grid">
                <div class="form-group">
                    <label>Jenis Kendaraan</label>
                    <select name="vehicle_type" id="edit_vehicle_type" required>
                        <option value="motor">Motor</option>
                        <option value="mobil">Mobil</option>
                        <option value="truck_box">Truck/Box</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label>Nomor Polisi</label>
                    <input type="text" name="license_plate" id="edit_license_plate" required>
                </div>
                
                <div class="form-group">
                    <label>Waktu Masuk</label>
                    <input type="datetime-local" name="entry_time" id="edit_entry_time" required>
                </div>
                
                <div class="form-group">
                    <label>Waktu Keluar</label>
                    <input type="datetime-local" name="exit_time" id="edit_exit_time">
                </div>
                
                <div class="form-group">
                    <label>Lokasi</label>
                    <select name="location" id="edit_location">
                        <option value="Parkir Utama">Parkir Utama</option>
                        <option value="Parkir Basement">Parkir Basement</option>
                        <option value="Parkir VIP">Parkir VIP</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label>Status</label>
                    <select name="status" id="edit_status">
                        <option value="masuk">Masuk</option>
                        <option value="keluar">Keluar</option>
                    </select>
                </div>
            </div>
            
            <div style="display: flex; gap: 10px; margin-top: 20px;">
                <button type="submit" name="update_transaction" class="btn btn-primary">
                    <i class="fas fa-save"></i> Simpan Perubahan
                </button>
                <button type="button" onclick="closeEditModal()" class="btn btn-danger">
                    <i class="fas fa-times"></i> Batal
                </button>
            </div>
        </form>
    </div>
</div>

<script>
function openEditModal(transaction) {
    document.getElementById('edit_id').value = transaction.id;
    document.getElementById('edit_vehicle_type').value = transaction.vehicle_type;
    document.getElementById('edit_license_plate').value = transaction.license_plate;
    document.getElementById('edit_entry_time').value = transaction.entry_time.replace(' ', 'T').substring(0, 16);
    document.getElementById('edit_exit_time').value = transaction.exit_time ? transaction.exit_time.replace(' ', 'T').substring(0, 16) : '';
    document.getElementById('edit_location').value = transaction.location;
    document.getElementById('edit_status').value = transaction.status;
    
    document.getElementById('editModal').style.display = 'block';
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target == modal) {
        closeEditModal();
    }
}
</script>

<?php include 'includes/footer.php'; ?>
