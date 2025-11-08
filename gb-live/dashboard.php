<?php
session_start();
require_once 'config/database.php';

// Cek jika belum login
if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$page_title = 'Dashboard';

// Query untuk Chart 1: Grafik Pendapatan per Tanggal (7 hari terakhir)
$revenueQuery = "SELECT DATE(exit_time) as date, SUM(amount)/1000000 as revenue 
                 FROM parking_transactions 
                 WHERE status = 'keluar' AND exit_time >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
                 GROUP BY DATE(exit_time) 
                 ORDER BY date ASC";
$revenueStmt = $pdo->query($revenueQuery);
$revenueData = $revenueStmt->fetchAll(PDO::FETCH_ASSOC);

// Query untuk Chart 2: Rata-rata Pendapatan per Jam
$hourlyRevenueQuery = "SELECT HOUR(exit_time) as hour, AVG(amount)/1000000 as avg_revenue 
                       FROM parking_transactions 
                       WHERE status = 'keluar' AND exit_time IS NOT NULL
                       GROUP BY HOUR(exit_time) 
                       ORDER BY hour ASC";
$hourlyRevenueStmt = $pdo->query($hourlyRevenueQuery);
$hourlyRevenueData = $hourlyRevenueStmt->fetchAll(PDO::FETCH_ASSOC);

// Query untuk Chart 3: Rata-rata Lalu Lintas Kendaraan per Jam (Motor & Mobil)
$trafficQuery = "SELECT HOUR(exit_time) as hour, 
                 vehicle_type,
                 COUNT(*) as count 
                 FROM parking_transactions 
                 WHERE status = 'keluar' AND exit_time IS NOT NULL
                 GROUP BY HOUR(exit_time), vehicle_type 
                 ORDER BY hour ASC, vehicle_type";
$trafficStmt = $pdo->query($trafficQuery);
$trafficData = $trafficStmt->fetchAll(PDO::FETCH_ASSOC);

// Query untuk Chart 4: Persentase Kendaraan
$vehicleQuery = "SELECT vehicle_type, COUNT(*) as count 
                 FROM parking_transactions 
                 WHERE status = 'keluar'
                 GROUP BY vehicle_type";
$vehicleStmt = $pdo->query($vehicleQuery);
$vehicleData = $vehicleStmt->fetchAll(PDO::FETCH_ASSOC);

// Query untuk Stats Cards (menggunakan 01 Sep 2025 sebagai "hari ini")
$todayRevenueQuery = "SELECT SUM(amount) as total FROM parking_transactions WHERE DATE(exit_time) = '2025-09-01' AND status = 'keluar'";
$todayRevenueStmt = $pdo->query($todayRevenueQuery);
$todayRevenue = $todayRevenueStmt->fetch(PDO::FETCH_ASSOC)['total'] ?? 0;

// Total transaksi (kendaraan masuk = total - kendaraan keluar)
$totalTransQuery = "SELECT COUNT(*) as count FROM parking_transactions";
$totalTransStmt = $pdo->query($totalTransQuery);
$totalTrans = $totalTransStmt->fetch(PDO::FETCH_ASSOC)['count'] ?? 0;

$vehicleInQuery = "SELECT COUNT(*) as count FROM parking_transactions WHERE status = 'masuk'";
$vehicleInStmt = $pdo->query($vehicleInQuery);
$vehicleIn = $vehicleInStmt->fetch(PDO::FETCH_ASSOC)['count'] ?? 0;

$vehicleOutQuery = "SELECT COUNT(*) as count FROM parking_transactions WHERE status = 'keluar'";
$vehicleOutStmt = $pdo->query($vehicleOutQuery);
$vehicleOut = $vehicleOutStmt->fetch(PDO::FETCH_ASSOC)['count'] ?? 0;

$motorOutQuery = "SELECT COUNT(*) as count FROM parking_transactions WHERE status = 'keluar' AND vehicle_type = 'motor'";
$motorOutStmt = $pdo->query($motorOutQuery);
$motorOut = $motorOutStmt->fetch(PDO::FETCH_ASSOC)['count'] ?? 0;

$mobilOutQuery = "SELECT COUNT(*) as count FROM parking_transactions WHERE status = 'keluar' AND vehicle_type = 'mobil'";
$mobilOutStmt = $pdo->query($mobilOutQuery);
$mobilOut = $mobilOutStmt->fetch(PDO::FETCH_ASSOC)['count'] ?? 0;

$truckOutQuery = "SELECT COUNT(*) as count FROM parking_transactions WHERE status = 'keluar' AND vehicle_type = 'truck_box'";
$truckOutStmt = $pdo->query($truckOutQuery);
$truckOut = $truckOutStmt->fetch(PDO::FETCH_ASSOC)['count'] ?? 0;
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GB — Live Report | Dashboard</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        .dashboard-container {
            display: flex;
            min-height: 100vh;
        }

        .sidebar {
            width: 250px;
            background: linear-gradient(180deg, #2d3748 0%, #1a202c 100%);
            color: white;
            padding: 20px 0;
            box-shadow: 3px 0 10px rgba(0, 0, 0, 0.1);
        }

        .logo {
            text-align: center;
            padding: 0 20px 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            margin-bottom: 20px;
        }

        .logo h1 {
            font-size: 24px;
            font-weight: 700;
        }

        .logo span {
            color: #667eea;
        }

        .nav-links {
            list-style: none;
            padding: 0 15px;
        }

        .nav-links li {
            margin-bottom: 5px;
        }

        .nav-links a {
            display: flex;
            align-items: center;
            padding: 12px 15px;
            color: #e2e8f0;
            text-decoration: none;
            border-radius: 6px;
            transition: all 0.3s;
        }

        .nav-links a:hover, .nav-links a.active {
            background: rgba(102, 126, 234, 0.2);
            color: white;
        }

        .nav-links i {
            margin-right: 10px;
            width: 20px;
            text-align: center;
        }

        .main-content {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 15px;
            border-bottom: 1px solid #e2e8f0;
        }

        .header h2 {
            color: #2d3748;
            font-weight: 600;
        }

        .user-info {
            display: flex;
            align-items: center;
        }

        .user-info img {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            margin-right: 10px;
            background: #667eea;
        }

        .stats-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }

        .stat-card {
            background: white;
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            border-left: 4px solid #667eea;
        }

        .stat-card h3 {
            color: #718096;
            font-size: 16px;
            margin-bottom: 10px;
        }

        .stat-card .value {
            font-size: 28px;
            font-weight: 700;
            color: #2d3748;
        }

        .trend.up {
            color: #48bb78;
        }

        .trend.down {
            color: #e53e3e;
        }

        .charts-container {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 20px;
            margin-bottom: 30px;
        }

        .chart-box {
            background: white;
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }

        .chart-box h3 {
            margin-bottom: 20px;
            color: #2d3748;
            font-weight: 600;
        }
    </style>
</head>
<body>
    <div class="dashboard-container">
        <?php include 'includes/sidebar.php'; ?>
        
        <div class="main-content">
            <div class="header">
                <h2>Dashboard</h2>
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

            <!-- Stats Cards -->
            <div class="stats-container">
                <div class="stat-card">
                    <div class="stat-card-content">
                        <h3>Pendapatan Hari Ini</h3>
                        <div class="value">Rp <?php echo number_format($todayRevenue, 0, ',', '.'); ?></div>
                    </div>
                    <div class="stat-card-icon green">
                        <i class="fas fa-wallet"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-content">
                        <h3>Kendaraan Masuk</h3>
                        <div class="value"><?php echo number_format($vehicleIn, 0, ',', '.'); ?></div>
                    </div>
                    <div class="stat-card-icon blue">
                        <i class="fas fa-sign-in-alt"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-content">
                        <h3>Kendaraan Keluar</h3>
                        <div class="value"><?php echo number_format($vehicleOut, 0, ',', '.'); ?></div>
                    </div>
                    <div class="stat-card-icon pink">
                        <i class="fas fa-sign-out-alt"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-content">
                        <h3>Motor Keluar</h3>
                        <div class="value"><?php echo number_format($motorOut, 0, ',', '.'); ?></div>
                    </div>
                    <div class="stat-card-icon orange">
                        <i class="fas fa-motorcycle"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-content">
                        <h3>Mobil Keluar</h3>
                        <div class="value"><?php echo number_format($mobilOut, 0, ',', '.'); ?></div>
                    </div>
                    <div class="stat-card-icon indigo">
                        <i class="fas fa-car"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-content">
                        <h3>Truck/Box Keluar</h3>
                        <div class="value"><?php echo number_format($truckOut, 0, ',', '.'); ?></div>
                    </div>
                    <div class="stat-card-icon purple">
                        <i class="fas fa-truck"></i>
                    </div>
                </div>
            </div>

            <!-- Charts -->
            <div class="charts-container">
                <div class="chart-box">
                    <h3>Grafik Pendapatan (Juta)</h3>
                    <p style="font-size: 12px; color: #94a3b8; margin-bottom: 16px;">26 Aug – 01 Sep 2025 | Semua Lokasi</p>
                    <canvas id="revenueChart"></canvas>
                </div>
                
                <div class="chart-box">
                    <h3>Rata-rata Pendapatan per Jam (Juta)</h3>
                    <p style="font-size: 12px; color: #94a3b8; margin-bottom: 16px;">00:00 – 23:00</p>
                    <canvas id="hourlyRevenueChart"></canvas>
                </div>
                
                <div class="chart-box">
                    <h3>Rata-rata Lalu Lintas Kendaraan</h3>
                    <p style="font-size: 12px; color: #94a3b8; margin-bottom: 16px;">Motor vs Mobil per Jam</p>
                    <canvas id="trafficChart"></canvas>
                </div>
                
                <div class="chart-box">
                    <h3>Persentase Kendaraan</h3>
                    <p style="font-size: 12px; color: #94a3b8; margin-bottom: 16px;">Distribusi kendaraan keluar</p>
                    <canvas id="vehicleChart"></canvas>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Data dari PHP untuk Chart 1: Grafik Pendapatan
        const revenueDataFromDB = <?php echo json_encode($revenueData); ?>;
        const revenueLabels = revenueDataFromDB.map(item => {
            const date = new Date(item.date);
            return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
        });
        const revenueValues = revenueDataFromDB.map(item => parseFloat(item.revenue));
        
        // Grafik Pendapatan - Bar Chart (Black)
        const revenueCtx = document.getElementById('revenueChart').getContext('2d');
        new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: revenueLabels.length > 0 ? revenueLabels : ['26 Aug', '28 Aug', '30 Aug', '01 Sep'],
                datasets: [{
                    label: 'Pendapatan (Juta)',
                    data: revenueValues.length > 0 ? revenueValues : [38, 32, 45, 31],
                    backgroundColor: '#1a2332',
                    borderRadius: 6,
                    barThickness: 40
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(26, 35, 50, 0.95)',
                        padding: 12,
                        titleFont: { size: 13, weight: '600' },
                        bodyFont: { size: 14 },
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return 'Rp ' + context.parsed.y + ' Juta';
                            }
                        }
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        max: 60,
                        ticks: {
                            stepSize: 15,
                            color: '#64748b',
                            font: { size: 11 }
                        },
                        grid: {
                            color: '#e2e8f0',
                            drawBorder: false
                        },
                        border: { display: false }
                    },
                    x: {
                        ticks: {
                            color: '#64748b',
                            font: { size: 11 }
                        },
                        grid: {
                            display: false
                        },
                        border: { display: false }
                    }
                }
            }
        });

        // Data dari PHP untuk Chart 2: Rata-rata Pendapatan per Jam
        const hourlyRevenueDataFromDB = <?php echo json_encode($hourlyRevenueData); ?>;
        const hourlyLabels = [];
        const hourlyValues = [];
        
        // Buat array 24 jam dengan nilai default 0
        for (let i = 0; i < 24; i++) {
            hourlyLabels.push(i.toString().padStart(2, '0') + ':00');
            hourlyValues.push(0);
        }
        
        // Isi data dari database
        hourlyRevenueDataFromDB.forEach(item => {
            const hour = parseInt(item.hour);
            hourlyValues[hour] = parseFloat(item.avg_revenue);
        });
        
        // Filter untuk menampilkan hanya jam tertentu (setiap 4 jam)
        const displayHours = [2, 6, 10, 14, 18, 23];
        const filteredLabels = displayHours.map(h => hourlyLabels[h]);
        const filteredValues = displayHours.map(h => hourlyValues[h]);
        
        // Grafik Rata-rata Pendapatan per Jam - Line Chart (Cyan)
        const hourlyCtx = document.getElementById('hourlyRevenueChart').getContext('2d');
        new Chart(hourlyCtx, {
            type: 'line',
            data: {
                labels: filteredLabels,
                datasets: [{
                    label: 'Rata-rata per Jam',
                    data: filteredValues,
                    fill: true,
                    backgroundColor: 'rgba(0, 200, 255, 0.08)',
                    borderColor: '#00c8ff',
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#00c8ff',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(0, 200, 255, 0.95)',
                        padding: 12,
                        titleFont: { size: 13, weight: '600' },
                        bodyFont: { size: 14 },
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return 'Rp ' + context.parsed.y.toFixed(1) + ' Juta';
                            }
                        }
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        max: 4,
                        ticks: {
                            stepSize: 0.9,
                            color: '#64748b',
                            font: { size: 11 },
                            callback: function(value) {
                                return value.toFixed(1);
                            }
                        },
                        grid: {
                            color: '#e2e8f0',
                            drawBorder: false
                        },
                        border: { display: false }
                    },
                    x: {
                        ticks: {
                            color: '#64748b',
                            font: { size: 11 }
                        },
                        grid: {
                            display: false
                        },
                        border: { display: false }
                    }
                }
            }
        });
        
        // Data dari PHP untuk Chart 3: Rata-rata Lalu Lintas Kendaraan
        const trafficDataFromDB = <?php echo json_encode($trafficData); ?>;
        const trafficHours = [2, 6, 10, 14, 18, 23];
        const motorData = new Array(24).fill(0);
        const mobilData = new Array(24).fill(0);
        
        // Isi data dari database
        trafficDataFromDB.forEach(item => {
            const hour = parseInt(item.hour);
            const count = parseInt(item.count);
            if (item.vehicle_type === 'motor') {
                motorData[hour] = count;
            } else if (item.vehicle_type === 'mobil') {
                mobilData[hour] = count;
            }
        });
        
        // Filter untuk jam yang ditampilkan
        const trafficLabels = trafficHours.map(h => h.toString().padStart(2, '0') + ':00');
        const motorValues = trafficHours.map(h => motorData[h]);
        const mobilValues = trafficHours.map(h => mobilData[h]);
        
        // Grafik Rata-rata Lalu Lintas - Multi Line Chart
        const trafficCtx = document.getElementById('trafficChart').getContext('2d');
        new Chart(trafficCtx, {
            type: 'line',
            data: {
                labels: trafficLabels,
                datasets: [{
                    label: 'motor',
                    data: motorValues,
                    borderColor: '#ec4899',
                    backgroundColor: 'rgba(236, 72, 153, 0.05)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#ec4899',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }, {
                    label: 'mobil',
                    data: mobilValues,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.05)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: { 
                        display: true,
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: { size: 12 },
                            color: '#64748b'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(26, 35, 50, 0.95)',
                        padding: 12,
                        titleFont: { size: 13, weight: '600' },
                        bodyFont: { size: 13 },
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + context.parsed.y.toLocaleString() + ' kendaraan';
                            }
                        }
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        max: 1400,
                        ticks: {
                            stepSize: 350,
                            color: '#64748b',
                            font: { size: 11 },
                            callback: function(value) {
                                return value >= 1000 ? (value/1000) + 'k' : value;
                            }
                        },
                        grid: {
                            color: '#e2e8f0',
                            drawBorder: false
                        },
                        border: { display: false }
                    },
                    x: {
                        ticks: {
                            color: '#64748b',
                            font: { size: 11 }
                        },
                        grid: {
                            display: false
                        },
                        border: { display: false }
                    }
                }
            }
        });
        
        // Data dari PHP untuk Chart 4: Persentase Kendaraan
        const vehicleDataFromDB = <?php echo json_encode($vehicleData); ?>;
        const vehicleLabels = [];
        const vehicleCounts = [];
        const vehicleColors = {
            'mobil': '#64748b',
            'motor': '#94a3b8',
            'truck_box': '#cbd5e1'
        };
        const vehicleColorArray = [];
        
        // Proses data dari database
        vehicleDataFromDB.forEach(item => {
            let label = '';
            if (item.vehicle_type === 'mobil') label = 'Mobil';
            else if (item.vehicle_type === 'motor') label = 'Motor';
            else if (item.vehicle_type === 'truck_box') label = 'Truck/Box';
            
            vehicleLabels.push(label);
            vehicleCounts.push(parseInt(item.count));
            vehicleColorArray.push(vehicleColors[item.vehicle_type]);
        });
        
        const totalVehicles = vehicleCounts.reduce((a, b) => a + b, 0);
        
        // Grafik Persentase Kendaraan - Doughnut Chart
        const vehicleCtx = document.getElementById('vehicleChart').getContext('2d');
        
        new Chart(vehicleCtx, {
            type: 'doughnut',
            data: {
                labels: vehicleLabels.length > 0 ? vehicleLabels : ['Mobil', 'Motor', 'Truck/Box'],
                datasets: [{
                    data: vehicleCounts.length > 0 ? vehicleCounts : [3726, 7351, 401],
                    backgroundColor: vehicleColorArray.length > 0 ? vehicleColorArray : ['#64748b', '#94a3b8', '#cbd5e1'],
                    borderWidth: 0,
                    borderRadius: 4,
                    spacing: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: { 
                        display: true,
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: { size: 12 },
                            color: '#64748b',
                            generateLabels: function(chart) {
                                const data = chart.data;
                                if (data.labels.length && data.datasets.length) {
                                    return data.labels.map((label, i) => {
                                        const value = data.datasets[0].data[i];
                                        const percentage = ((value / totalVehicles) * 100).toFixed(1);
                                        return {
                                            text: label + ' (' + percentage + '%)',
                                            fillStyle: data.datasets[0].backgroundColor[i],
                                            hidden: false,
                                            index: i
                                        };
                                    });
                                }
                                return [];
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(26, 35, 50, 0.95)',
                        padding: 12,
                        titleFont: { size: 13, weight: '600' },
                        bodyFont: { size: 13 },
                        callbacks: {
                            label: function(context) {
                                const value = context.parsed;
                                const percentage = ((value / totalVehicles) * 100).toFixed(1);
                                return context.label + ': ' + value.toLocaleString() + ' (' + percentage + '%)';
                            }
                        }
                    }
                }
            }
        });
    </script>
</body>
</html>