<?php
require_once 'includes/db.php';
require_once 'includes/security.php';
rv_start_session();

// Log errors server-side; do not expose stack traces/database details to visitors.
error_reporting(E_ALL);
ini_set('display_errors', 0);
$error = "";
$success = "";
$verificationRequired = false;
$identifierValue = trim((string)($_POST['identifier'] ?? ''));

if (isset($_GET['verified'])) {
    $success = "Email verified. You can now sign in.";
} elseif (isset($_GET['logged_out'])) {
    $success = "You have been signed out safely.";
}

// Redirect if already logged in
if (isset($_SESSION['user_id'])) {
    header("Location: dashboard.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $identifier = filter_var($identifierValue, FILTER_VALIDATE_EMAIL)
        ? strtolower($identifierValue)
        : $identifierValue;
    $password = (string)($_POST['password'] ?? '');
    $agree_terms = isset($_POST['agree_terms']) && $_POST['agree_terms'] == '1';

    // Validate inputs
    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        $error = "⚠️ Your session token expired. Refresh and try again.";
    } elseif ($identifier === '' || $password === '') {
        $error = "⚠️ Please enter both Email/LRN and password.";
    } elseif (strlen($identifier) > 254 || strlen($password) > 4096) {
        $error = "⚠️ Invalid email/LRN or password.";
    } elseif (!$agree_terms) {
        $error = "⚠️ You must agree to the Terms and Conditions to login.";
    } else {
        $ipLimit = rv_rate_limit_consume($conn, 'login_ip', rv_client_ip(), 30, 900);
        $accountLimit = rv_rate_limit_consume($conn, 'login_account', $identifier, 10, 900);
        if (!$ipLimit['allowed'] || !$accountLimit['allowed']) {
            $error = "⚠️ Too many login attempts. Please try again later.";
        } else {
            try {
                // bind_result works even on hosts that do not provide mysqli::get_result().
                $sql = "SELECT id, email, lrn, password_hash, first_name, middle_name, last_name, role, profile_pic, strand, verified FROM users WHERE email = ? OR lrn = ? LIMIT 1";
                $stmt = $conn->prepare($sql);
                if (!$stmt) {
                    throw new RuntimeException('Login lookup preparation failed: ' . $conn->error);
                }
                $stmt->bind_param("ss", $identifier, $identifier);
                if (!$stmt->execute()) {
                    throw new RuntimeException('Login lookup failed: ' . $stmt->error);
                }
                $stmt->store_result();
                $stmt->bind_result(
                    $accountId,
                    $accountEmail,
                    $accountLrn,
                    $accountPasswordHash,
                    $firstName,
                    $middleName,
                    $lastName,
                    $accountRole,
                    $profilePic,
                    $strand,
                    $accountVerified
                );
                $accountFound = $stmt->num_rows === 1 && $stmt->fetch();
                $stmt->close();

                if ($accountFound && password_verify($password, (string)$accountPasswordHash)) {
                    if ((int)$accountVerified !== 1) {
                        $_SESSION['pending_verification_user_id'] = (int)$accountId;
                        $_SESSION['pending_verification_email'] = (string)$accountEmail;
                        $verificationRequired = true;
                        $error = "Your email hasn't been verified yet.";
                    } else {
                        $fullName = trim(
                            (string)$firstName . ' ' .
                            ($middleName !== null && $middleName !== '' ? (string)$middleName . ' ' : '') .
                            (string)$lastName
                        );
                        if ($fullName === '') {
                            $fullName = (string)$accountEmail;
                        }

                        if (password_needs_rehash((string)$accountPasswordHash, PASSWORD_DEFAULT)) {
                            $newHash = password_hash($password, PASSWORD_DEFAULT);
                            if (is_string($newHash)) {
                                $rehash = $conn->prepare('UPDATE users SET password_hash = ? WHERE id = ?');
                                if ($rehash) {
                                    $accountId = (int)$accountId;
                                    $rehash->bind_param('si', $newHash, $accountId);
                                    $rehash->execute();
                                    $rehash->close();
                                }
                            }
                        }

                        session_regenerate_id(true);
                        rv_rate_limit_clear($conn, 'login_account', $identifier);
                        unset($_SESSION['pending_verification_user_id'], $_SESSION['pending_verification_email']);
                        $_SESSION['login_time'] = time();
                        $_SESSION['user_id'] = (int)$accountId;
                        $_SESSION['name'] = $fullName;
                        $_SESSION['email'] = (string)$accountEmail;
                        $_SESSION['role'] = in_array((string)$accountRole, ['student', 'admin'], true)
                            ? (string)$accountRole
                            : 'student';
                        $_SESSION['lrn'] = (string)($accountLrn ?? '');
                        $_SESSION['profile_pic'] = (string)($profilePic ?: 'default.png');
                        $_SESSION['strand'] = (string)($strand ?? '');
                        $_SESSION['terms_agreed_at'] = date('Y-m-d H:i:s');

                        $_SESSION['rv_login_transition'] = true;
                        header("Location: login_transition.php");
                        exit();
                    }
                } else {
                    $error = "⚠️ Invalid email/LRN or password.";
                }
            } catch (Throwable $e) {
                error_log('ResearchVault login failed: ' . $e->getMessage());
                $error = "❌ We couldn't sign you in right now. Please try again later.";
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
<title>ResearchVault – Login</title>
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

.particle:nth-child(3n) {
    background: radial-gradient(circle, var(--electric-yellow) 0%, transparent 70%);
    animation-duration: 30s;
    animation-delay: -10s;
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

.login-container {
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
    padding: clamp(1.5rem, 4vw, 3rem);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    max-width: 480px;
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

.glass-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 
        0 30px 60px rgba(139, 92, 246, 0.4),
        0 0 80px rgba(251, 191, 36, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.3);
    border-color: rgba(139, 92, 246, 0.6);
}

@media (max-width: 768px) {
    .glass-card {
        padding: 2rem 1.5rem;
        margin: 1rem;
        border-radius: 1.5rem;
    }
}

@media (max-width: 480px) {
    .glass-card {
        padding: 1.5rem 1.25rem;
        border-radius: 1.25rem;
    }
}

.logo-section {
    text-align: center;
    margin-bottom: 2.5rem;
}

@media (max-width: 480px) {
    .logo-section {
        padding: 0 0.25rem;
        margin-bottom: 2rem;
    }
}

.logo-images {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
}

@media (max-width: 480px) {
    .logo-images {
        gap: 0.75rem;
    }
}

.logo-images img {
    width: 4rem;
    height: 4rem;
    border-radius: 1rem;
    border: 2px solid rgba(251, 191, 36, 0.3);
    object-fit: cover;
    box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
    transition: all 0.3s ease;
}

@media (max-width: 480px) {
    .logo-images img {
        width: 3.5rem;
        height: 3.5rem;
        border-radius: 0.875rem;
    }
}

.logo-images img:hover {
    transform: scale(1.05);
    border-color: var(--vibrant-yellow);
    box-shadow: 0 6px 20px rgba(251, 191, 36, 0.4);
}

.main-heading {
    font-size: clamp(1.8rem, 5vw, 2.8rem);
    font-weight: 900;
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple), var(--electric-yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-family: 'Orbitron', sans-serif;
    text-shadow: 0 0 30px rgba(139, 92, 246, 0.5);
    line-height: 1;
    margin-bottom: 0.5rem;
    position: relative;
    /* Prevent text from breaking */
    white-space: nowrap;
    /* Better letter spacing for all screens */
    letter-spacing: -0.01em;
    /* Ensure it doesn't overflow */
    overflow: visible;
    width: 100%;
}

/* Special handling for mid-range screens (800px - 1200px) */
@media (min-width: 800px) and (max-width: 1200px) {
    .main-heading {
        font-size: clamp(2.2rem, 3.5vw, 2.6rem);
        letter-spacing: -0.02em;
    }
    
    .glass-card {
        max-width: 500px;
    }
}

@media (max-width: 480px) {
    .main-heading {
        font-size: clamp(1.6rem, 4.5vw, 2.2rem);
        white-space: nowrap;
        letter-spacing: -0.005em;
        padding: 0 0.25rem;
        overflow: visible;
    }
}

@media (max-width: 360px) {
    .main-heading {
        font-size: 1.5rem;
        white-space: nowrap;
        letter-spacing: 0;
    }
}

.main-heading::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, 
        var(--vibrant-yellow), 
        var(--primary-purple), 
        var(--vibrant-yellow));
    border-radius: 2px;
}

@media (max-width: 480px) {
    .main-heading::after {
        width: 60px;
        bottom: -6px;
    }
}

.sub-heading {
    color: rgba(255, 255, 255, 0.8);
    font-size: clamp(0.85rem, 2vw, 1rem);
    font-weight: 500;
    margin-top: 0.75rem;
    line-height: 1.4;
    padding: 0 0.5rem;
}

@media (max-width: 480px) {
    .sub-heading {
        font-size: 0.8rem;
        padding: 0 0.25rem;
        line-height: 1.3;
        margin-top: 0.5rem;
    }
}

.form-group {
    margin-bottom: 1.75rem;
    position: relative;
}

.form-input {
    width: 100%;
    padding: 1.25rem 1.5rem 1.25rem 3.5rem;
    border-radius: 1rem;
    border: 1px solid rgba(139, 92, 246, 0.3);
    outline: none;
    font-size: 1rem;
    background: rgba(255, 255, 255, 0.08);
    color: white;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    backdrop-filter: blur(10px);
    box-sizing: border-box;
    font-weight: 500;
}

.form-input:focus {
    border-color: var(--vibrant-yellow);
    box-shadow: 
        0 0 0 3px rgba(251, 191, 36, 0.1),
        0 10px 30px rgba(139, 92, 246, 0.3);
    background: rgba(255, 255, 255, 0.12);
    transform: translateY(-2px);
}

.form-input::placeholder {
    color: rgba(255, 255, 255, 0.6);
    font-weight: 400;
}

@media (max-width: 768px) {
    .form-input {
        padding: 1rem 1.25rem 1rem 3rem;
        font-size: 16px;
        border-radius: 0.875rem;
    }
}

@media (max-width: 480px) {
    .form-input {
        padding: 0.875rem 1rem 0.875rem 2.75rem;
        font-size: 15px;
    }
}

.input-icon {
    position: absolute;
    left: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--vibrant-yellow);
    z-index: 2;
    font-size: 1.1rem;
}

@media (max-width: 768px) {
    .input-icon {
        left: 1rem;
        font-size: 1rem;
    }
}

@media (max-width: 480px) {
    .input-icon {
        left: 0.875rem;
        font-size: 0.95rem;
    }
}

.login-button {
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
    min-height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    position: relative;
    overflow: hidden;
    font-family: 'Inter', sans-serif;
}

.login-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
        transparent, 
        rgba(255, 255, 255, 0.2), 
        transparent);
    transition: left 0.6s ease;
}

.login-button:hover::before {
    left: 100%;
}

.login-button:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 
        0 15px 35px rgba(139, 92, 246, 0.6),
        0 8px 25px rgba(251, 191, 36, 0.4);
    background: linear-gradient(135deg, var(--vibrant-yellow), var(--primary-purple));
}

.login-button:active {
    transform: translateY(0) scale(1);
}

.login-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

@media (max-width: 768px) {
    .login-button {
        padding: 1.125rem 1.5rem;
        min-height: 56px;
        font-size: 1.05rem;
        border-radius: 0.875rem;
    }
}

@media (max-width: 480px) {
    .login-button {
        padding: 1rem 1.25rem;
        min-height: 52px;
        font-size: 1rem;
        border-radius: 0.75rem;
    }
}

.signup-link {
    text-align: center;
    margin-top: 2.5rem;
    color: rgba(255, 255, 255, 0.7);
    font-weight: 500;
    font-size: 1rem;
}

@media (max-width: 480px) {
    .signup-link {
        margin-top: 2rem;
        font-size: 0.9rem;
    }
}

.signup-link a {
    color: var(--vibrant-yellow);
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    border-bottom: 1px solid transparent;
    padding-bottom: 1px;
}

.signup-link a:hover {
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
    backdrop-filter: blur(10px);
    border-left: 4px solid #B91C1C;
    box-shadow: 0 4px 15px rgba(185, 28, 28, 0.2);
    font-weight: 500;
}

@media (max-width: 480px) {
    .error-msg {
        padding: 1rem;
        font-size: 0.9rem;
        margin-bottom: 1.5rem;
    }
}

.success-msg {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(139, 92, 246, 0.1));
    border: 1px solid rgba(16, 185, 129, 0.4);
    color: #A7F3D0;
    padding: 1.25rem;
    border-radius: 1rem;
    margin-bottom: 2rem;
    text-align: center;
    backdrop-filter: blur(10px);
    border-left: 4px solid #10B981;
    box-shadow: 0 4px 15px rgba(16, 185, 129, 0.2);
    font-weight: 500;
}

@media (max-width: 480px) {
    .success-msg {
        padding: 1rem;
        font-size: 0.9rem;
        margin-bottom: 1.5rem;
    }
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

@supports(padding: max(0px)) {
    .login-container {
        padding-left: max(1rem, env(safe-area-inset-left));
        padding-right: max(1rem, env(safe-area-inset-right));
        padding-top: max(1rem, env(safe-area-inset-top));
        padding-bottom: max(1rem, env(safe-area-inset-bottom));
    }
}

.form-input:focus-visible {
    outline: 2px solid var(--vibrant-yellow);
    outline-offset: 2px;
}

.login-button:focus-visible {
    outline: 2px solid white;
    outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
    .glass-card,
    .form-input,
    .login-button,
    .logo-images img {
        transition: none;
    }
    
    .floating-particles {
        display: none;
    }
    
    .loading-spinner {
        animation: none;
    }
}

@media (prefers-contrast: high) {
    .glass-card {
        border: 2px solid white;
        background: rgba(0, 0, 0, 0.9);
    }
    
    .form-input {
        border: 2px solid white;
        background: black;
    }
}

@media (max-height: 600px) and (orientation: landscape) {
    .login-container {
        padding: 0.5rem;
    }
    
    .glass-card {
        padding: 1.5rem;
        margin: 0.5rem;
    }
    
    .logo-section {
        margin-bottom: 1.5rem;
    }
    
    .logo-images img {
        width: 3rem;
        height: 3rem;
    }
    
    .main-heading {
        font-size: 1.75rem;
        white-space: nowrap;
    }
    
    .form-group {
        margin-bottom: 1rem;
    }
    
    .signup-link {
        margin-top: 1.5rem;
    }
}

/* Special fix for the specific problem dimension 1144x1024 */
@media (min-width: 1000px) and (max-width: 1300px) and (min-height: 900px) and (max-height: 1100px) {
    .main-heading {
        font-size: 2.4rem !important;
        white-space: nowrap !important;
        letter-spacing: -0.02em !important;
    }
    
    .glass-card {
        max-width: 460px;
    }
}


/* Add terms checkbox styling */
.terms-checkbox {
    margin: 1.5rem 0;
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
}

.terms-checkbox input[type="checkbox"] {
    margin-top: 0.25rem;
    width: 1.25rem;
    height: 1.25rem;
    accent-color: var(--vibrant-yellow);
    cursor: pointer;
}

.terms-checkbox label {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.95rem;
    line-height: 1.4;
    cursor: pointer;
    flex: 1;
}

.terms-checkbox a {
    color: var(--vibrant-yellow);
    text-decoration: none;
    border-bottom: 1px solid transparent;
    transition: all 0.3s ease;
}

.terms-checkbox a:hover {
    color: var(--electric-yellow);
    border-bottom-color: var(--electric-yellow);
}

.terms-required {
    color: #EF4444;
    font-weight: 600;
}

@media (max-width: 768px) {
    .terms-checkbox {
        margin: 1.25rem 0;
    }
    
    .terms-checkbox label {
        font-size: 0.9rem;
    }
}

@media (max-width: 480px) {
    .terms-checkbox {
        margin: 1rem 0;
    }
    
    .terms-checkbox label {
        font-size: 0.85rem;
    }
}
</style>
<link rel="stylesheet" href="assets/css/auth-transitions.css?v=1">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script><script src="assets/js/login-auth-motion.js?v=1" defer></script></head>
<body>

<div class="floating-particles" id="particles-container"></div>

<div class="login-container">
  <div class="glass-card">
    <div class="logo-section">
      <div class="logo-images">
        <img src="logo.png" alt="ResearchVault Logo" onerror="this.style.display='none'">
        <img src="logo 3.jpg" alt="School Logo" onerror="this.style.display='none'">
           <img src="about photo/L.jpg" alt="School Logo" onerror="this.style.display='none'">
      </div>
      <h1 class="main-heading">ResearchVault</h1>
      <p class="sub-heading">Luis Y. Ferrer Jr. Senior High School</p>
    </div>

    <?php if (!empty($success)): ?>
      <div class="success-msg"><?php echo htmlspecialchars($success); ?></div>
    <?php endif; ?>

    <?php if (!empty($error)): ?>
      <div class="error-msg"><?php echo htmlspecialchars($error); ?></div>
      <?php if ($verificationRequired): ?><a class="verification-link" href="verify-email.php">Continue email verification</a><?php endif; ?>
    <?php endif; ?>

    <form action="login.php" method="POST" id="loginForm">
      <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8'); ?>">
      <div class="form-group">
        <i class="input-icon fas fa-user"></i>
        <input type="text" name="identifier" placeholder="Enter Email or LRN" class="form-input" 
               value="<?php echo htmlspecialchars($identifierValue, ENT_QUOTES, 'UTF-8'); ?>" required 
               autocomplete="username">
      </div>
      
      <div class="form-group">
        <i class="input-icon fas fa-lock"></i>
        <input type="password" name="password" placeholder="Password" class="form-input" required 
               autocomplete="current-password">
      </div>

      <!-- Terms and Conditions Checkbox -->
      <div class="terms-checkbox">
        <input type="checkbox" name="agree_terms" id="agree_terms" value="1" required
               <?php echo isset($_POST['agree_terms']) ? 'checked' : ''; ?>>
        <label for="agree_terms">
          I agree to the <a href="terms.php" target="_blank" class="font-semibold">Terms and Conditions</a> 
          <span class="terms-required">*</span><br>
          <small class="text-gray-400">By logging in, you acknowledge that you have read and agree to our terms of service, privacy policy, and academic integrity guidelines.</small>
        </label>
      </div>

      <button type="submit" class="login-button" id="loginBtn">
        <span id="buttonText">🚀 Login to Dashboard</span>
        <span id="buttonSpinner" class="loading-spinner" style="display: none;"></span>
      </button>
    </form>

    <div class="signup-link">
      Don't have an account? <a href="signup.php">Create one here</a>
    </div>

   <div class="signup-link">
  <a href="forgot_password.php">Forgot your password?</a>
</div>
  </div>
</div>

<div class="rv-auth-overlay" id="loginAuthOverlay" aria-hidden="true" role="status" aria-live="polite">
  <div class="rv-auth-orbit" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="rv-auth-vault-mark" aria-hidden="true">RV</div>
  <p class="rv-auth-kicker">ResearchVault Security</p>
  <h2>Opening the vault</h2>
  <p class="rv-auth-message">Verifying your account and preparing your workspace.</p>
  <div class="rv-auth-progress"><span></span></div>
</div>

<script>
function createParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 12;
    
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

document.getElementById('loginForm').addEventListener('submit', function(e) {
    const loginBtn = document.getElementById('loginBtn');
    const buttonText = document.getElementById('buttonText');
    const buttonSpinner = document.getElementById('buttonSpinner');
    
    // Check if terms are agreed
    const termsCheckbox = document.getElementById('agree_terms');
    if (!termsCheckbox.checked) {
        alert('You must agree to the Terms and Conditions to proceed.');
        e.preventDefault();
        termsCheckbox.focus();
        return;
    }
    
    loginBtn.disabled = true;
    buttonText.textContent = 'Logging in...';
    buttonSpinner.style.display = 'inline-block';
});

window.addEventListener('pageshow', function(e) {
    const loginBtn = document.getElementById('loginBtn');
    const buttonText = document.getElementById('buttonText');
    const buttonSpinner = document.getElementById('buttonSpinner');
    
    if (e.persisted || (window.performance && window.performance.navigation.type === 2)) {
        loginBtn.disabled = false;
        buttonText.textContent = '🚀 Login to Dashboard';
        buttonSpinner.style.display = 'none';
    }
});

document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// Open terms in new tab with proper size

document.querySelector('a[href="terms.php"]')?.addEventListener('click', function(e) {
    e.preventDefault();
    const url = this.href;
    const width = 1000;
    const height = 700;
    const left = (screen.width - width) / 2;
    const top = (screen.height - height) / 2;
    
    // Open terms window and store reference
    const termsWindow = window.open(url, 'TermsAndConditions', 
        `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`);
    
    // Optional: Focus on the checkbox when terms window closes
    window.addEventListener('message', function(event) {
        if (event.data === 'termsAgreed') {
            // Auto-check the terms checkbox when user agrees
            const termsCheckbox = document.getElementById('agree_terms');
            if (termsCheckbox) {
                termsCheckbox.checked = true;
            }
        }
    });
});
</script>

</body>
</html>
