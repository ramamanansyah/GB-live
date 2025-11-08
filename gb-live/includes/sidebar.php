<div class="sidebar">
    <div class="logo">
        <div class="logo-icon">
            <i class="fas fa-circle"></i>
        </div>
        <div class="logo-text">
            <h1>GB — Live Report</h1>
            <p>Graphic Benchmark</p>
        </div>
    </div>
    
    <ul class="nav-links">
        <li>
            <a href="dashboard.php" class="<?php echo basename($_SERVER['PHP_SELF']) == 'dashboard.php' ? 'active' : ''; ?>">
                <i class="fas fa-th-large"></i>
                <span>Dashboard</span>
            </a>
        </li>
        <li>
            <a href="users.php" class="<?php echo basename($_SERVER['PHP_SELF']) == 'users.php' ? 'active' : ''; ?>">
                <i class="fas fa-users"></i>
                <span>Pengguna</span>
            </a>
        </li>
        <li>
            <a href="parking_transactions.php" class="<?php echo basename($_SERVER['PHP_SELF']) == 'parking_transactions.php' ? 'active' : ''; ?>">
                <i class="fas fa-file-alt"></i>
                <span>Transaksi Parkir</span>
            </a>
        </li>
        <li>
            <a href="manage_transactions.php" class="<?php echo basename($_SERVER['PHP_SELF']) == 'manage_transactions.php' ? 'active' : ''; ?>">
                <i class="fas fa-edit"></i>
                <span>Kelola Transaksi</span>
            </a>
        </li>
        <li>
            <a href="transaction_report.php" class="<?php echo basename($_SERVER['PHP_SELF']) == 'transaction_report.php' ? 'active' : ''; ?>">
                <i class="fas fa-chart-bar"></i>
                <span>Rekap Transaksi</span>
            </a>
        </li>
        <li>
            <a href="configuration.php" class="<?php echo basename($_SERVER['PHP_SELF']) == 'configuration.php' ? 'active' : ''; ?>">
                <i class="fas fa-cog"></i>
                <span>Konfigurasi</span>
            </a>
        </li>
        <li>
            <a href="logout.php">
                <i class="fas fa-sign-out-alt"></i>
                <span>Logout</span>
            </a>
        </li>
    </ul>
    
    <div style="position: absolute; bottom: 20px; left: 20px; right: 20px; color: #8b92a7; font-size: 11px;">
        Powered by Kang Asep
    </div>
</div>