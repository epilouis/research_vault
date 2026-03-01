<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

if ($role !== 'admin') {
    header('Location: dashboard.php');
    exit();
}

$pageTitle = 'Admin Panel';

// Handle delete request
if (isset($_GET['delete']) && $role === 'admin') {
    $id = intval($_GET['delete']);
    
    $stmt = $conn->prepare("SELECT pdf_path FROM researches WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($row = $result->fetch_assoc()) {
        if (file_exists($row['pdf_path'])) {
            unlink($row['pdf_path']);
        }
        
        $delete_stmt = $conn->prepare("DELETE FROM researches WHERE id = ?");
        $delete_stmt->bind_param("i", $id);
        
        if ($delete_stmt->execute()) {
            header('Location: adminpanel.php?success=deleted');
            exit();
        }
        $delete_stmt->close();
    }
    $stmt->close();
}

// Get researches for admin panel
// FIXED: Changed u.name to CONCAT for first, middle, and last names
$researches_result = $conn->query("
    SELECT r.*, 
           CONCAT(
               COALESCE(u.first_name, ''), 
               ' ', 
               COALESCE(u.middle_name, ''), 
               ' ', 
               COALESCE(u.last_name, '')
           ) as author_name 
    FROM researches r 
    LEFT JOIN users u ON r.user_id = u.id 
    ORDER BY r.uploaded_at DESC
");
$researches = $researches_result->fetch_all(MYSQLI_ASSOC);

// Get current page for active sidebar
$currentPage = 'adminpanel.php';
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light dark">
    <title>ResearchVault — <?php echo $pageTitle; ?></title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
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
        transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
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

    /* Table Container */
    .table-container {
        background: var(--card-bg);
        border-radius: 12px;
        border: 1px solid var(--border-color);
        overflow: hidden;
        box-shadow: 0 2px 8px var(--shadow-color);
    }

    .table-header {
        background: linear-gradient(135deg, var(--primary-purple), var(--secondary-purple));
        color: white !important;
        padding: 1rem;
        font-weight: 600;
    }

    .table-container table {
        width: 100%;
        border-collapse: collapse;
    }

    .table-container th {
        background: var(--hover-color);
        padding: 1rem;
        text-align: left;
        font-weight: 600;
        color: var(--text-primary) !important;
        border-bottom: 2px solid var(--border-color);
    }

    .table-container td {
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
        color: var(--text-primary) !important;
    }

    .table-container tr:hover {
        background: var(--hover-color);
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
        background: linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(139, 92, 246, 0.15)) !important;
        color: var(--primary-purple) !important;
        border: 1px solid rgba(124, 58, 237, 0.3) !important;
    }

    .badge-yellow {
        background: linear-gradient(135deg, rgba(251, 191, 36, 0.15), rgba(245, 158, 11, 0.15)) !important;
        color: var(--accent-yellow) !important;
        border: 1px solid rgba(251, 191, 36, 0.3) !important;
    }

    /* Action Button Styles */
    .btn-action {
        background: var(--card-bg) !important;
        border: 1px solid var(--border-color) !important;
        color: var(--text-primary) !important;
        transition: all 0.3s ease;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }

    .btn-action:hover {
        background: var(--hover-color) !important;
        transform: translateY(-1px);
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
            <a href="dashboard.php" class="load-btn <?php echo $currentPage === 'dashboard.php' ? 'active' : ''; ?>">
                🏠 Dashboard
            </a>
            
            <?php if($role==='admin'): ?>
                <a href="upload_research.php" class="load-btn <?php echo $currentPage === 'upload_research.php' ? 'active' : ''; ?>">
                    ⬆️ Upload Research
                </a>
                
                <a href="adminpanel.php" class="load-btn <?php echo $currentPage === 'adminpanel.php' ? 'active' : ''; ?>">
                    🛡️ Admin Panel
                </a>
                
                <a href="create_admin.php" class="load-btn <?php echo $currentPage === 'create_admin.php' ? 'active' : ''; ?>">
                    👑 Create Admin
                </a>
            <?php endif; ?>
            
            <a href="all_researches.php" class="load-btn <?php echo $currentPage === 'all_researches.php' ? 'active' : ''; ?>">
                📚 All Researches
            </a>
            
            <a href="edit_profile.php" class="load-btn <?php echo $currentPage === 'edit_profile.php' ? 'active' : ''; ?>">
                ✨ Edit Profile
            </a>
            
            <a href="about.php" class="load-btn <?php echo $currentPage === 'about.php' ? 'active' : ''; ?>">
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
                        <h2 class="main-heading">Admin Panel</h2>
                        <p class="text-lg mt-2">Welcome back, <span class="font-semibold" style="color: var(--primary-color);"><?php echo htmlspecialchars($name); ?></span></p>
                        <p class="text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role)); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <?php if (isset($_GET['success']) && $_GET['success'] == 'deleted'): ?>
        <div class="alert alert-success">
            ✅ Research deleted successfully!
        </div>
        <?php endif; ?>

        <div class="mb-12">
            <div class="flex justify-between items-center mb-8">
                <h3 class="main-heading">🛡️ Manage Researches</h3>
                <div class="text-sm">
                    Total: <?php echo count($researches); ?> research papers
                </div>
            </div>
            
            <div class="table-container">
                <div class="table-header">
                    Research Management
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Strand</th>
                                <th>Year</th>
                                <th>Upload Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (count($researches) > 0): ?>
                                <?php foreach($researches as $row): ?>
                                <tr class="border-b" style="border-color: var(--border-color);">
                                    <td><?php echo $row['id']; ?></td>
                                    <td>
                                        <div class="font-medium"><?php echo htmlspecialchars($row['title']); ?></div>
                                        <?php if (!empty($row['abstract'])): ?>
                                        <div class="text-sm mt-1" style="color: var(--text-secondary);">
                                            <?php echo substr(htmlspecialchars($row['abstract']), 0, 80); ?>...
                                        </div>
                                        <?php endif; ?>
                                    </td>
                                    <td><?php echo htmlspecialchars($row['author_name'] ?? 'Unknown'); ?></td>
                                    <td>
                                        <span class="badge badge-purple">
                                            <?php echo htmlspecialchars($row['strand'] ?? 'N/A'); ?>
                                        </span>
                                    </td>
                                    <td>
                                        <span class="badge badge-yellow">
                                            <?php echo $row['year']; ?>
                                        </span>
                                    </td>
                                    <td><?php echo formatDate($row['uploaded_at']); ?></td>
                                    <td>
                                        <div class="flex gap-2">
                                            <?php if (!empty($row['pdf_path']) && file_exists($row['pdf_path'])): ?>
                                            <a href="<?php echo $row['pdf_path']; ?>" 
                                               target="_blank"
                                               class="btn-action px-3 py-1 rounded-lg font-medium text-sm cursor-pointer no-underline">
                                                👁️ View
                                            </a>
                                            <a href="<?php echo $row['pdf_path']; ?>" 
                                               download
                                               class="btn-action px-3 py-1 rounded-lg font-medium text-sm cursor-pointer no-underline">
                                                📥 Download
                                            </a>
                                            <?php endif; ?>
                                            <button onclick="if(confirm('Are you sure you want to delete this research?')) window.location.href='adminpanel.php?delete=<?php echo $row['id']; ?>'" 
                                                    class="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border border-red-300 dark:border-red-700 rounded-lg font-medium text-sm cursor-pointer">
                                                🗑️ Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            <?php else: ?>
                                <tr>
                                    <td colspan="7" class="text-center p-8">
                                        <div class="text-5xl mb-4">📭</div>
                                        <p class="text-xl font-medium" style="color: var(--text-secondary);">No research papers found</p>
                                        <p class="mt-2" style="color: var(--text-secondary);">Upload some research papers to get started</p>
                                    </td>
                                </tr>
                            <?php endif; ?>
                        </tbody>
                    </table>
                </div>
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

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});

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

// Force text color updates on load
document.addEventListener('DOMContentLoaded', function() {
    // Apply text colors
    document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
        el.style.color = '';
    });
});

// Handle Escape key for sidebar
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    }
});
</script>
</body>
</html>