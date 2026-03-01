<?php
session_start();
include 'includes/db.php';
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php');
    exit();
}

$user_id = $_SESSION['user_id'];
$user = $conn->query("SELECT * FROM users WHERE id=$user_id")->fetch_assoc();
$role = $user['role'];
$fullName = trim(
    $user['first_name'] . ' ' .
    ($user['middle_name'] ? $user['middle_name'] . ' ' : '') .
    $user['last_name']
);

$uploads_dir = 'uploads/';
$profilePic = !empty($user['profile_pic']) && file_exists($uploads_dir . $user['profile_pic'])
    ? $uploads_dir . $user['profile_pic']
    : 'uploads/default.png';

// Teachers (Admins) - Get count for pagination
$totalTeachers = $conn->query("SELECT COUNT(*) as total FROM users WHERE role = 'admin'")->fetch_assoc()['total'];
$teachersPerPage = 6;
$currentTeacherPage = isset($_GET['teacher_page']) ? max(1, intval($_GET['teacher_page'])) : 1;
$teacherOffset = ($currentTeacherPage - 1) * $teachersPerPage;
$teachers_result = $conn->query("
    SELECT 
        u.id,
        CONCAT(
            u.first_name, ' ',
            IF(u.middle_name IS NOT NULL AND u.middle_name != '', CONCAT(u.middle_name, ' '), ''),
            u.last_name
        ) AS full_name,
        u.profile_pic,
        u.email,
        COUNT(r.id) AS uploads
    FROM users u
    LEFT JOIN researches r ON u.id = r.user_id
    WHERE u.role = 'admin'
    GROUP BY u.id
    ORDER BY u.last_name ASC, u.first_name ASC
    LIMIT $teachersPerPage OFFSET $teacherOffset
");


$totalTeacherPages = ceil($totalTeachers / $teachersPerPage);

function js_json($arr) { return json_encode($arr, JSON_NUMERIC_CHECK|JSON_HEX_TAG|JSON_HEX_APOS|JSON_HEX_QUOT|JSON_HEX_AMP); }
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>ResearchVault — About</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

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

[data-theme="light"] {
    --primary-color: var(--primary-purple);
    --secondary-color: var(--secondary-purple);
    --accent-color: var(--accent-yellow);
    --bg-color: #FAFAFA;
    --card-bg: var(--card-bg-light);
    --text-primary: var(--text-light);
    --text-secondary: #6B7280;
    --sidebar-bg: var(--sidebar-bg-light);
    --hover-color: var(--hover-light);
    --border-color: var(--border-light);
    --shadow-color: rgba(0, 0, 0, 0.1);
}

[data-theme="dark"] {
    --primary-color: var(--light-purple);
    --secondary-color: var(--secondary-purple);
    --accent-color: var(--secondary-yellow);
    --bg-color: var(--dark-bg);
    --card-bg: var(--card-bg-dark);
    --text-primary: var(--text-dark);
    --text-secondary: #CBD5E1;
    --sidebar-bg: var(--sidebar-bg-dark);
    --hover-color: var(--hover-dark);
    --border-color: var(--border-dark);
    --shadow-color: rgba(0, 0, 0, 0.3);
}

* {
    box-sizing: border-box;
    transition: background-color 0.3s ease, border-color 0.3s ease;
}

html, body {
    height: 100%;
    margin: 0;
    font-family: 'Inter', sans-serif;
    background: var(--bg-color);
    color: var(--text-primary);
    overflow-x: hidden;
}

body {
    position: relative;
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

/* Main Content Area */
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
    color: white;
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
    color: var(--text-primary);
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.sub-heading {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--text-primary);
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

/* Profile Cards */
.profile-card {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    transition: all 0.3s ease;
    text-align: center;
    box-shadow: 0 2px 8px var(--shadow-color);
}

.profile-card:hover { 
    transform: translateY(-5px);
    box-shadow: 0 8px 20px var(--shadow-color);
    border-color: var(--primary-color);
}

/* Teacher Cards */
.teacher-card {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    padding: 1.25rem;
    transition: all 0.3s ease;
    text-align: center;
    box-shadow: 0 2px 8px var(--shadow-color);
}

.teacher-card:hover { 
    transform: translateY(-3px);
    box-shadow: 0 6px 20px var(--shadow-color);
    border-color: var(--primary-color);
    background: linear-gradient(135deg, var(--card-bg), rgba(124, 58, 237, 0.05));
}

/* Custom Scrollbar */
.right-panel::-webkit-scrollbar {
    width: 8px;
}

.right-panel::-webkit-scrollbar-track {
    background: var(--hover-color);
    border-radius: 4px;
}

.right-panel::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--primary-purple), var(--accent-yellow));
    border-radius: 4px;
}

/* Chart Container */
.chart-container {
    background: var(--card-bg);
    border-radius: 12px;
    border: 1px solid var(--border-color);
    padding: 1.5rem;
    box-shadow: 0 2px 8px var(--shadow-color);
    width: 100%;
}

/* Responsive Grid Layouts */
.responsive-grid {
    display: grid;
    gap: 1rem;
    width: 100%;
}

/* Profile Grid */
.profile-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

/* Teachers Grid */
.teachers-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

/* Header Layout */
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

/* Form Styles */
.form-group {
    margin-bottom: 1.25rem;
}

.form-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-secondary);
    font-weight: 500;
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
}

.form-input {
    width: 100%;
    padding: 0.75rem 1rem;
    background: var(--hover-color);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 1rem;
    transition: all 0.3s ease;
}

.form-input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
    background: var(--card-bg);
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
}

.alert-success {
    background: rgba(34, 197, 94, 0.1);
    border-color: rgba(34, 197, 94, 0.2);
    color: #10B981;
}

.alert-error {
    background: rgba(239, 68, 68, 0.1);
    border-color: rgba(239, 68, 68, 0.2);
    color: #EF4444;
}

/* Pagination */
.pagination {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1.5rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border-color);
}

.page-btn {
    padding: 0.5rem 1rem;
    border: 1px solid var(--border-color);
    background: var(--card-bg);
    color: var(--text-primary);
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 500;
}

.page-btn:hover {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white;
    border-color: transparent;
    transform: translateY(-2px);
}

.page-btn.active {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white;
    border-color: transparent;
}

/* Show More Button */
.show-more-btn {
    display: block;
    width: 200px;
    margin: 2rem auto;
    padding: 0.875rem 1.5rem;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
}

.show-more-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
}

/* Extra small screens */
@media (max-width: 480px) {
    .hamburger {
        top: 0.75rem !important;
        left: 0.75rem !important;
        width: 40px !important;
        height: 40px !important;
    }
    
    .right-panel {
        padding: 0.75rem !important;
        padding-top: 4.5rem !important;
    }
    
    .main-heading {
        font-size: 1.5rem !important;
    }
    
    .teachers-grid {
        grid-template-columns: 1fr !important;
    }
    
    .profile-grid {
        grid-template-columns: 1fr !important;
    }
    
    .theme-toggle {
        bottom: 1rem;
        right: 1rem;
        width: 44px;
        height: 44px;
    }
}

/* Print Styles */
@media print {
    .left-panel,
    .hamburger,
    .sidebar-close,
    .sidebar-overlay,
    .modal,
    .theme-toggle {
        display: none !important;
    }
    
    .right-panel {
        width: 100%;
        margin-left: 0;
        padding: 0;
        background: white;
        color: black;
    }
}

/* Loading Spinner */
.loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid rgba(124, 58, 237, 0.3);
    border-radius: 50%;
    border-top-color: var(--primary-purple);
    animation: spin 1s ease-in-out infinite;
    vertical-align: middle;
    margin-right: 8px;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

/* Toast Notifications */
.toast {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #EF4444;
    color: white;
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 10000;
    animation: slideIn 0.3s ease;
}

.toast button {
    background: none;
    border: none;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    padding: 0;
    margin-left: 10px;
}

@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

/* Badge Styles */
.badge {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
}

.badge-purple {
    background: linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(139, 92, 246, 0.1));
    color: var(--primary-purple);
    border: 1px solid rgba(124, 58, 237, 0.2);
}

.badge-yellow {
    background: linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(245, 158, 11, 0.1));
    color: var(--accent-yellow);
    border: 1px solid rgba(251, 191, 36, 0.2);
}

/* Card Hover Effects */
.hover-lift {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px var(--shadow-color);
}

/* Gradient Text */
.gradient-text {
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Return Button */
.return-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 12px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
    margin-bottom: 2rem;
}

.return-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4);
}

/* Profile Images */
.profile-img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid var(--primary-color);
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);
    margin: 0 auto 1.5rem;
}

.teacher-img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid var(--primary-color);
    box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);
    margin: 0 auto 1.5rem;
}

/* Role Badge */
.role-badge {
    display: inline-block;
    background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 600;
    margin-top: 0.5rem;
}

/* Stats Badge */
.stats-badge {
    display: inline-block;
    background: linear-gradient(135deg, var(--accent-yellow), var(--secondary-yellow));
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 600;
    margin: 0.5rem;
}

/* Description Text */
.description {
    color: var(--text-secondary);
    line-height: 1.6;
    font-size: 1rem;
}

/* Safe Area Insets */
@supports(padding: max(0px)) {
    .right-panel {
        padding-left: max(2rem, env(safe-area-inset-left));
        padding-right: max(2rem, env(safe-area-inset-right));
        padding-top: max(2rem, env(safe-area-inset-top));
        padding-bottom: max(2rem, env(safe-area-inset-bottom));
    }
    
    @media (max-width: 768px) {
        .right-panel {
            padding-left: max(1rem, env(safe-area-inset-left));
            padding-right: max(1rem, env(safe-area-inset-right));
            padding-top: max(1rem, env(safe-area-inset-top));
            padding-bottom: max(1rem, env(safe-area-inset-bottom));
        }
    }
}
</style>
</head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">
    🌓
</button>

<div class="app-container">
    <!-- Sidebar -->
    <aside id="sidebar" class="left-panel">
        <button id="sidebar-close" class="sidebar-close" aria-label="Close menu">×</button>
        
        <div class="flex items-center gap-3 mb-8">
            <div class="relative">
                <img src="logo.png" alt="ResearchVault Logo" class="h-10 w-10 rounded-lg border-2 border-white/20">
            </div>
             <div class="relative">
            <img src="logo 3.jpg" alt="ResearchVault Logo" class="h-10 w-10 rounded-lg border-2 border-white/20">
        </div>
            <h1 class="text-xl font-bold text-white">
                ResearchVault
            </h1>
        </div>
        
        <nav class="flex-1 space-y-2">
            <a href="dashboard.php" class="load-btn">
                🏠 Dashboard
            </a>
            
            <?php if($role==='admin'): ?>
                <a href="upload_research.php" class="load-btn">
                    ⬆️ Upload Research
                </a>
                
                <a href="adminpanel.php" class="load-btn">
                    🛡️ Admin Panel
                </a>
                
                <a href="create_admin.php" class="load-btn">
                    👑 Create Admin
                </a>
            <?php endif; ?>
            
            <a href="all_researches.php" class="load-btn">
                📚 All Researches
            </a>
            
            <a href="edit_profile.php" class="load-btn">
                ✨ Edit Profile
            </a>
            
            <a href="about.php" class="load-btn active">
                ℹ️ About
            </a>
            
            <a href="logout.php" class="load-btn" style="background: linear-gradient(135deg, #EF4444, #DC2626);">
                🚪 Logout
            </a>
        </nav>
        
        <footer class="text-sm text-white/90 text-center mt-8 pt-4 border-t border-white/20">
            © <?php echo date("Y"); ?> Luis Y. Ferrer Jr. Senior High School
            <div class="text-xs mt-2 opacity-80">Empowering Research Excellence</div>
        </footer>
    </aside>

    <!-- Mobile Overlay -->
    <div id="overlay" class="sidebar-overlay"></div>

    <!-- Right Panel -->
    <main class="right-panel" id="main-content">
        <!-- Header Section -->
        <div class="dashboard-header">
            <div class="header-content">
                <div class="flex items-center gap-4 mb-4">
                    <button id="hamburger" class="hamburger" aria-label="Open menu">☰</button>
                    <div class="relative">
                        <div class="relative w-14 h-14 rounded-full overflow-hidden border-3 border-purple-500">
                            <?php if ($profilePic): ?>
                                <img src="<?= htmlspecialchars($profilePic); ?>" 
                                     alt="Profile Picture" 
                                     class="w-full h-full object-cover">
                            <?php endif; ?>
                        </div>
                    </div>
                    <div>
                        <h2 class="main-heading">About ResearchVault</h2>
                        <p class="text-gray-600 dark:text-gray-300 text-lg mt-2">Meet our team of educators and developers</p>
                        <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role)); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Introduction Section -->
        <div class="glass-card mb-12 hover-lift">
            <h3 class="sub-heading mb-4">🌟 Our Mission</h3>
            <p class="description mb-6">
               Our mission is to create an accessible repository that empowers SHS students to publish and preserve their research. By strengthening the MELCs of Practical Research, we guide learners through inquiry, writing, and publication. This platform nurtures excellence and prepares young researchers to contribute meaningfully to their communities and beyond.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div class="text-center p-4">
                    <div class="text-3xl mb-2">📚</div>
                    <h4 class="font-bold mb-2 gradient-text">Research Collection</h4>
                    <p class="text-gray-600 dark:text-gray-400 text-sm">Centralized repository for all academic papers</p>
                </div>
                <div class="text-center p-4">
                    <div class="text-3xl mb-2">👨‍🏫</div>
                    <h4 class="font-bold mb-2 gradient-text">Expert Guidance</h4>
                    <p class="text-gray-600 dark:text-gray-400 text-sm">Dedicated research mentors for every strand</p>
                </div>
                <div class="text-center p-4">
                    <div class="text-3xl mb-2">🔒</div>
                    <h4 class="font-bold mb-2 gradient-text">Secure Access</h4>
                    <p class="text-gray-600 dark:text-gray-400 text-sm">Role-based access control system</p>
                </div>
            </div>
        </div>

        <!-- Research Teachers Section -->
        <div class="mb-12">
            <div class="flex justify-between items-center mb-8">
                <h3 class="main-heading">👨‍🏫 Research Mentors</h3>
                <?php if ($totalTeacherPages > 1): ?>
                <div class="text-sm text-gray-500 dark:text-gray-400">
                    Page <?php echo $currentTeacherPage; ?> of <?php echo $totalTeacherPages; ?>
                </div>
                <?php endif; ?>
            </div>
            
            <?php if($teachers_result->num_rows > 0): ?>
            <div class="responsive-grid teachers-grid">
                <?php while ($teacher = $teachers_result->fetch_assoc()): ?>
                    <?php
                    // Fixed: Use 'full_name' instead of 'name'
                    $teacherPic = (!empty($teacher['profile_pic']) && file_exists('uploads/' . $teacher['profile_pic']))
                        ? 'uploads/' . $teacher['profile_pic']
                        : 'uploads/default.png';
                    ?>
                    <div class="teacher-card hover-lift">
                        <img 
                            src="<?= htmlspecialchars($teacherPic); ?>" 
                            alt="<?= htmlspecialchars($teacher['full_name']); ?>" 
                            class="teacher-img"
                        >
                        <h4 class="font-bold text-gray-900 dark:text-white text-lg mb-2"><?= htmlspecialchars($teacher['full_name']); ?></h4>
                        <span class="role-badge">Research Mentor</span>
                        
                        <div class="mt-4 mb-3">
                            <span class="stats-badge">
                                📚 <?= (int)$teacher['uploads']; ?> Papers
                            </span>
                        </div>
                        
                        <p class="text-purple-600 dark:text-purple-400 text-sm mb-3">
                            📧 <?= htmlspecialchars($teacher['email']); ?>
                        </p>
                        
                        <p class="text-gray-600 dark:text-gray-400 text-sm">
                            Dedicated research mentor providing guidance and support for student research projects.
                        </p>
                        
                        <?php if((int)$teacher['uploads'] > 0): ?>
                        <div class="mt-4 pt-4 border-t border-purple-500/30">
                            <p class="text-yellow-600 dark:text-yellow-400 text-xs">
                                ✅ Active contributor to ResearchVault
                            </p>
                        </div>
                        <?php endif; ?>
                    </div>
                <?php endwhile; ?>
            </div>
            
            <!-- PAGINATION SECTION -->
            <?php if ($totalTeacherPages > 1): ?>
            <div class="pagination" id="teacherPagination">
                <?php 
                // Show first page button
                if ($currentTeacherPage > 1): ?>
                    <button class="page-btn" onclick="window.location.href='?teacher_page=1'">
                        « First
                    </button>
                <?php endif; ?>
                
                <?php if ($currentTeacherPage > 1): ?>
                    <button class="page-btn" onclick="window.location.href='?teacher_page=<?php echo $currentTeacherPage - 1; ?>'">
                        ‹ Prev
                    </button>
                <?php endif; ?>
                
                <?php 
                // Show page numbers
                $maxPagesToShow = 5;
                $startPage = max(1, $currentTeacherPage - floor($maxPagesToShow / 2));
                $endPage = min($totalTeacherPages, $startPage + $maxPagesToShow - 1);
                
                // Adjust start page if we're near the end
                if ($endPage - $startPage + 1 < $maxPagesToShow) {
                    $startPage = max(1, $endPage - $maxPagesToShow + 1);
                }
                
                for ($p = $startPage; $p <= $endPage; $p++): ?>
                    <button class="page-btn <?php echo $p == $currentTeacherPage ? 'active' : ''; ?>" 
                            onclick="window.location.href='?teacher_page=<?php echo $p; ?>'">
                        <?php echo $p; ?>
                    </button>
                <?php endfor; ?>
                
                <?php if ($currentTeacherPage < $totalTeacherPages): ?>
                    <button class="page-btn" onclick="window.location.href='?teacher_page=<?php echo $currentTeacherPage + 1; ?>'">
                        Next ›
                    </button>
                <?php endif; ?>
                
                <?php if ($currentTeacherPage < $totalTeacherPages): ?>
                    <button class="page-btn" onclick="window.location.href='?teacher_page=<?php echo $totalTeacherPages; ?>'">
                        Last »
                    </button>
                <?php endif; ?>
            </div>
            <?php endif; ?>
            
            <?php else: ?>
            <div class="glass-card text-center py-8">
                <div class="text-5xl mb-4">👨‍🏫</div>
                <h4 class="font-bold text-gray-900 dark:text-white text-lg mb-2">No Research Teachers Found</h4>
                <p class="text-purple-600 dark:text-purple-400 text-sm">
                    Research teachers will appear here once they register on the platform.
                </p>
            </div>
            <?php endif; ?>
        </div>

        <!-- Development Team Section -->
        <div class="mb-12">
            <h3 class="main-heading mb-6">💻 Development Team</h3>
            <div class="responsive-grid profile-grid">
                <!-- MEMBER 1 -->
                <div class="profile-card hover-lift">
                    <img src="about photo/photo (2).jpg" 
                         alt="Epi Louis Badilla" 
                         class="profile-img">
                    <h4 class="font-bold text-gray-900 dark:text-white text-lg mb-2">Epi Louis Badilla</h4>
                    <span class="role-badge">Lead Developer</span>
                    <p class="text-gray-600 dark:text-gray-400 text-sm mt-3">
                        Specializes in backend development and database management. 
                        Passionate about creating efficient and scalable systems.
                    </p>
                </div>

                <!-- MEMBER 2 -->
                <div class="profile-card hover-lift">
                    <img src="about photo/photo.jpg" 
                         alt="Joelin Caponpon" 
                         class="profile-img">
                    <h4 class="font-bold text-gray-900 dark:text-white text-lg mb-2">Joelin Caponpon</h4>
                    <span class="role-badge" style="background: linear-gradient(135deg, #3B82F6, #8B5CF6);">Document Specialist</span>
                    <p class="text-gray-600 dark:text-gray-400 text-sm mt-3">
                        Expert in document management and research paper formatting. 
                        Ensures all research papers meet academic standards.
                    </p>
                </div>

                <!-- MEMBER 3 -->
                <div class="profile-card hover-lift">
                    <img src="about photo/photo (9).jfif" 
                         alt="Kyle Ronquillo" 
                         class="profile-img">
                    <h4 class="font-bold text-gray-900 dark:text-white text-lg mb-2">Kyle Ronquillo</h4>
                    <span class="role-badge" style="background: linear-gradient(135deg, #10B981, #3B82F6);">Research Assistant</span>
                    <p class="text-gray-600 dark:text-gray-400 text-sm mt-3">
                       Provides support for research paper collection and organization. 
                       Ensures smooth data entry and categorization.
                    </p>
                </div>
                
                <!-- MEMBER 4 -->
                <div class="profile-card hover-lift">
                    <img src="about photo/photo (1).jfif" 
                         alt="Jr. Manosaur" 
                         class="profile-img">
                    <h4 class="font-bold text-gray-900 dark:text-white text-lg mb-2">Jr. Manosaur</h4>
                    <span class="role-badge" style="background: linear-gradient(135deg, #10B981, #3B82F6);">Tech Support</span>
                    <p class="text-gray-600 dark:text-gray-400 text-sm mt-3">
                       Provides technical support and infrastructure maintenance. 
                       Ensures the platform runs smoothly and efficiently.
                    </p>
                </div>
                
                <!-- MEMBER 5 -->
                <div class="profile-card hover-lift">
                    <img src="about photo/photo (3).jfif" 
                         alt="Shawn Archer" 
                         class="profile-img">
                    <h4 class="font-bold text-gray-900 dark:text-white text-lg mb-2">Shawn Archer</h4>
                    <span class="role-badge" style="background: linear-gradient(135deg, #10B981, #3B82F6);">Data Collector</span>
                    <p class="text-gray-600 dark:text-gray-400 text-sm mt-3">
                       Collects and organizes research data from various sources. 
                       Ensures data accuracy and completeness.
                    </p>
                </div>
            </div>
        </div>

        <!-- Creator Section -->
        <div class="mb-12">
            <h3 class="main-heading mb-6">🏆 Platform Creator</h3>
            <div class="glass-card hover-lift">
                <div class="flex flex-col md:flex-row items-center gap-8">
                    <div class="md:w-1/3 text-center">
                        <img src="about photo/photo (2).jpg" 
                             alt="System Creator" 
                             class="profile-img mx-auto md:mx-0">
                        <div class="mt-4">
                            <span class="role-badge" style="background: linear-gradient(135deg, #10B981, #3B82F6);">
                                Lead Developer & Founder
                            </span>
                        </div>
                    </div>
                    <div class="md:w-2/3">
                        <h4 class="font-bold text-gray-900 dark:text-white text-2xl mb-3">Epi Louis Badilla</h4>
                        <p class="description mb-4">
                            A passionate software developer and student dedicated to creating innovative solutions 
                            for educational institutions. With expertise in web development and database management, 
                            Epi Louis designed ResearchVault to address the growing need for a centralized 
                            research repository in modern academic environments.
                        </p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                            <div class="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                                <h5 class="font-bold mb-2 gradient-text">🎓 Education</h5>
                                <p class="text-gray-600 dark:text-gray-400 text-sm">
                                    ICT Student specializing in Web Development and Database Systems at Luis Y. Ferrer Jr. Senior High School
                                </p>
                            </div>
                            <div class="bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
                                <h5 class="font-bold mb-2 gradient-text">💡 Vision</h5>
                                <p class="text-gray-600 dark:text-gray-400 text-sm">
                                    To create technology that enhances learning and preserves academic work for future generations
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Technology Stack Section -->
        <div class="mb-12">
            <h3 class="main-heading mb-6">⚙️ Technology Stack</h3>
            <div class="responsive-grid profile-grid">
                <div class="profile-card hover-lift">
                    <div class="text-center">
                        <div class="text-4xl mb-4">🌐</div>
                        <h4 class="font-bold mb-2 gradient-text">Frontend</h4>
                        <p class="text-gray-600 dark:text-gray-400 text-sm mb-3">HTML5, CSS3, JavaScript, Tailwind CSS</p>
                        <p class="text-gray-600 dark:text-gray-400 text-sm">
                            Responsive design with modern CSS features and interactive JavaScript
                        </p>
                    </div>
                </div>
                <div class="profile-card hover-lift">
                    <div class="text-center">
                        <div class="text-4xl mb-4">⚡</div>
                        <h4 class="font-bold mb-2 gradient-text">Backend</h4>
                        <p class="text-gray-600 dark:text-gray-400 text-sm mb-3">PHP, MySQL, Apache</p>
                        <p class="text-gray-600 dark:text-gray-400 text-sm">
                            Secure server-side processing with robust database management
                        </p>
                    </div>
                </div>
                <div class="profile-card hover-lift">
                    <div class="text-center">
                        <div class="text-4xl mb-4">🔒</div>
                        <h4 class="font-bold mb-2 gradient-text">Security</h4>
                        <p class="text-gray-600 dark:text-gray-400 text-sm mb-3">Password Hashing, Session Management</p>
                        <p class="text-gray-600 dark:text-gray-400 text-sm">
                            Advanced security features to protect user data and research papers
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Footer Note -->
        <div class="glass-card text-center hover-lift">
            <div class="text-4xl mb-4">🎓</div>
            <h3 class="font-bold text-gray-900 dark:text-white text-xl mb-3">Luis Y. Ferrer Jr. Senior High School</h3>
            <p class="description mb-4">
                Committed to providing quality education and fostering academic research excellence.
                ResearchVault is proudly developed and maintained for the benefit of all students and faculty.
            </p>
            <p class="text-purple-600 dark:text-purple-400 text-sm">
                © <?php echo date("Y"); ?> ResearchVault. All rights reserved.
            </p>
        </div>
    </main>
</div>

<script>
// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
let currentTheme = localStorage.getItem('theme') || 'light';

// Set initial theme
document.documentElement.setAttribute('data-theme', currentTheme);
themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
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

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) closeSidebar();
});

// Loading functions
function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-2000';
    loader.innerHTML = '<div class="loading-spinner" style="width: 50px; height: 50px;"></div>';
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.getElementById('page-loader');
    if (loader) loader.remove();
}

// Toast notification function
function showToast(message, type = 'error') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <span>${type === 'error' ? '❌' : 'ℹ️'} ${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    toast.style.background = type === 'error' ? '#EF4444' : '#3B82F6';
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

// Close sidebar when clicking a navigation link on mobile
document.querySelectorAll('.load-btn').forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    });
});

// Close sidebar with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.innerWidth <= 768) {
        closeSidebar();
    }
});
</script>
</body>
</html>