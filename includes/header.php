<?php
// ====== EMBEDDED FEEDBACK FUNCTIONS (for header.php) ======
// These are needed because header.php is included before functions.php on some pages
if (!function_exists('has_user_reviewed')) {
    function has_user_reviewed($user_id) {
        global $conn;
        $stmt = $conn->prepare("SELECT id FROM website_reviews WHERE user_id = ?");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        return $result->num_rows > 0;
    }
}

// Set default page title if not defined
if (!isset($pageTitle)) {
    $pageTitle = 'ResearchVault';
}

// Set current page for sidebar highlighting
if (!isset($currentPageFile)) {
    $currentPageFile = basename($_SERVER['PHP_SELF']);
}

// Automatic feedback prompting is centralized in logout_feedback.php.
$show_feedback_modal = false;
// Prevent any accidental output
ob_start();
?>
<!doctype html>
<html lang="en">
<head>
<script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light dark">
<title>ResearchVault — <?php echo $pageTitle ?? 'Dashboard'; ?></title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap">
<link rel="stylesheet" href="assets/css/header.css?v=7">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
<script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">
    🌓
</button>

<div class="app-container">