<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$page_title = 'Transaksi Parkir';
$success = '';
$error = '';

// Handle form submission untuk tambah transaksi
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['add_transaction'])) {
    $vehicle_type = $_POST['vehicle_type'];
    $license_plate = strtoupper(trim($_POST['license_plate']));
    $entry_time = $_POST['entry_time'];
    $location = $_POST['location'] ?? 'Parkir Utama';
    
    try {
        $stmt = $pdo->prepare("INSERT INTO parking_transactions (vehicle_type, license_plate, entry_time, status, location, amount) VALUES (?, ?, ?, 'masuk', ?, 0)");
        $stmt->execute([$vehicle_type, $license_plate, $entry_time, $location]);
        $success = "Transaksi berhasil ditambahkan!";
    } catch (PDOException $e) {
        $error = "Gagal menambahkan transaksi: " . $e->getMessage();
    }
}

// Handle checkout kendaraan
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['checkout'])) {
    $id = $_POST['transaction_id'];
    $exit_time = date('Y-m-d H:i:s');
    
    // Get transaction details
    $stmt = $pdo->prepare("SELECT * FROM parking_transactions WHERE id = ?");
    $stmt->execute([$id]);
    $transaction = $stmt->fetch();
    
    if ($transaction) {
        $entry = new DateTime($transaction['entry_time']);
        $exit = new DateTime($exit_time);
        $duration = $exit->diff($entry)->i + ($exit->diff($entry)->h * 60) + ($exit->diff($entry)->days * 24 * 60);
        
        // Calculate amount based on vehicle type
        $rates = ['motor' => 5000, 'mobil' => 10000, 'truck_box' => 20000];
        $rate = $rates[$transaction['vehicle_type']];
        $hours = ceil($duration / 60);
        $amount = $hours * $rate;
        
        // Update transaction
        $stmt = $pdo->prepare("UPDATE parking_transactions SET exit_time = ?, duration = ?, amount = ?, status = 'keluar' WHERE id = ?");
        $stmt->execute([$exit_time, $duration, $amount, $id]);
        $success = "Kendaraan berhasil checkout!";
    }
}

$stmt = $pdo->query("SELECT * FROM parking_transactions ORDER BY entry_time DESC LIMIT 50");
$transactions = $stmt->fetchAll();

include 'includes/header.php';
include 'includes/sidebar.php';
?>

<style>
.form-container {
    background: white;
    border-radius: 10px;
    padding: 25px;
    margin-bottom: 30px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
    margin-bottom: 20px;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    margin-bottom: 5px;
    color: #4a5568;
    font-weight: 500;
    font-size: 14px;
}

.form-group input,
.form-group select {
    padding: 10px 12px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 14px;
    transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus {
    outline: none;
    border-color: #667eea;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    transition: transform 0.2s;
}

.btn-primary:hover {
    transform: translateY(-2px);
}

.btn-checkout {
    background: #48bb78;
    color: white;
    padding: 6px 12px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
}

.btn-checkout:hover {
    background: #38a169;
}

.alert {
    padding: 12px 16px;
    border-radius: 6px;
    margin-bottom: 20px;
}

.alert-success {
    background: #c6f6d5;
    color: #22543d;
    border-left: 4px solid #48bb78;
}

.alert-error {
    background: #fed7d7;
    color: #742a2a;
    border-left: 4px solid #e53e3e;
}

.table-container {
    background: white;
    border-radius: 10px;
    padding: 25px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    overflow-x: auto;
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
}

.status-masuk {
    background: #bee3f8;
    color: #2c5282;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
}

.status-keluar {
    background: #c6f6d5;
    color: #22543d;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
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
    
    <div class="form-container">
        <h3 style="margin-bottom: 20px; color: #2d3748;">Tambah Transaksi Baru</h3>
        <form method="POST">
            <div class="form-grid">
                <div class="form-group">
                    <label>Jenis Kendaraan</label>
                    <select name="vehicle_type" required>
                        <option value="">Pilih Jenis</option>
                        <option value="motor">Motor</option>
                        <option value="mobil">Mobil</option>
                        <option value="truck_box">Truck/Box</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label>Nomor Polisi</label>
                    <input type="text" name="license_plate" placeholder="B 1234 ABC" required>
                </div>
                
                <div class="form-group">
                    <label>Waktu Masuk</label>
                    <input type="datetime-local" name="entry_time" value="<?php echo date('Y-m-d\TH:i'); ?>" required>
                </div>
                
                <div class="form-group">
                    <label>Lokasi</label>
                    <select name="location">
                        <option value="Parkir Utama">Parkir Utama</option>
                        <option value="Parkir Basement">Parkir Basement</option>
                        <option value="Parkir VIP">Parkir VIP</option>
                    </select>
                </div>
            </div>
            
            <button type="submit" name="add_transaction" class="btn-primary">
                <i class="fas fa-plus"></i> Tambah Transaksi
            </button>
        </form>
    </div>
    
    <div class="table-container">
        <h3 style="margin-bottom: 20px; color: #2d3748;">Daftar Transaksi</h3>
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
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($transactions as $tx): ?>
                <tr>
                    <td>#<?php echo str_pad($tx['id'], 4, '0', STR_PAD_LEFT); ?></td>
                    <td><?php echo ucfirst(str_replace('_', '/', $tx['vehicle_type'])); ?></td>
                    <td><strong><?php echo htmlspecialchars($tx['license_plate']); ?></strong></td>
                    <td><?php echo date('d/m/Y H:i', strtotime($tx['entry_time'])); ?></td>
                    <td><?php echo $tx['exit_time'] ? date('d/m/Y H:i', strtotime($tx['exit_time'])) : '-'; ?></td>
                    <td><?php echo $tx['duration'] ? $tx['duration'] . ' menit' : '-'; ?></td>
                    <td><strong>Rp <?php echo number_format($tx['amount'], 0, ',', '.'); ?></strong></td>
                    <td>
                        <span class="status-<?php echo $tx['status']; ?>">
                            <?php echo ucfirst($tx['status']); ?>
                        </span>
                    </td>
                    <td>
                        <?php if ($tx['status'] == 'masuk'): ?>
                            <form method="POST" style="display: inline;">
                                <input type="hidden" name="transaction_id" value="<?php echo $tx['id']; ?>">
                                <button type="submit" name="checkout" class="btn-checkout">
                                    <i class="fas fa-sign-out-alt"></i> Checkout
                                </button>
                            </form>
                        <?php else: ?>
                            <span style="color: #a0aec0; font-size: 12px;">Selesai</span>
                        <?php endif; ?>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<?php include 'includes/footer.php'; ?>