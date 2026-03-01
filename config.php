<?php
// config.php - Configuration file
// Database configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'ezyro_40921902'); // Your database username
define('DB_PASS', 'your_password');  // Your database password
define('DB_NAME', 'ezyro_40921902_rvdb'); // Your database name

// Email configuration for shared hosting (ezyro)
// ezyro uses PHPMail, so mail() should work, but let's configure it properly
define('SITE_NAME', 'ResearchVault');
define('ADMIN_EMAIL', 'noreply@researchvault.42web.io'); // Your domain email

// OTP Settings
define('OTP_EXPIRY_MINUTES', 10);
define('MAX_OTP_ATTEMPTS', 5);
define('MAX_OTP_REQUESTS_PER_DAY', 5);

// Security
define('CSRF_TOKEN_EXPIRY', 3600); // 1 hour
?>