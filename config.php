<?php
require_once __DIR__ . '/includes/config_loader.php';

define('SITE_NAME', 'ResearchVault');
define('ADMIN_EMAIL', rv_cfg('smtp', 'from_email', 'RV_SMTP_FROM', 'noreply@example.com'));
define('OTP_EXPIRY_MINUTES', 10);
define('MAX_OTP_ATTEMPTS', 5);
define('MAX_OTP_REQUESTS_PER_DAY', 5);
define('CSRF_TOKEN_EXPIRY', 3600);
?>
