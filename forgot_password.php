<?php
require_once 'includes/db.php';
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/mailer.php';

$error = $success = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);

    if (!$email) {
        $error = "Invalid email.";
    } else {
        // Keep local testing unblocked; production requests remain protected.
        $isLocalRecovery = rv_is_local_development_host();
        $ipLimit = $isLocalRecovery ? ['allowed' => true] : rv_rate_limit_consume($conn, 'password_reset_ip', rv_client_ip(), 10, 900);
        $emailLimit = $isLocalRecovery ? ['allowed' => true] : rv_rate_limit_consume($conn, 'password_reset_email', $email, 3, 900);

        if (!$ipLimit['allowed'] || !$emailLimit['allowed']) {
            $error = "Too many password-reset requests. Please try again later.";
        } else {
            $check = $conn->prepare("SELECT id FROM users WHERE email = ?");
            if (!$check) {
                error_log('Password reset lookup preparation failed: ' . $conn->error);
                $error = "We couldn't process that request right now. Please try again later.";
            } else {
                $check->bind_param("s", $email);
                $check->execute();
                $check->store_result();

                if ($check->num_rows === 1) {
                    $otp = random_int(100000, 999999);
                    $otpHash = password_hash($otp, PASSWORD_DEFAULT);
                    $expires = date('Y-m-d H:i:s', strtotime('+10 minutes'));

                    if ($isLocalRecovery) {
                        // Local development can test recovery without requiring the OTP table.
                        $_SESSION['local_reset_otp_hash'] = $otpHash;
                        $_SESSION['local_reset_otp_expires'] = strtotime($expires);
                    } else {
                        $invalidate = $conn->prepare("UPDATE password_reset_otps SET used_at = NOW() WHERE email = ?");
                        if (!$invalidate) {
                            error_log('Password reset invalidation preparation failed: ' . $conn->error);
                            $error = "We couldn't start password recovery right now. Please try again later.";
                        } else {
                            $invalidate->bind_param("s", $email);
                            $invalidate->execute();
                            $invalidate->close();
                        }

                        if ($error === '') {
                            $stmt = $conn->prepare("INSERT INTO password_reset_otps (email, otp_hash, expires_at) VALUES (?, ?, ?)");
                            if (!$stmt) {
                                error_log('Password reset insert preparation failed: ' . $conn->error);
                                $error = "We couldn't start password recovery right now. Please try again later.";
                            } else {
                                $stmt->bind_param("sss", $email, $otpHash, $expires);
                                if (!$stmt->execute()) {
                                    error_log('Password reset OTP insert failed: ' . $stmt->error);
                                    $error = "We couldn't start password recovery right now. Please try again later.";
                                }
                                $stmt->close();
                            }
                        }
                    }

                    if ($error === '' && !sendOTP($email, $otp)) {
                        $error = "We couldn't send the OTP right now. Please try again later.";
                    }

                    if ($error === '') {
                        $_SESSION['reset_email'] = $email;
                        $success = "If the email exists, an OTP has been sent. Check your inbox and spam folder.";
                    }
                } else {
                    $success = "If the email exists, an OTP has been sent.";
                }
                $check->close();
            }
        }
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Forgot Password - ResearchVault</title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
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

        .otp-sent { animation: otpSentIn .55s ease-out both; }
        .otp-sent i { animation: otpCheck .7s .2s ease-out both; }
        .send-otp-icon { transition: transform .25s ease; }
        #forgotPasswordForm.is-sending .send-otp-icon { animation: otpPlane 1s ease-in-out infinite; }
        #forgotPasswordForm.is-sending .send-otp-button { opacity: .8; cursor: wait; }
        @keyframes otpSentIn { from { opacity: 0; transform: translateY(8px) scale(.98); } to { opacity: 1; transform: none; } }
        @keyframes otpCheck { from { transform: scale(.5) rotate(-20deg); opacity: 0; } to { transform: scale(1) rotate(0); opacity: 1; } }
        @keyframes otpPlane { 0%, 100% { transform: translateX(0) rotate(0); } 50% { transform: translateX(4px) rotate(8deg); } }
        @media (prefers-reduced-motion: reduce) { .otp-sent, .otp-sent i, #forgotPasswordForm.is-sending .send-otp-icon { animation: none; } }
    </style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head>
<body>
    <div class="glass-card">
        <div class="logo">
            <h1>ResearchVault</h1>
            <p>Secure Password Recovery</p>
        </div>
        
        <?php if (!empty($error)): ?>
            <div class="error-box" role="alert">
                <i class="fas fa-exclamation-circle"></i>
                <?php echo htmlspecialchars($error); ?>
            </div>
        <?php endif; ?>
        
        <?php if (!empty($success)): ?>
            <div class="success-box otp-sent" role="status">
                <i class="fas fa-check-circle"></i>
                <?php echo htmlspecialchars($success); ?>
            </div>
            
            <div style="text-align: center; margin-top: 20px;">
                <a href="verify_otp.php" class="btn">
                    <i class="fas fa-arrow-right"></i> Enter OTP to Continue
                </a>
            </div>
            
        <?php else: ?>
            <form method="POST" action="" id="forgotPasswordForm">
                <div class="form-group">
                    <label for="email">
                        <i class="fas fa-envelope"></i> Your Email Address
                    </label>
                    <input type="email" name="email" id="email" required autocomplete="email" 
                           placeholder="Enter your registered email" class="form-input" aria-describedby="emailHelp">
                    <p id="emailHelp" style="color: rgba(255, 255, 255, 0.6); font-size: 14px; margin-top: 5px;">
                        We'll send a 6-digit OTP to your email.
                    </p>
                </div>
                
                <button type="submit" class="btn send-otp-button">
                    <i class="fas fa-paper-plane send-otp-icon"></i> Send OTP
                </button>
            </form>
        <?php endif; ?>
        
        <div class="back-link">
            <a href="login.php">
                <i class="fas fa-arrow-left"></i> Back to Login
            </a>
        </div>
    </div>
    <script>
        const forgotForm = document.getElementById('forgotPasswordForm');
        if (forgotForm) forgotForm.addEventListener('submit', function () {
            this.classList.add('is-sending');
            this.setAttribute('aria-busy', 'true');
        });
    </script>
</body>
</html>
