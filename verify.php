<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';

$error = "";
$success = "";

// Check if user came from signup
if (!isset($_SESSION['verify_email'])) {
    header("Location: signup.php");
    exit();
}

$email = $_SESSION['verify_email'];
$name = $_SESSION['verify_name'] ?? 'Student';

// Handle verification code submission
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $code = trim($_POST['verification_code'] ?? '');
    
    if (empty($code)) {
        $error = "⚠️ Please enter the verification code.";
    } elseif (!preg_match('/^\d{6}$/', $code)) {
        $error = "⚠️ Verification code must be 6 digits.";
    } else {
        // Check verification code in database
        $sql = "SELECT id, verification_code, code_expiration, verified FROM users WHERE email = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows === 1) {
            $user = $result->fetch_assoc();
            
            // Check if already verified
            if ($user['verified'] == 1) {
                $success = "✅ Your account is already verified! Redirecting to login...";
                // Clear session and redirect
                unset($_SESSION['verify_email']);
                unset($_SESSION['verify_name']);
                header("refresh:2;url=login.php");
            }
            // Check if code matches
            elseif ($user['verification_code'] !== $code) {
                $error = "❌ Invalid verification code. Please check and try again.";
            }
            // Check if code expired
            elseif (strtotime($user['code_expiration']) < time()) {
                $error = "⏰ Verification code has expired. Please request a new code.";
            }
            // Code is valid
            else {
                // Update user as verified
                $update_sql = "UPDATE users SET verified = 1, verification_code = NULL, code_expiration = NULL WHERE email = ?";
                $update_stmt = $conn->prepare($update_sql);
                $update_stmt->bind_param("s", $email);
                
                if ($update_stmt->execute()) {
                    $success = "🎉 Account verified successfully! Redirecting to login...";
                    // Clear session
                    unset($_SESSION['verify_email']);
                    unset($_SESSION['verify_name']);
                    // Redirect after 3 seconds
                    header("refresh:3;url=login.php?verified=1");
                } else {
                    $error = "❌ Database error. Please try again.";
                }
                $update_stmt->close();
            }
        } else {
            $error = "❌ Account not found. Please sign up again.";
        }
        $stmt->close();
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ResearchVault – Verify Email</title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&amp;family=Inter:wght@300;400;500;600;700&amp;display=swap">
<style>
:root {
    --primary-purple: #8B5CF6;
    --deep-purple: #6D28D9;
    --vibrant-yellow: #FBBF24;
    --gold-yellow: #F59E0B;
    --electric-yellow: #FFD700;
    --dark-bg: #0F0F1F;
}

* {
    box-sizing: border-box;
}

body, html {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: 'Inter', sans-serif;
    background: linear-gradient(135deg, var(--dark-bg) 0%, #1a1a2e 50%, #16213e 100%);
    background-attachment: fixed;
    overflow-x: hidden;
    position: relative;
}

body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
        radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(251, 191, 36, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(107, 33, 168, 0.1) 0%, transparent 50%);
    z-index: -2;
}

.floating-particles {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
}

.particle {
    position: absolute;
    background: radial-gradient(circle, var(--vibrant-yellow) 0%, transparent 70%);
    border-radius: 50%;
    opacity: 0.3;
    animation: float-particle 20s infinite linear;
}

.particle:nth-child(2n) {
    background: radial-gradient(circle, var(--primary-purple) 0%, transparent 70%);
    animation-duration: 25s;
    animation-delay: -5s;
}

@keyframes float-particle {
    0% {
        transform: translateY(100vh) translateX(0) rotate(0deg);
        opacity: 0;
    }
    10% {
        opacity: 0.3;
    }
    90% {
        opacity: 0.3;
    }
    100% {
        transform: translateY(-100px) translateX(100px) rotate(360deg);
        opacity: 0;
    }
}

.verify-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 1rem;
    position: relative;
    z-index: 1;
}

.glass-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(25px);
    border-radius: 2rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    padding: clamp(2rem, 4vw, 3rem);
    max-width: 500px;
    width: 100%;
    box-shadow: 
        0 20px 40px rgba(139, 92, 246, 0.2),
        0 0 60px rgba(251, 191, 36, 0.1);
    position: relative;
    overflow: hidden;
}

.glass-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, 
        transparent, 
        var(--vibrant-yellow), 
        var(--primary-purple), 
        var(--vibrant-yellow), 
        transparent);
}

.email-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 2rem;
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
    animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
    0%, 100% {
        transform: scale(1);
        box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
    }
    50% {
        transform: scale(1.05);
        box-shadow: 0 15px 40px rgba(139, 92, 246, 0.6);
    }
}

.email-icon i {
    font-size: 40px;
    color: white;
}

.main-heading {
    font-size: clamp(1.75rem, 4vw, 2.25rem);
    font-weight: 900;
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple), var(--electric-yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-family: 'Orbitron', sans-serif;
    text-align: center;
    margin-bottom: 1rem;
}

.sub-text {
    color: rgba(255, 255, 255, 0.8);
    text-align: center;
    margin-bottom: 2rem;
    font-size: 1rem;
    line-height: 1.6;
}

.highlight-email {
    color: var(--vibrant-yellow);
    font-weight: 600;
    word-break: break-word;
}

.info-box {
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(251, 191, 36, 0.1));
    border: 1px solid rgba(139, 92, 246, 0.4);
    border-radius: 1rem;
    padding: 1.25rem;
    margin-bottom: 2rem;
    border-left: 4px solid var(--vibrant-yellow);
}

.info-box p {
    margin: 0;
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.9rem;
    line-height: 1.6;
}

.form-group {
    margin-bottom: 1.5rem;
}

.code-input-container {
    display: flex;
    gap: 0.75rem;
    justify-content: center;
    margin: 2rem 0;
}

.code-digit {
    width: 60px;
    height: 70px;
    font-size: 2rem;
    font-weight: 700;
    text-align: center;
    border-radius: 1rem;
    border: 2px solid rgba(139, 92, 246, 0.3);
    background: rgba(255, 255, 255, 0.08);
    color: white;
    transition: all 0.3s ease;
    font-family: 'Courier New', monospace;
}

.code-digit:focus {
    border-color: var(--vibrant-yellow);
    box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.1);
    background: rgba(255, 255, 255, 0.12);
    outline: none;
    transform: translateY(-2px);
}

@media (max-width: 480px) {
    .code-digit {
        width: 45px;
        height: 55px;
        font-size: 1.5rem;
        gap: 0.5rem;
    }
    
    .code-input-container {
        gap: 0.4rem;
    }
}

.verify-button {
    width: 100%;
    padding: 1.25rem 2rem;
    font-weight: 700;
    font-size: 1.1rem;
    border-radius: 1rem;
    border: none;
    cursor: pointer;
    background: linear-gradient(135deg, var(--primary-purple), var(--vibrant-yellow));
    color: white;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    box-shadow: 
        0 8px 25px rgba(139, 92, 246, 0.4),
        0 4px 15px rgba(251, 191, 36, 0.3);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    margin-top: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
}

.verify-button:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 
        0 15px 35px rgba(139, 92, 246, 0.6),
        0 8px 25px rgba(251, 191, 36, 0.4);
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
}

.verify-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

.resend-section {
    text-align: center;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.resend-text {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
    margin-bottom: 0.75rem;
}

.resend-link {
    color: var(--vibrant-yellow);
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    border-bottom: 1px solid transparent;
    padding: 0.5rem 1rem;
    display: inline-block;
}

.resend-link:hover {
    color: var(--electric-yellow);
    border-bottom-color: var(--electric-yellow);
}

.error-msg {
    background: linear-gradient(135deg, rgba(185, 28, 28, 0.15), rgba(139, 92, 246, 0.1));
    border: 1px solid rgba(185, 28, 28, 0.4);
    color: #FECACA;
    padding: 1.25rem;
    border-radius: 1rem;
    margin-bottom: 2rem;
    text-align: center;
    border-left: 4px solid #B91C1C;
    font-weight: 500;
}

.success-msg {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(139, 92, 246, 0.1));
    border: 1px solid rgba(16, 185, 129, 0.4);
    color: #A7F3D0;
    padding: 1.25rem;
    border-radius: 1rem;
    margin-bottom: 2rem;
    text-align: center;
    border-left: 4px solid #10B981;
    font-weight: 500;
}

.loading-spinner {
    display: inline-block;
    width: 1.25rem;
    height: 1.25rem;
    border: 2px solid transparent;
    border-top: 2px solid currentColor;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.back-link {
    text-align: center;
    margin-top: 1.5rem;
    color: rgba(255, 255, 255, 0.6);
    font-size: 0.9rem;
}

.back-link a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: all 0.3s ease;
}

.back-link a:hover {
    color: white;
}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>

<div class="floating-particles" id="particles-container"></div>

<div class="verify-container">
  <div class="glass-card">
    <div class="email-icon">
      <i class="fas fa-envelope-open-text"></i>
    </div>

    <h1 class="main-heading">Verify Your Email</h1>
    
    <p class="sub-text">
      Hi <strong><?php echo htmlspecialchars($name); ?></strong>! 👋<br>
      We've sent a 6-digit verification code to<br>
      <span class="highlight-email"><?php echo htmlspecialchars($email); ?></span>
    </p>

    <div class="info-box">
      <p><strong>📬 Check your inbox</strong><br>
      Enter the verification code to activate your account. The code expires in 10 minutes.</p>
    </div>

    <?php if (!empty($error)): ?>
      <div class="error-msg"><?php echo htmlspecialchars($error); ?></div>
    <?php endif; ?>

    <?php if (!empty($success)): ?>
      <div class="success-msg"><?php echo htmlspecialchars($success); ?></div>
    <?php endif; ?>

    <form action="verify.php" method="POST" id="verifyForm">
      <div class="code-input-container">
        <input type="text" class="code-digit" maxlength="1" id="digit1" pattern="\d" required>
        <input type="text" class="code-digit" maxlength="1" id="digit2" pattern="\d" required>
        <input type="text" class="code-digit" maxlength="1" id="digit3" pattern="\d" required>
        <input type="text" class="code-digit" maxlength="1" id="digit4" pattern="\d" required>
        <input type="text" class="code-digit" maxlength="1" id="digit5" pattern="\d" required>
        <input type="text" class="code-digit" maxlength="1" id="digit6" pattern="\d" required>
      </div>

      <input type="hidden" name="verification_code" id="fullCode">

      <button type="submit" class="verify-button" id="verifyBtn">
        <span id="buttonText">✅ Verify Account</span>
        <span id="buttonSpinner" class="loading-spinner" style="display: none;"></span>
      </button>
    </form>

    <div class="resend-section">
      <p class="resend-text">Didn't receive the code?</p>
      <a href="resend_verification.php" class="resend-link">
        <i class="fas fa-redo"></i> Resend Verification Code
      </a>
    </div>

    <div class="back-link">
      <a href="signup.php"><i class="fas fa-arrow-left"></i> Back to Sign Up</a>
    </div>
  </div>
</div>

<script>
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 10;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 80 + 40;
        const left = Math.random() * 100;
        const animationDelay = Math.random() * 20;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${animationDelay}s`;
        
        container.appendChild(particle);
    }
}

document.addEventListener('DOMContentLoaded', createParticles);

// Handle code input
const inputs = document.querySelectorAll('.code-digit');

inputs.forEach((input, index) => {
    // Handle input
    input.addEventListener('input', function(e) {
        // Only allow digits
        this.value = this.value.replace(/\D/g, '');
        
        if (this.value.length === 1) {
            // Move to next input
            if (index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        }
        
        // Update hidden field
        updateFullCode();
    });

    // Handle backspace
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Backspace' && this.value === '') {
            if (index > 0) {
                inputs[index - 1].focus();
            }
        }
    });

    // Handle paste
    input.addEventListener('paste', function(e) {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').replace(/\D/g, '');
        
        for (let i = 0; i < pastedData.length && index + i < inputs.length; i++) {
            inputs[index + i].value = pastedData[i];
        }
        
        // Focus on next empty input or last input
        const nextIndex = Math.min(index + pastedData.length, inputs.length - 1);
        inputs[nextIndex].focus();
        
        updateFullCode();
    });
});

// Update hidden field with full code
function updateFullCode() {
    let code = '';
    inputs.forEach(input => {
        code += input.value;
    });
    document.getElementById('fullCode').value = code;
}

// Form submission
document.getElementById('verifyForm').addEventListener('submit', function(e) {
    const code = document.getElementById('fullCode').value;
    
    if (code.length !== 6) {
        e.preventDefault();
        alert('Please enter all 6 digits of the verification code!');
        inputs[0].focus();
        return;
    }
    
    if (!/^\d{6}$/.test(code)) {
        e.preventDefault();
        alert('Verification code must be 6 digits!');
        inputs[0].focus();
        return;
    }
    
    const verifyBtn = document.getElementById('verifyBtn');
    const buttonText = document.getElementById('buttonText');
    const buttonSpinner = document.getElementById('buttonSpinner');
    
    verifyBtn.disabled = true;
    buttonText.textContent = 'Verifying...';
    buttonSpinner.style.display = 'inline-block';
});

// Auto-focus first input
inputs[0].focus();
</script>

</body>
</html>