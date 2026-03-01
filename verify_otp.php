<?php
session_start();
require_once 'includes/db.php';

$email = $_SESSION['reset_email'] ?? null;
$error = "";

if (!$email) {
    header("Location: forgot_password.php");
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $otp = trim($_POST['otp'] ?? '');

    $stmt = $conn->prepare("
        SELECT id, otp_hash
        FROM password_reset_otps
        WHERE email = ?
          AND expires_at > NOW()
          AND used_at IS NULL
        ORDER BY id DESC
        LIMIT 1
    ");

    $stmt->bind_param("s", $email);
    $stmt->execute();
    $res = $stmt->get_result();

    if ($row = $res->fetch_assoc()) {
        if (password_verify($otp, $row['otp_hash'])) {
            // Mark OTP as used
            $invalidate = $conn->prepare("
                UPDATE password_reset_otps
                SET used_at = NOW()
                WHERE id = ?
            ");
            $invalidate->bind_param("i", $row['id']);
            $invalidate->execute();

            // Set session variables for reset_password.php
            $_SESSION['otp_verified'] = true;
            $_SESSION['reset_email_verified'] = $email; // Store email in session
            
            // Redirect to reset password page
            header("Location: reset_password.php");
            exit;
        }
    }

    $error = "Invalid or expired OTP.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Verify OTP</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            background: linear-gradient(135deg, #0F0F1F 0%, #1a1a2e 50%, #16213e 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .glass-card {
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            border: 1px solid rgba(255, 255, 255, 0.15);
            padding: 40px;
            max-width: 500px;
            width: 100%;
            box-shadow: 0 20px 40px rgba(139, 92, 246, 0.25);
        }
        
        .logo {
            text-align: center;
            margin-bottom: 30px;
        }
        
        .logo h1 {
            font-size: 36px;
            font-weight: 900;
            background: linear-gradient(135deg, #FBBF24, #8B5CF6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 10px;
        }
        
        .error-box {
            background: rgba(239, 68, 68, 0.15);
            border: 1px solid rgba(239, 68, 68, 0.3);
            color: #FCA5A5;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            color: rgba(255, 255, 255, 0.8);
            margin-bottom: 8px;
            font-weight: 500;
        }
        
        .form-input {
            width: 100%;
            padding: 15px 20px;
            border-radius: 12px;
            border: 1px solid rgba(139, 92, 246, 0.3);
            background: rgba(255, 255, 255, 0.08);
            color: white;
            font-size: 16px;
            text-align: center;
            letter-spacing: 10px;
            font-size: 24px;
            font-family: monospace;
        }
        
        .btn {
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #8B5CF6, #FBBF24);
            color: white;
            border: none;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        
        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(139, 92, 246, 0.3);
        }
        
        .email-display {
            background: rgba(139, 92, 246, 0.1);
            padding: 15px;
            border-radius: 10px;
            text-align: center;
            margin-bottom: 20px;
            color: #E9D5FF;
        }
    </style>
</head>
<body>
    <div class="glass-card">
        <div class="logo">
            <h1>Verify OTP</h1>
            <p style="color: rgba(255, 255, 255, 0.7);">Enter the 6-digit code sent to your email</p>
        </div>
        
        <div class="email-display">
            <i class="fas fa-envelope"></i>
            <?= htmlspecialchars($email) ?>
        </div>
        
        <?php if ($error): ?>
            <div class="error-box">
                <i class="fas fa-exclamation-circle"></i>
                <?= htmlspecialchars($error) ?>
            </div>
        <?php endif; ?>
        
        <form method="POST">
            <div class="form-group">
                <label for="otp">Enter 6-digit OTP</label>
                <input
                    type="text"
                    id="otp"
                    name="otp"
                    maxlength="6"
                    pattern="[0-9]{6}"
                    placeholder="000000"
                    required
                    class="form-input"
                    autocomplete="off"
                    autofocus
                >
            </div>
            
            <button type="submit" class="btn">
                <i class="fas fa-check-circle"></i> Verify & Continue
            </button>
        </form>
        
        <div style="text-align: center; margin-top: 25px; color: rgba(255, 255, 255, 0.7);">
            <p><a href="forgot_password.php" style="color: #FBBF24; text-decoration: none;">
                <i class="fas fa-redo"></i> Request New OTP
            </a></p>
            <p style="margin-top: 10px;">
                <a href="login.php" style="color: rgba(255, 255, 255, 0.7);">
                    <i class="fas fa-arrow-left"></i> Back to Login
                </a>
            </p>
        </div>
    </div>
    
    <script>
        // Auto-focus and auto-tab OTP input
        document.getElementById('otp').focus();
        
        // Auto move to next input (if you had multiple boxes)
        document.getElementById('otp').addEventListener('input', function(e) {
            if (this.value.length === 6) {
                this.form.submit();
            }
        });
    </script>
</body>
</html>