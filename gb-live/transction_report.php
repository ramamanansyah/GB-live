<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$page_title = 'Rekap Transaksi';

// Total transaksi
$stmt = $pdo->query("SELECT COUNT(*) as total FROM parking_transactions");
$total_tx = $stmt->fetch()['total'];

// Total pendapatan
$stmt = $pdo->query("SELECT SUM(amount) as total_income FROM parking_transactions WHERE status = 'keluar'");
$total_income = $stmt->fetch()['total_income'] ?? 0;

// Per hari
$stmt = $pdo->query("
    SELECT DATE(entry_time) as day, COUNT(*) as count, SUM(amount) as income 
    FROM parking_transactions 
    WHERE status = 'keluar' 
    GROUP BY DATE(entry_time) 
    ORDER BY day DESC 
    LIMIT 7
");
$daily_data = $stmt->fetchAll();

// Per jenis kendaraan
$stmt = $pdo->query("
    SELECT vehicle_type, COUNT(*) as count, SUM(amount) as income 
    FROM parking_transactions 
    WHERE status = 'keluar' 
    GROUP BY vehicle_type
");
$vehicle_data = $stmt->fetchAll();

include 'includes/header.php';
include 'includes/sidebar.php';
?>

<div class="main-content">
    <div class="header">
        <h2><?php echo $page_title; ?></h2>
        <div class="user-info">
            <div class="user-initials"><?php echo strtoupper(substr($_SESSION['full_name'], 0, 2)); ?></div>
            <span><?php echo htmlspecialchars($_SESSION['full_name']); ?></span>
        </div>
    </div>
    
    <div class="stats-container">
        <div class="stat-card">
            <h3>Total Transaksi</h3>
            <div class="value"><?php echo $total_tx; ?></div>
        </div>
        <div class="stat-card">
            <h3>Total Pendapatan</h3>
            <div class="value">Rp <?php echo number_format($total_income, 0, ',', '.'); ?></div>
        </div>
    </div>

    <div class="charts-container">
        <div class="chart-box">
            <h3>Transaksi Harian</h3>
            <canvas id="dailyChart"></canvas>
        </div>
        
        <div class="chart-box">
            <h3>Distribusi Jenis Mobil</h3>
            <canvas id="vehicleChart"></canvas>
        </div>
    </div>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
        const dailyCtx = document.getElementById('dailyChart').getContext('2d');
        new Chart(dailyCtx, {
            type: 'bar',
            data: {
                labels: <?php echo json_encode(array_column($daily_data, 'day')); ?>,
                datasets: [{
                    label: 'Jumlah Transaksi',
                    data: <?php echo json_encode(array_column($daily_data, 'count')); ?>,
                    backgroundColor: '#667eea'
                }, {
                    label: 'Pendapatan (Rp Juta)',
                    data: <?php echo json_encode(array_map(fn($v) => $v / 1000000, array_column($daily_data, 'income'))); ?>,
                    backgroundColor: '#764ba2',
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true },
                    y1: { beginAtZero: true, position: 'right' }
                }
            }
        });

        const vehicleCtx = document.getElementById('vehicleChart').getContext('2d');
        new Chart(vehicleCtx, {
            type: 'pie',
            data: {
                labels: <?php echo json_encode(array_column($vehicle_data, 'vehicle_type')); ?>,
                datasets: [{
                    data: <?php echo json_encode(array_column($vehicle_data, 'count')); ?>,
                    backgroundColor: ['#667eea', '#764ba2', '#f093fb']
                }]
            },
            options: {
                responsive: true
            }
        });
</script>

<?php include 'includes/footer.php'; ?>