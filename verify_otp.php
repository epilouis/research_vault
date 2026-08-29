<?php
require_once 'includes/db.php';
require_once 'includes/security.php';
rv_start_session();

$email = $_SESSION['reset_email'] ?? null;
$error = "";
$isLocalRecovery = rv_is_local_development_host();

if (!$email) {
    header("Location: forgot_password.php");
    exit;
}

// --- Rate limiting for OTP guesses (per session, scoped to this reset flow) ---
if (!isset($_SESSION['otp_attempts']) || ($_SESSION['otp_attempts_email'] ?? '') !== $email) {
    $_SESSION['otp_attempts'] = 0;
    $_SESSION['otp_attempts_email'] = $email;
    $_SESSION['otp_attempts_first_time'] = time();
}

$max_attempts = 5;
$lockout_seconds = 900; // 15 minutes

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $ipLimit = $isLocalRecovery ? ['allowed' => true] : rv_rate_limit_consume($conn, 'otp_verify_ip', rv_client_ip(), 20, 900);
    $emailLimit = $isLocalRecovery ? ['allowed' => true] : rv_rate_limit_consume($conn, 'otp_verify_email', $email, 5, 900);
    if (!$ipLimit['allowed'] || !$emailLimit['allowed']) {
        $error = "Too many attempts. Please request a new OTP and try again later.";
    } else {

    // Reset the counter once the lockout window has passed
    if (time() - $_SESSION['otp_attempts_first_time'] > $lockout_seconds) {
        $_SESSION['otp_attempts'] = 0;
        $_SESSION['otp_attempts_first_time'] = time();
    }

    if (!$isLocalRecovery && $_SESSION['otp_attempts'] >= $max_attempts) {
        $error = "Too many attempts. Please request a new OTP and try again in 15 minutes.";
    } else {
        $otp = trim($_POST['otp'] ?? '');

        $verified = false;

        if ($isLocalRecovery) {
            $localHash = (string)($_SESSION['local_reset_otp_hash'] ?? '');
            $localExpires = (int)($_SESSION['local_reset_otp_expires'] ?? 0);
            $verified = $localHash !== '' && $localExpires >= time() && password_verify($otp, $localHash);
        } else {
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
                $verified = true;

                // Mark OTP as used
                $invalidate = $conn->prepare("
                    UPDATE password_reset_otps
                    SET used_at = NOW()
                    WHERE id = ?
                ");
                $invalidate->bind_param("i", $row['id']);
                $invalidate->execute();
                $invalidate->close();
            }
        }
        $stmt->close();
        }

        if ($verified) {
            // Clear attempt counters
            unset($_SESSION['otp_attempts'], $_SESSION['otp_attempts_email'], $_SESSION['otp_attempts_first_time']);
            unset($_SESSION['local_reset_otp_hash'], $_SESSION['local_reset_otp_expires']);
            if (!$isLocalRecovery) rv_rate_limit_clear($conn, 'otp_verify_email', $email);

            // Regenerate session ID to prevent session fixation
            session_regenerate_id(true);

            // Set session variables for reset_password.php
            $_SESSION['otp_verified'] = true;
            $_SESSION['reset_email_verified'] = $email; // Store email in session

            // Redirect to reset password page
            header("Location: reset_password.php");
            exit;
        } else {
            if (!$isLocalRecovery) $_SESSION['otp_attempts']++;
            $remaining = $max_attempts - $_SESSION['otp_attempts'];
            if ($remaining > 0) {
                $error = "Invalid or expired OTP. $remaining attempt(s) remaining.";
            } else {
                $error = "Too many attempts. Please request a new OTP and try again in 15 minutes.";
            }
        }
    }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <title>Verify OTP</title>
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

        .otp-entry-shell { position: relative; }
        .otp-entry-shell::after { content: ""; display: block; height: 3px; width: 0; margin-top: 8px; border-radius: 999px; background: linear-gradient(90deg, #8B5CF6, #FBBF24); transition: width .22s ease; }
        .otp-entry-shell[data-digits="1"]::after { width: 16.66%; }
        .otp-entry-shell[data-digits="2"]::after { width: 33.33%; }
        .otp-entry-shell[data-digits="3"]::after { width: 50%; }
        .otp-entry-shell[data-digits="4"]::after { width: 66.66%; }
        .otp-entry-shell[data-digits="5"]::after { width: 83.33%; }
        .otp-entry-shell[data-digits="6"]::after { width: 100%; }
        #otp.otp-changing { animation: otpType .22s ease-out; }
        #otp.otp-complete { border-color: #34D399; box-shadow: 0 0 0 4px rgba(52,211,153,.16), 0 0 24px rgba(251,191,36,.18); }
        @keyframes otpType { 50% { transform: scale(1.015); } }
        @media (prefers-reduced-motion: reduce) { #otp.otp-changing { animation: none; } }
    </style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head>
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
                <div class="otp-entry-shell" id="otpEntryShell" data-digits="0">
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
        const otpInput = document.getElementById('otp');
        const otpShell = document.getElementById('otpEntryShell');
        otpInput.addEventListener('input', function(e) {
            this.value = this.value.replace(/\D/g, '').slice(0, 6);
            const digits = this.value.length;
            otpShell.dataset.digits = String(digits);
            this.classList.remove('otp-changing');
            void this.offsetWidth;
            this.classList.add('otp-changing');
            this.classList.toggle('otp-complete', digits === 6);
            if (this.value.length === 6) {
                this.form.submit();
            }
        });
    </script>
</body>
</html>
