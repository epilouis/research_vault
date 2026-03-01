-<?php
session_start();
require_once 'includes/db.php';
require_once 'includes/mailer.php';

$error = $success = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);

    if (!$email) {
        $error = "Invalid email.";
    } else {
        $check = $conn->prepare("SELECT id FROM users WHERE email = ?");
        $check->bind_param("s", $email);
        $check->execute();
        $check->store_result();

        if ($check->num_rows === 1) {

            // Invalidate old OTPs
        $invalidate = $conn->prepare("
    UPDATE password_reset_otps 
    SET used_at = NOW()
    WHERE email = ?
");

$invalidate->bind_param("s", $email);
$invalidate->execute();
$invalidate->close();


            $otp = random_int(100000, 999999);
            $otpHash = password_hash($otp, PASSWORD_DEFAULT);
            $expires = date('Y-m-d H:i:s', strtotime('+10 minutes'));

            $stmt = $conn->prepare("
                INSERT INTO password_reset_otps (email, otp_hash, expires_at)
                VALUES (?, ?, ?)
            ");
            $stmt->bind_param("sss", $email, $otpHash, $expires);
            $stmt->execute();

            sendOTP($email, $otp);

            $_SESSION['reset_email'] = $email;

            $success = "If the email exists, an OTP has been sent.";
        } else {
            $success = "If the email exists, an OTP has been sent.";
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Forgot Password - ResearchVault</title>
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
            transition: transform 0.3s ease;
        }
        
        .glass-card:hover {
            transform: translateY(-5px);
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
        
        .logo p {
            color: rgba(255, 255, 255, 0.7);
            font-size: 14px;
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
        
        .success-box {
            background: rgba(34, 197, 94, 0.15);
            border: 1px solid rgba(34, 197, 94, 0.3);
            color: #86EFAC;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 20px;
        }
        
        .otp-box {
            background: rgba(139, 92, 246, 0.15);
            border: 2px dashed rgba(251, 191, 36, 0.5);
            color: #E9D5FF;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: center;
            font-size: 18px;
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
            transition: all 0.3s ease;
        }
        
        .form-input:focus {
            outline: none;
            border-color: #FBBF24;
            box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.1);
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
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        
        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(139, 92, 246, 0.3);
        }
        
        .btn:active {
            transform: translateY(0);
        }
        
        .back-link {
            text-align: center;
            margin-top: 25px;
            color: rgba(255, 255, 255, 0.7);
        }
        
        .back-link a {
            color: #FBBF24;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 5px;
        }
        
        .back-link a:hover {
            color: white;
        }
        
        .otp-display {
            background: rgba(251, 191, 36, 0.1);
            border-radius: 10px;
            padding: 20px;
            margin: 20px 0;
            text-align: center;
        }
        
        .otp-code {
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 10px;
            color: #FBBF24;
            margin: 15px 0;
            font-family: monospace;
        }
        
        .timer {
            color: rgba(255, 255, 255, 0.7);
            font-size: 14px;
            margin-top: 10px;
        }
    </style>
</head>
<body>
    <div class="glass-card">
        <div class="logo">
            <h1>ResearchVault</h1>
            <p>Secure Password Recovery</p>
        </div>
        
        <?php if (!empty($error)): ?>
            <div class="error-box">
                <i class="fas fa-exclamation-circle"></i>
                <?php echo htmlspecialchars($error); ?>
            </div>
        <?php endif; ?>
        
        <?php if (!empty($success)): ?>
            <div class="success-box">
                <i class="fas fa-check-circle"></i>
                <?php echo htmlspecialchars($success); ?>
            </div>
            
            <?php if (!empty($otp_display)): ?>
                <div class="otp-display">
                    <p>Use this OTP to reset your password:</p>
                    <div class="otp-code"><?php echo substr($otp_display, strpos($otp_display, '<strong>') + 8, 6); ?></div>
                    <p class="timer">⏱️ Expires in 10 minutes</p>
                </div>
            <?php endif; ?>
            
            <div style="text-align: center; margin-top: 20px;">
                <a href="verify_otp.php" class="btn">
                    <i class="fas fa-arrow-right"></i> Enter OTP to Continue
                </a>
            </div>
            
        <?php else: ?>
            <form method="POST" action="">
                <div class="form-group">
                    <label for="email">
                        <i class="fas fa-envelope"></i> Your Email Address
                    </label>
                    <input type="email" name="email" id="email" required 
                           placeholder="Enter your registered email" class="form-input">
                    <p style="color: rgba(255, 255, 255, 0.6); font-size: 14px; margin-top: 5px;">
                        We'll send a 6-digit OTP to your email.
                    </p>
                </div>
                
                <button type="submit" class="btn">
                    <i class="fas fa-paper-plane"></i> Send OTP
                </button>
            </form>
        <?php endif; ?>
        
        <div class="back-link">
            <a href="login.php">
                <i class="fas fa-arrow-left"></i> Back to Login
            </a>
        </div>
    </div>
</body>
</html>