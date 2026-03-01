<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

$pageTitle = 'All Researches';

// Get current user info from session
$user_id = $_SESSION['user_id'];
$user = $conn->query("SELECT * FROM users WHERE id = $user_id")->fetch_assoc();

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

// Filter parameters
$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$strand = isset($_GET['strand']) ? trim($_GET['strand']) : '';
$currentPage = isset($_GET['page']) ? max(1, intval($_GET['page'])) : 1;
$perPage = 10;

// Build the query with filters
$whereConditions = [];
$queryParams = [];
$paramTypes = '';

// Search filter
if (!empty($search)) {
    $searchTerm = "%" . $search . "%";
    $whereConditions[] = "(r.title LIKE ? OR r.authors LIKE ? OR r.abstract LIKE ? OR 
                          u.first_name LIKE ? OR u.middle_name LIKE ? OR u.last_name LIKE ? OR 
                          CONCAT(u.first_name, ' ', u.last_name) LIKE ? OR 
                          CONCAT(u.first_name, ' ', u.middle_name, ' ', u.last_name) LIKE ?)";
    $queryParams = array_merge($queryParams, [$searchTerm, $searchTerm, $searchTerm, 
                                              $searchTerm, $searchTerm, $searchTerm,
                                              $searchTerm, $searchTerm]);
    $paramTypes .= str_repeat('s', count($queryParams));
}

// Strand filter
if (!empty($strand)) {
    $whereConditions[] = "r.strand = ?";
    $queryParams[] = $strand;
    $paramTypes .= 's';
}

// Build WHERE clause
$whereClause = '';
if (!empty($whereConditions)) {
    $whereClause = ' WHERE ' . implode(' AND ', $whereConditions);
}

// Get total count for pagination
$countQuery = "SELECT COUNT(*) as total FROM researches r JOIN users u ON r.user_id = u.id" . $whereClause;

if (empty($queryParams)) {
    $countResult = $conn->query($countQuery);
    $totalResearches = $countResult ? $countResult->fetch_assoc()['total'] : 0;
} else {
    $stmt = $conn->prepare($countQuery);
    $stmt->bind_param($paramTypes, ...$queryParams);
    $stmt->execute();
    $result = $stmt->get_result();
    $totalResearches = $result->fetch_assoc()['total'];
    $stmt->close();
}

// Calculate pagination
$totalPages = ceil($totalResearches / $perPage);
$offset = ($currentPage - 1) * $perPage;

// Get researches with pagination - use full name from first_name, middle_name, last_name
$query = "
    SELECT r.*, 
           CONCAT(
               u.first_name, 
               ' ', 
               CASE WHEN u.middle_name IS NOT NULL AND u.middle_name != '' 
                    THEN CONCAT(u.middle_name, ' ') 
                    ELSE '' 
               END,
               u.last_name
           ) as uploader 
    FROM researches r 
    JOIN users u ON r.user_id = u.id" . $whereClause . "
    ORDER BY r.uploaded_at DESC
    LIMIT ? OFFSET ?
";

// Prepare and execute query
$stmt = $conn->prepare($query);

if (!empty($queryParams)) {
    // Has filters
    $queryParams[] = $perPage;
    $queryParams[] = $offset;
    $paramTypes .= 'ii';
    $stmt->bind_param($paramTypes, ...$queryParams);
} else {
    // No filters, only pagination
    $stmt->bind_param("ii", $perPage, $offset);
}

$stmt->execute();
$all_researches = $stmt->get_result();

$currentPageFile = 'all_researches.php';
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light dark">
    <title>ResearchVault — <?php echo $pageTitle; ?></title>
    <script src="https://cdn.tailwindcss.com"></script>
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
    #themeToggle {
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

    #themeToggle:hover {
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

    /* Modal Filter Section */
    .modal-filter-section {
        background: var(--hover-color) !important;
        border: 1px solid var(--border-color) !important;
        border-radius: 12px;
        padding: 1.5rem;
        margin-bottom: 1.5rem;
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

    .btn-gradient {
        background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow));
        color: white !important;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 0.95rem;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }

    .btn-gradient:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(124, 58, 237, 0.4);
    }

    /* Research Items */
    .modal-research-list {
        max-height: 60vh;
        overflow-y: auto;
    }

    .modal-research-item {
        background: var(--card-bg) !important;
        border: 1px solid var(--border-color) !important;
        border-radius: 12px;
        padding: 1.5rem;
        margin-bottom: 1rem;
        transition: all 0.3s ease;
    }

    .modal-research-item:hover {
        background: var(--hover-color) !important;
        border-color: var(--primary-color) !important;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px var(--shadow-color);
    }

    .modal-research-item h4 {
        color: var(--text-primary) !important;
        font-weight: 600;
        font-size: 1.125rem;
        margin-bottom: 0.75rem;
    }

    .modal-research-item p {
        color: var(--text-secondary) !important;
        font-size: 0.875rem;
        line-height: 1.5;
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

    /* Pagination */
    .pagination {
        display: flex;
        justify-content: center;
        gap: 0.5rem;
        margin-top: 1.5rem;
        padding-top: 1rem;
        border-top: 1px solid var(--border-color) !important;
    }

    .page-btn {
        padding: 0.5rem 1rem;
        border: 1px solid var(--border-color) !important;
        background: var(--card-bg) !important;
        color: var(--text-primary) !important;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 500;
        text-decoration: none;
        display: inline-block;
    }

    .page-btn:hover {
        background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow)) !important;
        color: white !important;
        border-color: transparent !important;
        transform: translateY(-2px);
    }

    .page-btn.active {
        background: linear-gradient(135deg, var(--primary-purple), var(--accent-yellow)) !important;
        color: white !important;
        border-color: transparent !important;
    }

    /* Line clamp utility */
    .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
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
            <a href="dashboard.php" class="load-btn <?php echo $currentPageFile === 'dashboard.php' ? 'active' : ''; ?>">
                🏠 Dashboard
            </a>
            
            <?php if($role==='admin'): ?>
                <a href="upload_research.php" class="load-btn <?php echo $currentPageFile === 'upload_research.php' ? 'active' : ''; ?>">
                    ⬆️ Upload Research
                </a>
                
                <a href="adminpanel.php" class="load-btn <?php echo $currentPageFile === 'adminpanel.php' ? 'active' : ''; ?>">
                    🛡️ Admin Panel
                </a>
                
                <a href="create_admin.php" class="load-btn <?php echo $currentPageFile === 'create_admin.php' ? 'active' : ''; ?>">
                    👑 Create Admin
                </a>
            <?php endif; ?>
            
            <a href="all_researches.php" class="load-btn <?php echo $currentPageFile === 'all_researches.php' ? 'active' : ''; ?>">
                📚 All Researches
            </a>
            
            <a href="edit_profile.php" class="load-btn <?php echo $currentPageFile === 'edit_profile.php' ? 'active' : ''; ?>">
                ✨ Edit Profile
            </a>
            
            <a href="about.php" class="load-btn <?php echo $currentPageFile === 'about.php' ? 'active' : ''; ?>">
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
                            <img src="<?= htmlspecialchars($profilePic); ?>" 
                                 alt="Profile Picture" 
                                 class="w-full h-full object-cover profile-pic-img">
                        </div>
                    </div>
                    <div>
                        <h2 class="main-heading">Research Library</h2>
                        <p class="text-lg mt-2">Welcome back, <span class="font-semibold" style="color: var(--primary-color);"><?php echo htmlspecialchars($name); ?></span></p>
                        <p class="text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role)); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <div class="mb-12">
            <!-- Filter Section -->
            <div class="modal-filter-section mb-6">
                <form id="filterForm" method="GET" action="all_researches.php" class="space-y-4">
                    <div class="flex flex-col md:flex-row gap-3">
                        <select name="strand" id="strandFilter" class="form-input flex-1">
                            <option value="">🎓 All Strands</option>
                            <?php
                            // Get unique strands from database
                            $strandsQuery = $conn->query("SELECT DISTINCT strand FROM researches WHERE strand IS NOT NULL AND strand != '' ORDER BY strand");
                            while ($strandRow = $strandsQuery->fetch_assoc()):
                            ?>
                                <option value="<?php echo htmlspecialchars($strandRow['strand']); ?>" 
                                    <?php echo ($strand == $strandRow['strand']) ? 'selected' : ''; ?>>
                                    <?php echo htmlspecialchars($strandRow['strand']); ?>
                                </option>
                            <?php endwhile; ?>
                        </select>
                        <input type="text" name="search" id="searchInput" value="<?php echo htmlspecialchars($search); ?>" 
                               placeholder="🔍 Search by title, author, abstract..." class="form-input flex-1">
                        <button type="button" id="clearFilters" class="btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 no-underline">
                            🔄 Clear
                        </button>
                    </div>
                </form>
            </div>

            <!-- Research List -->
            <div id="researchList" class="modal-research-list space-y-4">
                <?php if ($all_researches && $all_researches->num_rows > 0): ?>
                    <?php while($r = $all_researches->fetch_assoc()): 
                        $pdfPath = 'uploads/' . basename($r['pdf_path']);
                    ?>
                    <div class="modal-research-item">
                        <div class="flex flex-col md:flex-row gap-4">
                            <div class="flex-1">
                                <!-- Add this badge in the flex-wrap gap-2 div: -->
<span class="badge" style="background: rgba(34, 197, 94, 0.15); color: #22c55e; border-color: rgba(34, 197, 94, 0.3);">
    🔑 <?php echo substr($r['doi'], 0, 15) . '...'; ?>
</span>
                                <h4><?php echo htmlspecialchars($r['title']); ?></h4>
                               <div class="flex flex-wrap gap-2 mb-2">
    <span class="badge badge-purple">
        🎓 <?php echo htmlspecialchars($r['strand']); ?>
    </span>
    <?php if (!empty($r['uploaded_at'])): ?>
    <span class="badge badge-yellow">
        📅 Uploaded: <?php echo formatDate($r['uploaded_at']); ?>
    </span>
    <?php endif; ?>
    
    <?php if (!empty($r['year'])): ?>
    <span class="badge" style="background: rgba(59, 130, 246, 0.15); color: #3b82f6; border-color: rgba(59, 130, 246, 0.3);">
        📅 Year: <?php echo htmlspecialchars($r['year']); ?>
    </span>
    <?php endif; ?>
    
    <?php if (!empty($r['date_published'])): ?>
    <span class="badge" style="background: rgba(16, 185, 129, 0.15); color: #10b981; border-color: rgba(16, 185, 129, 0.3);">
        📅 Published: <?php echo htmlspecialchars($r['date_published']); ?>
    </span>
    <?php endif; ?>
</div>
                                <p class="mb-1">
                                    <span style="color: var(--primary-color);">👤</span> <?php echo htmlspecialchars($r['uploader']); ?>
                                </p>
                                <?php if (!empty($r['authors'])): ?>
                                <p>
                                    <span style="color: var(--primary-color);">✍️</span> <?php echo htmlspecialchars($r['authors']); ?>
                                </p>
                                <?php endif; ?>
                                <?php if (!empty($r['abstract'])): ?>
                                <p class="mt-2 line-clamp-2">
                                    <?php echo htmlspecialchars(substr($r['abstract'], 0, 150)) . '...'; ?>
                                </p>
                                <?php endif; ?>
                            </div>
                            <div class="flex md:flex-col gap-2">
                               <a href="research.php?doi=<?php echo urlencode($r['doi']); ?>" 
   class="btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline">
    👁️ View
</a>
                                <?php if (!empty($r['pdf_path']) && file_exists($pdfPath)): ?>
                                <a href="<?php echo htmlspecialchars($pdfPath); ?>" download 
                                   class="btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline">
                                    📥 Download
                                </a>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                    <?php endwhile; ?>
                <?php else: ?>
                <div class="text-center py-8" style="color: var(--text-secondary);">
                    <div class="text-5xl mb-4">📭</div>
                    <p>No research papers found</p>
                    <?php if (!empty($search) || !empty($strand)): ?>
                        <p class="mt-2">Try adjusting your search filters</p>
                    <?php endif; ?>
                </div>
                <?php endif; ?>
            </div>

            <!-- Pagination -->
            <?php if ($totalPages > 1): ?>
            <div class="pagination mt-8">
                <?php 
                // Show first page button
                if ($currentPage > 1): 
                    $queryParams = [];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = 1;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-btn">
                        « First
                    </a>
                <?php endif; ?>
                
                <?php if ($currentPage > 1): 
                    $queryParams = [];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $currentPage - 1;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-btn">
                        ‹ Prev
                    </a>
                <?php endif; ?>
                
                <?php 
                // Show page numbers
                $maxPagesToShow = 5;
                $startPage = max(1, $currentPage - floor($maxPagesToShow / 2));
                $endPage = min($totalPages, $startPage + $maxPagesToShow - 1);
                
                // Adjust start page if we're near the end
                if ($endPage - $startPage + 1 < $maxPagesToShow) {
                    $startPage = max(1, $endPage - $maxPagesToShow + 1);
                }
                
                for ($p = $startPage; $p <= $endPage; $p++): 
                    $queryParams = [];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $p;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" 
                       class="page-btn <?php echo $p == $currentPage ? 'active' : ''; ?>">
                        <?php echo $p; ?>
                    </a>
                <?php endfor; ?>
                
                <?php if ($currentPage < $totalPages): 
                    $queryParams = [];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $currentPage + 1;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-btn">
                        Next ›
                    </a>
                <?php endif; ?>
                
                <?php if ($currentPage < $totalPages): 
                    $queryParams = [];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $totalPages;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-btn">
                        Last »
                    </a>
                <?php endif; ?>
            </div>
            <?php endif; ?>
            
            <div class="text-center mt-6 text-sm" style="color: var(--text-secondary);">
                Showing <?php echo ($currentPage - 1) * $perPage + 1; ?> to <?php echo min($currentPage * $perPage, $totalResearches); ?> of <?php echo $totalResearches; ?> research papers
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

// Force text color updates on initial load
document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
    el.style.color = '';
});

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

// Handle Escape key for sidebar
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    }
});

// ========== AUTOMATIC FILTER FUNCTIONALITY ==========
const filterForm = document.getElementById('filterForm');
const searchInput = document.getElementById('searchInput');
const strandFilter = document.getElementById('strandFilter');
const clearFiltersBtn = document.getElementById('clearFilters');

// Function to debounce the search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Function to submit the form automatically
function submitFilterForm() {
    // Remove page parameter when filtering (go back to page 1)
    const url = new URL(window.location);
    const params = new URLSearchParams(url.search);
    
    // Update or add search and strand parameters
    if (searchInput.value.trim()) {
        params.set('search', searchInput.value.trim());
    } else {
        params.delete('search');
    }
    
    if (strandFilter.value) {
        params.set('strand', strandFilter.value);
    } else {
        params.delete('strand');
    }
    
    // Remove page parameter to go back to page 1
    params.delete('page');
    
    // Navigate to the new URL
    window.location.href = 'all_researches.php?' + params.toString();
}

// Event listeners for automatic filtering
if (strandFilter) {
    strandFilter.addEventListener('change', submitFilterForm);
}

if (searchInput) {
    searchInput.addEventListener('input', debounce(submitFilterForm, 500));
}

// Clear filters functionality
if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', function() {
        // Clear the form inputs
        searchInput.value = '';
        strandFilter.value = '';
        
        // Submit the form to go back to all researches without filters
        window.location.href = 'all_researches.php';
    });
}

// Keyboard shortcuts for filters
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + F to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Escape to clear search if focused
    if (e.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.value = '';
        submitFilterForm();
    }
});

// Force text color updates on load
document.addEventListener('DOMContentLoaded', function() {
    // Apply text colors
    document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
        el.style.color = '';
    });
    
    // Focus search input if there's a search parameter
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('search')) {
        searchInput.focus();
        // Move cursor to end of text
        searchInput.selectionStart = searchInput.selectionEnd = searchInput.value.length;
    }
});
</script>
</body>
</html>