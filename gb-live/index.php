<?php
session_start();
require_once 'config/database.php';

$error = '';

// Redirect jika sudah login
if (isset($_SESSION['user_id'])) {
    header('Location: dashboard.php');
    exit();
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = trim($_POST['username']);
    $password = $_POST['password'];
    
    if (!empty($username) && !empty($password)) {
        // Query user dari database
        $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
        $stmt->execute([$username, $username]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user && password_verify($password, $user['password'])) {
            // Login berhasil
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            $_SESSION['full_name'] = $user['full_name'];
            $_SESSION['role'] = $user['role'];
            
            header('Location: dashboard.php');
            exit();
        } else {
            $error = 'Username/Email atau Password salah!';
        }
    } else {
        $error = 'Harap isi semua field!';
    }
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GB — Live Report</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        body {
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #3b1e54 100%);
            font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #fff;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            overflow: hidden;
        }
        
        body::before {
            content: '';
            position: absolute;
            bottom: -50%;
            right: -20%;
            width: 800px;
            height: 800px;
            background: radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%);
            border-radius: 50%;
            filter: blur(60px);
        }
        
        .login-container {
            width: 440px;
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
            padding: 48px;
            text-align: center;
            position: relative;
            z-index: 1;
        }
        
        .login-logo {
            width: 80px;
            height: 80px;
            margin: 0 auto 24px;
            background: radial-gradient(circle, rgba(0, 200, 255, 0.3) 0%, rgba(0, 150, 255, 0.1) 60%, transparent 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid #00c8ff;
            box-shadow: 0 0 30px rgba(0, 200, 255, 0.5), 
                        0 0 20px rgba(0, 200, 255, 0.3) inset;
            animation: loginNeonPulse 2s ease-in-out infinite;
        }
        
        @keyframes loginNeonPulse {
            0%, 100% {
                box-shadow: 0 0 30px rgba(0, 200, 255, 0.5), 
                            0 0 20px rgba(0, 200, 255, 0.3) inset;
            }
            50% {
                box-shadow: 0 0 45px rgba(0, 200, 255, 0.7), 
                            0 0 25px rgba(0, 200, 255, 0.4) inset;
            }
        }
        
        .login-logo i {
            color: #00c8ff;
            font-size: 36px;
            filter: drop-shadow(0 0 8px rgba(0, 200, 255, 0.8));
        }
        
        .login-container h1 {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 8px;
            color: white;
        }
        
        .login-container p {
            font-size: 14px;
            color: #94a3b8;
            margin-bottom: 32px;
        }
        
        .form-group {
            margin-bottom: 20px;
            text-align: left;
        }
        
        .form-group label {
            display: block;
            font-size: 13px;
            color: #cbd5e1;
            margin-bottom: 8px;
            text-align: left;
            font-weight: 500;
        }
        
        .form-control {
            width: 100%;
            padding: 14px 16px;
            border: 1px solid rgba(148, 163, 184, 0.2);
            background: rgba(15, 23, 42, 0.5);
            border-radius: 10px;
            font-size: 15px;
            color: white;
            transition: all 0.3s;
        }
        
        .form-control::placeholder {
            color: #64748b;
        }
        
        .form-control:focus {
            outline: none;
            border-color: #00c8ff;
            background: rgba(15, 23, 42, 0.7);
            box-shadow: 0 0 0 3px rgba(0, 200, 255, 0.1);
        }
        
        .btn-login {
            width: 100%;
            padding: 14px;
            background: linear-gradient(90deg, #00c8ff 0%, #a855f7 50%, #ec4899 100%);
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            box-shadow: 0 4px 20px rgba(0, 200, 255, 0.3);
        }
        
        .btn-login:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 30px rgba(0, 200, 255, 0.5);
        }
        
        .remember-forgot {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            font-size: 13px;
        }
        
        .remember-forgot a {
            color: #00c8ff;
            text-decoration: none;
        }
        
        .remember-forgot a:hover {
            text-decoration: underline;
        }
        
        .version {
            position: absolute;
            bottom: 20px;
            right: 24px;
            font-size: 11px;
            color: #64748b;
        }
        
        .footer-text {
            font-size: 12px;
            color: #94a3b8;
            margin-top: 24px;
            text-align: center;
        }
        
        .footer-text a {
            color: #00c8ff;
            text-decoration: none;
        }
        
        .footer-text a:hover {
            text-decoration: underline;
        }
        
        .powered-by {
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 12px;
            color: #64748b;
        }
        
        .error-message {
            background: #fee;
            color: #c33;
            padding: 12px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-size: 14px;
            border: 1px solid #fcc;
        }
        
        .register-link {
            margin-top: 15px;
            font-size: 14px;
            color: #718096;
        }
        
        .register-link a {
            color: #667eea;
            font-weight: 600;
            text-decoration: none;
        }
        
        .register-link a:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="login-container">
        <div class="login-logo">
            <i class="fas fa-circle"></i>
        </div>
        
        <h1>GB — Live Report</h1>
        <p>Masuk untuk melihat Graphic Benchmark secara real-time</p>
        
        <?php if ($error): ?>
            <div class="error-message">
                <i class="fas fa-exclamation-circle"></i> <?php echo htmlspecialchars($error); ?>
            </div>
        <?php endif; ?>
        
        <form method="POST" action="index.php">
            <div class="form-group">
                <label for="username">Gunakan email/username dan kata sandi Anda</label>
                <input type="text" id="username" name="username" class="form-control" placeholder="you@example.com atau username" required>
            </div>
            
            <div class="form-group">
                <label for="password">&nbsp;</label>
                <input type="password" id="password" name="password" class="form-control" placeholder="••••••••" required>
            </div>
            
            <div class="remember-forgot">
                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; margin: 0;">
                    <input type="checkbox" name="remember" style="margin: 0;">
                    <span style="color: #cbd5e1;">Ingat saya</span>
                </label>
                <a href="#">Lupa password?</a>
            </div>
            
            <button type="submit" class="btn-login">
                <i class="fas fa-arrow-right"></i> Masuk
            </button>
            
            <div class="version">v2.0</div>
        </form>
        
        <p class="footer-text">
            Dengan login, Anda menyetujui 
            <a href="#">Ketentuan Layanan</a> 
            dan 
            <a href="#">Kebijakan Privasi</a> 
            GB — Live Report.
        </p>
    </div>
    
    <div class="powered-by">
        Powered by Kang Asep
    </div>
</body>
</html>