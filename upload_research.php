<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';
require_once 'includes/research_dedup.php';
require_once 'includes/ai.php';

if ($role !== 'admin') {
    header('Location: dashboard.php');
    exit();
}

$pageTitle = 'Upload Research';

// Get current user info from session
$user_id = (int)$_SESSION['user_id'];
$userStmt = $conn->prepare("SELECT role, email, first_name, middle_name, last_name, profile_pic FROM users WHERE id = ? LIMIT 1");
$userStmt->bind_param('i', $user_id);
$userStmt->execute();
$user = $userStmt->get_result()->fetch_assoc();
$userStmt->close();

// Check if user exists
if ($user) {
    $profilePic = !empty($user['profile_pic']) && file_exists('uploads/' . $user['profile_pic']) 
        ? 'uploads/' . $user['profile_pic'] 
        : 'uploads/default.png';
    
    // Build full name from first_name, middle_name, and last_name
    $name = trim($user['first_name'] . ' ' . 
                (!empty($user['middle_name']) ? $user['middle_name'] . ' ' : '') . 
                $user['last_name']);
    
    // If name is empty, use email
    if (empty(trim($name))) {
        $name = $user['email'];
    }
    
    $role = isset($user['role']) ? $user['role'] : 'student';
} else {
    // Handle case where user doesn't exist
    $profilePic = 'uploads/default.png';
    $name = 'Unknown User';
    $role = 'student';
}

// Handle research upload
$errors = [];
$success = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['title']) && isset($_FILES['pdf'])) {
    $errors = [];

    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        $errors[] = 'Your upload session expired. Please refresh the page and try again.';
    }
    $title = trim($_POST['title'] ?? '');
    $authors = trim($_POST['authors'] ?? '');
    $strand = trim($_POST['strand'] ?? '');
    $year = intval($_POST['year'] ?? date('Y'));
    $abstract = trim($_POST['abstract'] ?? '');
    
    // Validation
    if (empty($title) || strlen($title) < 3) {
        $errors[] = 'Research title must be at least 3 characters';
    }
    if (empty($authors)) {
        $errors[] = 'Authors are required';
    }
    if (empty($strand)) {
        $errors[] = 'Strand is required';
    }
    if ($year < 2000 || $year > date('Y')) {
        $errors[] = 'Invalid year. Must be between 2000 and current year';
    }
    if (empty($abstract) || strlen($abstract) < 20) {
        $errors[] = 'Abstract must be at least 20 characters';
    }
    
    // Handle file upload
    $pdf_path = null;
    $file_hash = null;
    if ($_FILES['pdf']['error'] === UPLOAD_ERR_OK) {
        $pdf = $_FILES['pdf'];
        
        // Check file type by extension AND mime type
        $allowed_extensions = ['pdf'];
        $allowed_mime_types = ['application/pdf'];
        
        $file_extension = strtolower(pathinfo($pdf['name'], PATHINFO_EXTENSION));
        
        // Check if we can get mime type
        if (function_exists('mime_content_type')) {
            $file_mime_type = mime_content_type($pdf['tmp_name']);
            if (!in_array($file_mime_type, $allowed_mime_types)) {
                $errors[] = 'Invalid file type. Only PDF files are allowed';
            }
        }
        
        if (!in_array($file_extension, $allowed_extensions)) {
            $errors[] = 'Only PDF files are allowed (.pdf extension)';
        }
        
        // Check file size (10MB max)
        $max_size = 10 * 1024 * 1024; // 10MB
        if ($pdf['size'] > $max_size) {
            $errors[] = 'File size must be less than 10MB';
        }

        if (empty($errors)) {
            if (!rv_ensure_research_hash_schema($conn)) {
                $errors[] = 'Duplicate protection is not initialized. Run anti_duplicate_researches.sql in phpMyAdmin.';
            } else {
                // Hash the actual PDF bytes. The filename does not matter.
                $file_hash = rv_pdf_sha256($pdf['tmp_name']);
                if ($file_hash === null) {
                    $errors[] = 'Could not fingerprint the PDF. Please try uploading the file again.';
                } else {
                    // First deployment may have older rows without hashes. Backfill them
                    // so duplicates of already-existing PDFs are caught too.
                    rv_backfill_missing_research_hashes($conn);
                    $duplicate = rv_find_duplicate_research($conn, $file_hash);
                    if ($duplicate) {
                        $errors[] = rv_duplicate_research_message($duplicate);
                    }
                }
            }
        }
        
        if (empty($errors)) {
            // Create uploads directory if it doesn't exist
            $uploads_dir = 'uploads/researches/';
            if (!is_dir($uploads_dir)) {
                mkdir($uploads_dir, 0755, true);
            }
            
            // Generate unique filename
            $filename = 'research_' . $user_id . '_' . time() . '_' . uniqid() . '.pdf';
            $upload_path = $uploads_dir . $filename;
            
            if (move_uploaded_file($pdf['tmp_name'], $upload_path)) {
                $pdf_path = $upload_path;
            } else {
                $errors[] = 'Failed to upload file. Check directory permissions.';
            }
        }
    } else {
        $error_code = $_FILES['pdf']['error'] ?? UPLOAD_ERR_NO_FILE;
        $upload_errors = [
            UPLOAD_ERR_INI_SIZE => 'File exceeds upload_max_filesize directive in php.ini',
            UPLOAD_ERR_FORM_SIZE => 'File exceeds MAX_FILE_SIZE directive in HTML form',
            UPLOAD_ERR_PARTIAL => 'File was only partially uploaded',
            UPLOAD_ERR_NO_FILE => 'No file was uploaded',
            UPLOAD_ERR_NO_TMP_DIR => 'Missing temporary folder',
            UPLOAD_ERR_CANT_WRITE => 'Failed to write file to disk',
            UPLOAD_ERR_EXTENSION => 'PHP extension stopped the file upload'
        ];
        $errors[] = $upload_errors[$error_code] ?? 'File upload failed with error code: ' . $error_code;
    }
    
    if (empty($errors)) {
        // Generate DOI
        $doi = generateDOI($conn);
        
        // Insert research with the SHA-256 fingerprint. The UNIQUE database index
        // is the final race-condition guard if two identical PDFs arrive at once.
        $stmt = $conn->prepare("INSERT INTO researches (user_id, title, authors, strand, year, abstract, pdf_path, file_hash, doi) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("isssissss", $user_id, $title, $authors, $strand, $year, $abstract, $pdf_path, $file_hash, $doi);

        try {
            if ($stmt->execute()) {
                $newResearchId = (int)$stmt->insert_id;
                if ($newResearchId > 0) {
                    rv_ai_mark_stale($conn, $newResearchId);
                }
                $success = true;
                $success_message = 'Research uploaded successfully! DOI: ' . $doi;
                // Clear form fields
                $_POST = array();
            } else {
                error_log('Research upload database error: ' . $stmt->error);
                $errors[] = 'Database error while saving the research.';
                if ($pdf_path && is_file($pdf_path)) {
                    unlink($pdf_path);
                }
            }
        } catch (mysqli_sql_exception $e) {
            if ((int)$e->getCode() === 1062) {
                $duplicate = rv_find_duplicate_research($conn, (string)$file_hash);
                $errors[] = $duplicate
                    ? rv_duplicate_research_message($duplicate)
                    : 'Duplicate PDF detected. This exact file already exists in Research Vault.';
            } else {
                error_log('Research upload database error: ' . $e->getMessage());
                $errors[] = 'Database error while saving the research.';
            }

            // Do not leave an orphaned PDF behind when the DB insert fails.
            if ($pdf_path && is_file($pdf_path)) {
                unlink($pdf_path);
            }
        }
        $stmt->close();
    }
}

$currentPage = 'upload_research.php';


?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light dark">
    <title>ResearchVault — <?php echo $pageTitle; ?></title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
    <style>
    /* DARK MODE CSS VARIABLES */
    :root {
        --primary-purple: #7C3AED;
        --secondary-purple: #8B5CF6;
        --light-purple: #A78BFA;
        --accent-yellow: #FBBF24;
        --secondary-yellow: #F59E0B;
        --dark-bg: #0F172A;
        --card-bg-light: #FFFFFF;
        --card-bg-dark: #1E293B;
        --text-light: #1F2937;
        --text-dark: #F8FAFC;
        --sidebar-bg-light: #7C3AED;
        --sidebar-bg-dark: #1E293B;
        --hover-light: #F3F4F6;
        --hover-dark: #334155;
        --border-light: #E5E7EB;
        --border-dark: #374151;
    }

    /* LIGHT THEME */
    [data-theme="light"] {
        --primary-color: var(--primary-purple);
        --secondary-color: var(--secondary-purple);
        --accent-color: var(--accent-yellow);
        --bg-color: #FAFAFA;
        --card-bg: var(--card-bg-light);
        --text-primary: #1F2937 !important;
        --text-secondary: #6B7280 !important;
        --sidebar-bg: var(--sidebar-bg-light);
        --hover-color: var(--hover-light);
        --border-color: var(--border-light);
        --shadow-color: rgba(0, 0, 0, 0.1);
        color-scheme: light;
    }

    /* DARK THEME */
    [data-theme="dark"] {
        --primary-color: var(--light-purple);
        --secondary-color: var(--secondary-purple);
        --accent-color: var(--secondary-yellow);
        --bg-color: var(--dark-bg);
        --card-bg: var(--card-bg-dark);
        --text-primary: #F8FAFC !important;
        --text-secondary: #CBD5E1 !important;
        --sidebar-bg: var(--sidebar-bg-dark);
        --hover-color: var(--hover-dark);
        --border-color: var(--border-dark);
        --shadow-color: rgba(0, 0, 0, 0.3);
        color-scheme: dark;
    }

    * {
        box-sizing: border-box;
    }

    html, body {
        height: 100%;
        margin: 0;
        font-family: 'Inter', sans-serif;
        background: var(--bg-color);
        color: var(--text-primary) !important;
        overflow-x: hidden;
    }

    body {
        position: relative;
    }

    /* Force text colors */
    h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn) {
        color: var(--text-primary) !important;
    }

    /* Theme Toggle Button */
    .theme-toggle {
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        z-index: 1000;
        background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
        transition: all 0.3s ease;
    }

    .theme-toggle:hover {
        transform: scale(1.1) rotate(15deg);
        box-shadow: 0 6px 20px rgba(251, 191, 36, 0.4);
    }

    /* Main Layout */
    .app-container {
        display: flex;
        min-height: 100vh;
        width: 100%;
    }

    /* Sidebar */
    .left-panel {
        width: 18rem;
        height: 100vh;
        position: fixed;
        top: 0;
        left: 0;
        z-index: 100;
        display: flex;
        flex-direction: column;
        padding: 1.5rem 1rem;
        background: var(--sidebar-bg);
        color: white;
        box-shadow: 3px 0 15px var(--shadow-color);
        border-right: 1px solid rgba(255, 255, 255, 0.1);
        overflow: hidden;
    }

    .left-panel::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--accent-yellow), var(--primary-purple), var(--accent-yellow));
    }

    /* Right Panel */
    .right-panel {
        flex: 1;
        padding: 2rem;
        background: var(--bg-color);
        min-height: 100vh;
        overflow-y: auto;
        position: relative;
        margin-left: 18rem;
        box-sizing: border-box;
    }

    /* Mobile Styles */
    @media (max-width: 768px) {
        .left-panel {
            position: fixed;
            width: 280px;
            transform: translateX(-100%);
            transition: transform 0.3s ease-in-out;
        }

        .left-panel.open {
            transform: translateX(0);
        }

        .sidebar-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 99;
        }

        .sidebar-overlay.open {
            opacity: 1;
            visibility: visible;
        }

        .right-panel {
            margin-left: 0;
            padding: 1rem;
            padding-top: 4rem !important;
        }

        /* Hamburger button */
        .hamburger {
            display: flex !important;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
            border: none;
            color: white;
            cursor: pointer;
            z-index: 1001 !important;
            box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
            transition: all 0.3s ease;
            position: fixed !important;
            top: 1rem !important;
            left: 1rem !important;
            width: 44px !important;
            height: 44px !important;
            font-size: 1.25rem !important;
            border-radius: 10px;
        }

        .hamburger:hover {
            transform: scale(1.05);
        }

        /* Close button inside sidebar */
        .sidebar-close {
            display: flex !important;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #EF4444, #DC2626);
            border: none;
            color: white;
            font-size: 1.25rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 50%;
            position: absolute !important;
            top: 1rem;
            right: 1rem;
            z-index: 102;
            width: 38px;
            height: 38px;
            transition: all 0.3s ease;
        }

        .sidebar-close:hover {
            transform: scale(1.1);
        }

        body.mobile-open {
            overflow: hidden;
        }

        .dashboard-header {
            padding-top: 0.5rem !important;
            margin-top: 0 !important;
            margin-bottom: 1rem !important;
        }
        
        .main-heading {
            font-size: 1.5rem !important;
        }
    }

    @media (min-width: 769px) {
        .hamburger,
        .sidebar-close {
            display: none !important;
        }
    }

    /* Buttons */
    .load-btn {
        display: flex;
        align-items: center;
        width: 100%;
        padding: 0.875rem 1rem;
        border-radius: 10px;
        font-weight: 500;
        color: white !important;
        background: linear-gradient(135deg, var(--primary-purple), var(--secondary-purple));
        margin-bottom: 0.5rem;
        transition: all 0.3s ease;
        border: none;
        cursor: pointer;
        font-size: 0.95rem;
        text-decoration: none;
        box-shadow: 0 2px 8px rgba(124, 58, 237, 0.2);
    }

    .load-btn:hover { 
        transform: translateY(-2px);
        background: linear-gradient(135deg, var(--secondary-purple), var(--primary-purple));
        box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }

    .load-btn.active {
        background: linear-gradient(135deg, var(--accent-yellow), var(--primary-purple));
    }

    /* Typography */
    .main-heading {
        font-size: 2rem;
        font-weight: 700;
        color: var(--text-primary) !important;
        margin-bottom: 1rem;
        background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    /* Glass Cards */
    .glass-card {
        background: var(--card-bg);
        border-radius: 12px;
        border: 1px solid var(--border-color);
        padding: 1.5rem;
        transition: all 0.3s ease;
        position: relative;
        box-shadow: 0 4px 12px var(--shadow-color);
    }

    .glass-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px var(--shadow-color);
        border-color: var(--primary-color);
    }

    /* Form Styles */
    .form-group {
        margin-bottom: 1.25rem;
    }

    .form-label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--text-secondary) !important;
        font-weight: 500;
        margin-bottom: 0.5rem;
        font-size: 0.95rem;
    }

    .form-input {
        width: 100%;
        padding: 0.75rem 1rem;
        background: var(--card-bg) !important;
        border: 1px solid var(--border-color) !important;
        border-radius: 8px;
        color: var(--text-primary) !important;
        font-size: 1rem;
        transition: all 0.3s ease;
    }

    .form-input:focus {
        outline: none;
        border-color: var(--primary-color) !important;
        box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1) !important;
        background: var(--card-bg) !important;
    }

    .form-input::placeholder {
        color: var(--text-secondary) !important;
        opacity: 0.7;
    }

    select.form-input {
        background: var(--card-bg) url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e") no-repeat right 0.5rem center/1.5em 1.5em !important;
        color: var(--text-primary) !important;
    }

    select.form-input option {
        background: var(--card-bg) !important;
        color: var(--text-primary) !important;
    }

    textarea.form-input {
        background: var(--card-bg) !important;
        color: var(--text-primary) !important;
        border-color: var(--border-color) !important;
        resize: vertical;
    }

    .file-input {
        padding: 0.75rem;
        background: var(--hover-color) !important;
        border: 2px dashed var(--border-color) !important;
        cursor: pointer;
        color: var(--text-secondary) !important;
    }

    .file-input:hover {
        border-color: var(--primary-color) !important;
        background: var(--card-bg) !important;
    }

    /* Submit Button */
    .submit-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        width: 100%;
        padding: 0.875rem;
        background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
        color: white !important;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.3s ease;
        margin-top: 1rem;
        box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }

    .submit-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
    }

    /* Alert Messages */
    .alert {
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1.5rem;
        border: 1px solid transparent;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        background: var(--hover-color) !important;
        border: 1px solid var(--border-color) !important;
        color: var(--text-primary) !important;
    }

    .alert-success {
        border-color: rgba(34, 197, 94, 0.3) !important;
        background: linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05)) !important;
    }

    .alert-error {
        border-color: rgba(239, 68, 68, 0.3) !important;
        background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05)) !important;
    }

    /* Dashboard Header */
    .dashboard-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 2rem;
        flex-wrap: wrap;
    }

    .header-content {
        flex: 1;
        min-width: 300px;
    }

    /* Dark mode specific fixes */
    [data-theme="dark"] .text-gray-600,
    [data-theme="dark"] .text-gray-500,
    [data-theme="dark"] .text-gray-400,
    [data-theme="dark"] .text-gray-300,
    [data-theme="dark"] .text-gray-700,
    [data-theme="dark"] .text-gray-800,
    [data-theme="dark"] .text-gray-900 {
        color: var(--text-secondary) !important;
    }

    [data-theme="dark"] .bg-gray-100 {
        background-color: var(--hover-color) !important;
    }

    [data-theme="dark"] .border-gray-300 {
        border-color: var(--border-color) !important;
    }

    [data-theme="dark"] .dark\:bg-gray-800 {
        background-color: var(--card-bg) !important;
    }

    [data-theme="dark"] .dark\:border-gray-600 {
        border-color: var(--border-color) !important;
    }

    [data-theme="dark"] .dark\:text-gray-300 {
        color: var(--text-primary) !important;
    }

    [data-theme="dark"] .dark\:text-gray-400 {
        color: var(--text-secondary) !important;
    }

    [data-theme="dark"] .dark\:text-white {
        color: var(--text-primary) !important;
    }

    [data-theme="dark"] .dark\:hover\:bg-gray-700:hover {
        background-color: var(--hover-color) !important;
    }

    [data-theme="dark"] .dark\:hover\:bg-gray-800:hover {
        background-color: var(--card-bg) !important;
    }

    /* Fix Tailwind colors */
    .text-lg, .text-sm, .text-xs {
        color: var(--text-primary) !important;
    }
    
    .text-xs {
        color: var(--text-secondary) !important;
    }
    </style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">
    🌓
</button>

<div class="app-container">
    <!-- Sidebar -->
    <?php include 'includes/sidebar.php'; ?>

    <!-- Right Panel -->
    <main class="right-panel" id="main-content">
        <div class="dashboard-header">
            <div class="header-content">
                <div class="flex items-center gap-4 mb-4">
                    <button id="hamburger" class="hamburger" aria-label="Open menu">☰</button>
                    <div class="relative">
                        <div class="relative w-14 h-14 rounded-full overflow-hidden border-3 border-purple-500">
                            <?php if ($profilePic): ?>
                                <img src="<?= htmlspecialchars($profilePic); ?>" 
                                     alt="Profile Picture" 
                                     class="w-full h-full object-cover profile-pic-img">
                            <?php endif; ?>
                        </div>
                    </div>
                    <div>
                        <h2 class="main-heading">Upload Research</h2>
                        <p class="text-lg mt-2">Welcome back, <span class="font-semibold" style="color: var(--primary-color);"><?php echo htmlspecialchars($name); ?></span></p>
                        <p class="text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role)); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-4xl mx-auto">
            <div class="glass-card hover-lift">
                <h3 class="text-2xl font-bold mb-6" style="color: var(--primary-color);">📤 Upload Research Paper</h3>
                
                <?php if ($success): ?>
                <div class="alert alert-success mb-6" data-rv-toast="<?php echo htmlspecialchars($success_message, ENT_QUOTES, 'UTF-8'); ?>" data-rv-toast-type="success">
                    ✅ <?php echo $success_message; ?>
                </div>
                <?php endif; ?>
                
                <?php if (!empty($errors)): ?>
                <div class="alert alert-error mb-6">
                    <strong>⚠️ Error:</strong>
                    <?php foreach ($errors as $error): ?>
                        <div><?php echo htmlspecialchars($error); ?></div>
                    <?php endforeach; ?>
                </div>
                <?php endif; ?>
                
                <form method="POST" enctype="multipart/form-data" id="uploadForm" class="space-y-6">
                    <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars(rv_csrf_token()); ?>">
                    <div class="form-group">
                        <label class="form-label">Research Title *</label>
                        <input type="text" name="title" class="form-input" 
                               value="<?php echo htmlspecialchars($_POST['title'] ?? ''); ?>"
                               placeholder="Enter research title" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Authors *</label>
                        <input type="text" name="authors" class="form-input" 
                               value="<?php echo htmlspecialchars($_POST['authors'] ?? ''); ?>"
                               placeholder="List all authors (comma separated)" required>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="form-group">
                            <label class="form-label">Strand *</label>
                            <select name="strand" class="form-input" required>
                                <option value="">Select Strand</option>
                                <option value="STEM" <?php echo ($_POST['strand'] ?? '') === 'STEM' ? 'selected' : ''; ?>>STEM</option>
                                <option value="HUMSS" <?php echo ($_POST['strand'] ?? '') === 'HUMSS' ? 'selected' : ''; ?>>HUMSS</option>
                                <option value="ABM" <?php echo ($_POST['strand'] ?? '') === 'ABM' ? 'selected' : ''; ?>>ABM</option>
                                <option value="ICT" <?php echo ($_POST['strand'] ?? '') === 'ICT' ? 'selected' : ''; ?>>ICT</option>
                                <option value="CSS" <?php echo ($_POST['strand'] ?? '') === 'CSS' ? 'selected' : ''; ?>>CSS</option>
                                <option value="GAS" <?php echo ($_POST['strand'] ?? '') === 'GAS' ? 'selected' : ''; ?>>GAS</option>
                                 <option value="GAS" <?php echo ($_POST['strand'] ?? '') === 'Industrial Arts' ? 'selected' : ''; ?>>INDUSTRIAL ARTS</option>
                                 <option value="GAS" <?php echo ($_POST['strand'] ?? '') === 'HE' ? 'selected' : ''; ?>>HE</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Year *</label>
                            <input type="number" name="year" class="form-input" 
                                   value="<?php echo htmlspecialchars($_POST['year'] ?? date('Y')); ?>"
                                   min="2000" max="<?php echo date('Y'); ?>" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Abstract *</label>
                        <textarea name="abstract" class="form-input" rows="4" 
                                  placeholder="Provide a brief summary of your research..." required><?php echo htmlspecialchars($_POST['abstract'] ?? ''); ?></textarea>
                        <p class="text-xs mt-2">Minimum 20 characters</p>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">PDF File *</label>
                        <input type="file" name="pdf" id="pdfFile" class="form-input file-input" accept=".pdf" required>
                        <p class="text-sm mt-2">Only PDF files. Maximum size: 10MB</p>
                    </div>
                    
                    <button type="submit" class="submit-btn">
                        🚀 Upload Research
                    </button>
                </form>
            </div>
        </div>
    </main>
</div>

<script>
// Theme Toggle Functionality with system preference
const themeToggle = document.getElementById('themeToggle');
// Check for saved theme or system preference
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
let currentTheme = localStorage.getItem('theme');

// If no theme stored, use system preference
if (!currentTheme) {
    currentTheme = prefersDarkScheme.matches ? 'dark' : 'light';
}

// Set initial theme
document.documentElement.setAttribute('data-theme', currentTheme);
themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
    
    // Force text color updates
    document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
        el.style.color = '';
    });
});

// Mobile Sidebar Functionality
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const sidebarClose = document.getElementById('sidebar-close');

function toggleSidebar() {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.classList.toggle('mobile-open');
}

function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.classList.remove('mobile-open');
}

// Event Listeners for Mobile Sidebar
if (hamburger) hamburger.addEventListener('click', toggleSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);
if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);

// Toast notification function
function showToast(message, type = 'error') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(toast => toast.remove());
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${type === 'error' ? '❌' : '✅'} ${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

// Form validation
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
    uploadForm.addEventListener('submit', function(e) {
        const fileInput = this.querySelector('#pdfFile');
        
        if (!fileInput.files[0]) {
            e.preventDefault();
            showToast('Please select a PDF file', 'error');
            return;
        }
        
        const fileSize = fileInput.files[0].size / 1024 / 1024; // MB
        if (fileSize > 10) {
            e.preventDefault();
            showToast('File size must be less than 10MB', 'error');
            return;
        }
        
        if (!fileInput.files[0].name.toLowerCase().endsWith('.pdf')) {
            e.preventDefault();
            showToast('Only PDF files are allowed (.pdf extension)', 'error');
            return;
        }
        
        // Validate abstract length
        const abstractField = this.querySelector('textarea[name="abstract"]');
        if (abstractField.value.trim().length < 20) {
            e.preventDefault();
            showToast('Abstract must be at least 20 characters', 'error');
            return;
        }
    });
}

// Real-time file validation
const pdfFileInput = document.getElementById('pdfFile');
if (pdfFileInput) {
    pdfFileInput.addEventListener('change', function() {
        if (this.files[0]) {
            const fileSize = this.files[0].size / 1024 / 1024; // MB
            if (fileSize > 10) {
                showToast('File size must be less than 10MB', 'error');
                this.value = '';
            }
            
            if (!this.files[0].name.toLowerCase().endsWith('.pdf')) {
                showToast('Only PDF files are allowed', 'error');
                this.value = '';
            }
        }
    });
}

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});

// Handle Escape key for sidebar
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    }
});

// Force text color updates on load
document.addEventListener('DOMContentLoaded', function() {
    // Apply text colors
    document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
        el.style.color = '';
    });
});
</script>
</body>
</html>