<?php
require_once 'includes/search_utils.php';
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

// Check if teacher ID is provided
if (!isset($_GET['id']) || empty($_GET['id'])) {
    header("Location: dashboard.php");
    exit();
}

$teacher_id = (int)$_GET['id'];

// Get current user info from session
$user_id = (int)$_SESSION['user_id'];
$userStmt = $conn->prepare("SELECT role, first_name, middle_name, last_name, profile_pic FROM users WHERE id = ? LIMIT 1");
$userStmt->bind_param('i', $user_id);
$userStmt->execute();
$user = $userStmt->get_result()->fetch_assoc();
$userStmt->close();
$profilePic = !empty($user['profile_pic']) && file_exists('uploads/' . $user['profile_pic']) 
    ? 'uploads/' . $user['profile_pic'] 
    : 'uploads/default.png';
    
// Form full name from separate fields
$first_name = $user['first_name'] ?? '';
$middle_name = $user['middle_name'] ?? '';
$last_name = $user['last_name'] ?? '';
$name = trim("$first_name " . (!empty($middle_name) ? "$middle_name " : "") . $last_name);

$role = $user['role'];

// Get teacher info
$teacherStmt = $conn->prepare("SELECT id, role, email, lrn, strand, first_name, middle_name, last_name, profile_pic FROM users WHERE id = ? LIMIT 1");
$teacherStmt->bind_param('i', $teacher_id);
$teacherStmt->execute();
$teacher = $teacherStmt->get_result()->fetch_assoc();
$teacherStmt->close();
if (!$teacher) {
    die("Teacher not found.");
}

// Form teacher's full name
$teacher_first_name = $teacher['first_name'] ?? '';
$teacher_middle_name = $teacher['middle_name'] ?? '';
$teacher_last_name = $teacher['last_name'] ?? '';
$teacher_name = trim("$teacher_first_name " . (!empty($teacher_middle_name) ? "$teacher_middle_name " : "") . $teacher_last_name);

$teacherProfilePic = !empty($teacher['profile_pic']) && file_exists('uploads/' . $teacher['profile_pic']) 
    ? 'uploads/' . $teacher['profile_pic'] 
    : 'uploads/default.png';

// Get teacher's upload count
$countStmt = $conn->prepare("SELECT COUNT(*) AS total FROM researches WHERE user_id = ?");
$countStmt->bind_param('i', $teacher_id);
$countStmt->execute();
$uploadCount = (int)($countStmt->get_result()->fetch_assoc()['total'] ?? 0);
$countStmt->close();

// Filter parameters
$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$searchCorrection = rv_search_correct_query($conn, $search, false);
$searchForQuery = (string)$searchCorrection['corrected'];
$strand = isset($_GET['strand']) ? trim($_GET['strand']) : '';
$currentPage = isset($_GET['page']) ? max(1, intval($_GET['page'])) : 1;
$perPage = 9;

// Build the query with filters
$whereConditions = ["r.user_id = ?"];
$queryParams = [$teacher_id];
$paramTypes = 'i';

// Search filter
if (!empty($search)) {
    $searchTerm = "%" . $searchForQuery . "%";
    $whereConditions[] = "(r.title LIKE ? OR r.authors LIKE ? OR r.abstract LIKE ?)";
    $queryParams = array_merge($queryParams, [$searchTerm, $searchTerm, $searchTerm]);
    $paramTypes .= 'sss';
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
$countQuery = "SELECT COUNT(*) as total FROM researches r" . $whereClause;

$stmt = $conn->prepare($countQuery);
$stmt->bind_param($paramTypes, ...$queryParams);
$stmt->execute();
$result = $stmt->get_result();
$totalResearches = $result->fetch_assoc()['total'];
$stmt->close();

// Calculate pagination
$totalPages = ceil($totalResearches / $perPage);
$offset = ($currentPage - 1) * $perPage;

// Get researches with pagination
$query = "
    SELECT r.*
    FROM researches r" . $whereClause . "
    ORDER BY r.uploaded_at DESC
    LIMIT ? OFFSET ?
";

// Prepare and execute query
$stmt = $conn->prepare($query);

// Add pagination parameters
$queryParams[] = $perPage;
$queryParams[] = $offset;
$paramTypes .= 'ii';

$stmt->bind_param($paramTypes, ...$queryParams);
$stmt->execute();
$all_researches = $stmt->get_result();

// Get available strands for this teacher
$strandsQuery = $conn->query("
    SELECT DISTINCT strand 
    FROM researches 
    WHERE user_id = $teacher_id 
    AND strand IS NOT NULL 
    AND strand != '' 
    ORDER BY strand
");
?>

<!DOCTYPE html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Teacher Profile - <?php echo htmlspecialchars($teacher_name); ?></title>
    <link rel="stylesheet" href="css/styles.css">
    <style>
        :root {
            /* Light theme variables */
            --primary-color: #8b5cf6;
            --primary-light: #a78bfa;
            --primary-dark: #7c3aed;
            --secondary-color: #7c3aed;
            --accent-color: #f59e0b;
            --accent-light: #fbbf24;
            --text-primary: #1f2937;
            --text-secondary: #6b7280;
            --bg-primary: #ffffff;
            --bg-secondary: #f9fafb;
            --bg-card: #ffffff;
            --bg-input: #ffffff;
            --border-color: #e5e7eb;
            --border-light: #f3f4f6;
            --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            --shadow-lg: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
            --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        [data-theme="dark"] {
            /* Dark theme variables */
            --primary-color: #a78bfa;
            --primary-light: #c4b5fd;
            --primary-dark: #8b5cf6;
            --secondary-color: #8b5cf6;
            --accent-color: #fbbf24;
            --accent-light: #fcd34d;
            --text-primary: #f3f4f6;
            --text-secondary: #d1d5db;
            --bg-primary: #111827;
            --bg-secondary: #1f2937;
            --bg-card: #1f2937;
            --bg-input: #374151;
            --border-color: #4b5563;
            --border-light: #374151;
            --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
            --shadow-lg: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
        }
        
        * {
    box-sizing: border-box;
        }
        
        body {
            background-color: var(--bg-secondary);
            color: var(--text-primary);
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            margin: 0;
            padding: 0;
            min-height: 100vh;
        }
        
        .teacher-profile-container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 20px;
        }
        
        /* Header Navigation */
        .header-nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem 0;
            margin-bottom: 2rem;
            border-bottom: 2px solid var(--border-color);
        }
        
        .nav-left {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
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
        .back-btn {
            background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .back-btn:hover {
            background: linear-gradient(135deg, var(--primary-light), var(--primary-color));
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }
        
        .page-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--primary-color);
            margin: 0;
        }
        
        .user-info {
            color: var(--text-secondary);
            font-size: 0.9rem;
        }
        
        .user-info strong {
            color: var(--primary-color);
        }
        
        /* Teacher Info Card */
        .teacher-info-card {
            background: var(--bg-card);
            border-radius: 16px;
            padding: 2rem;
            margin-bottom: 2rem;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
            transition: var(--transition);
        }
        
        .teacher-info-card:hover {
            box-shadow: var(--shadow-lg);
            border-color: var(--primary-light);
        }
        
        .teacher-header {
            display: flex;
            align-items: center;
            gap: 2rem;
            margin-bottom: 1.5rem;
        }
        
        .teacher-avatar {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            overflow: hidden;
            border: 4px solid var(--primary-color);
            flex-shrink: 0;
            box-shadow: 0 0 0 4px var(--bg-card), 0 0 0 6px var(--primary-light);
        }
        
        .teacher-avatar img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .teacher-details {
            flex: 1;
        }
        
        .teacher-name {
            font-size: 2rem;
            font-weight: 700;
            margin: 0 0 0.5rem 0;
            color: var(--text-primary);
        }
        
        .teacher-stats {
            display: flex;
            gap: 1rem;
            margin: 1rem 0;
            flex-wrap: wrap;
        }
        
        .stat-badge {
            background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
            color: white;
            padding: 8px 16px;
            border-radius: 50px;
            font-size: 0.9rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .teacher-contact {
            color: var(--text-secondary);
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 0.5rem;
            padding: 8px 12px;
            background: var(--bg-secondary);
            border-radius: 8px;
            border: 1px solid var(--border-light);
        }
        
        .teacher-summary {
            color: var(--text-secondary);
            padding: 1rem;
            background: var(--bg-secondary);
            border-radius: 8px;
            border: 1px solid var(--border-light);
            margin-top: 1rem;
        }
        
        /* Filter Section */
        .filter-section {
            background: var(--bg-card);
            border-radius: 12px;
            padding: 1.5rem;
            margin-bottom: 2rem;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
        }
        
        .filter-grid {
            display: grid;
            grid-template-columns: 1fr 1fr auto auto;
            gap: 1rem;
            align-items: end;
        }
        
        @media (max-width: 768px) {
            .filter-grid {
                grid-template-columns: 1fr;
            }
        }
        
        .filter-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .filter-label {
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--text-secondary);
        }
        
        .filter-input, .filter-select {
            padding: 12px;
            border: 2px solid var(--border-color);
            border-radius: 8px;
            background: var(--bg-input);
            color: var(--text-primary);
            font-size: 1rem;
            transition: var(--transition);
        }
        
        .filter-input:focus, .filter-select:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
        }
        
        .filter-input::placeholder {
            color: var(--text-secondary);
            opacity: 0.7;
        }
        
        .filter-btn {
            background: linear-gradient(135deg, var(--accent-color), #f59e0b);
            color: var(--text-primary);
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .filter-btn:hover {
            background: linear-gradient(135deg, var(--accent-light), var(--accent-color));
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
        }
        
        .clear-btn {
            background: var(--bg-input);
            color: var(--text-secondary);
            border: 2px solid var(--border-color);
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        
        .clear-btn:hover {
            background: var(--bg-secondary);
            color: var(--text-primary);
            border-color: var(--accent-color);
        }
        
        /* Research Grid */
        .research-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        
        @media (max-width: 768px) {
            .research-grid {
                grid-template-columns: 1fr;
            }
        }
        
        .research-card {
            background: var(--bg-card);
            border-radius: 12px;
            padding: 1.5rem;
            border: 1px solid var(--border-color);
            transition: var(--transition);
            box-shadow: var(--shadow);
            display: flex;
            flex-direction: column;
        }
        
        .research-card:hover {
            transform: translateY(-4px);
            box-shadow: var(--shadow-lg);
            border-color: var(--primary-color);
        }
        
        .research-header {
            margin-bottom: 1rem;
        }
        
        .research-title {
            font-size: 1.2rem;
            font-weight: 700;
            margin: 0 0 0.5rem 0;
            color: var(--text-primary);
            line-height: 1.4;
        }
        
        .research-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1rem;
        }
        
        .meta-badge {
            padding: 4px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            transition: var(--transition);
        }
        
        .badge-strand {
            background: rgba(139, 92, 246, 0.15);
            color: var(--primary-color);
            border: 1px solid rgba(139, 92, 246, 0.3);
        }
        
        .badge-year {
            background: rgba(245, 158, 11, 0.15);
            color: var(--accent-color);
            border: 1px solid rgba(245, 158, 11, 0.3);
        }
        
        .badge-date {
            background: rgba(59, 130, 246, 0.15);
            color: #3b82f6;
            border: 1px solid rgba(59, 130, 246, 0.3);
        }
        
        .research-authors {
            color: var(--text-secondary);
            font-size: 0.95rem;
            margin: 0.5rem 0;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 8px 12px;
            background: var(--bg-secondary);
            border-radius: 8px;
            border: 1px solid var(--border-light);
        }
        
        .research-abstract {
            color: var(--text-secondary);
            font-size: 0.95rem;
            line-height: 1.5;
            margin: 1rem 0;
            flex: 1;
            padding: 8px 12px;
            background: var(--bg-secondary);
            border-radius: 8px;
            border: 1px solid var(--border-light);
        }
        
        .research-actions {
            display: flex;
            gap: 0.75rem;
            margin-top: auto;
            padding-top: 1rem;
            border-top: 1px solid var(--border-color);
        }
        
        .action-btn {
            flex: 1;
            padding: 10px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 0.9rem;
            text-align: center;
            text-decoration: none;
            transition: var(--transition);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .btn-view {
            background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
            color: white;
            border: none;
        }
        
        .btn-view:hover {
            background: linear-gradient(135deg, var(--primary-light), var(--primary-color));
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }
        
        .btn-download {
            background: var(--bg-input);
            color: var(--primary-color);
            border: 2px solid var(--primary-color);
        }
        
        .btn-download:hover {
            background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
            color: white;
            border-color: var(--primary-color);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }
        
        /* Empty State */
        .empty-state {
            text-align: center;
            padding: 4rem 2rem;
            background: var(--bg-card);
            border-radius: 12px;
            border: 2px dashed var(--border-color);
            margin: 2rem 0;
        }
        
        .empty-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
            opacity: 0.5;
            color: var(--text-secondary);
        }
        
        .empty-title {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: var(--text-primary);
        }
        
        .empty-description {
            color: var(--text-secondary);
            max-width: 400px;
            margin: 0 auto;
        }
        
        /* Pagination */
        .pagination {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 0.5rem;
            margin: 3rem 0;
            flex-wrap: wrap;
        }
        
        .page-link {
            padding: 8px 16px;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            background: var(--bg-card);
            color: var(--text-primary);
            text-decoration: none;
            font-weight: 600;
            transition: var(--transition);
            min-width: 44px;
            text-align: center;
        }
        
        .page-link:hover:not(.active) {
            background: var(--bg-secondary);
            border-color: var(--primary-color);
            color: var(--primary-color);
        }
        
        .page-link.active {
            background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
            color: white;
            border-color: var(--primary-color);
            box-shadow: 0 2px 4px rgba(139, 92, 246, 0.3);
        }
        
        .page-info {
            text-align: center;
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin-top: 1rem;
            padding: 1rem;
            background: var(--bg-card);
            border-radius: 8px;
            border: 1px solid var(--border-color);
        }
        
        /* Responsive */
        @media (max-width: 640px) {
            .teacher-header {
                flex-direction: column;
                text-align: center;
                gap: 1rem;
            }
            
            .teacher-stats {
                justify-content: center;
            }
            
            .filter-grid {
                grid-template-columns: 1fr;
            }
            
            .header-nav {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
            }
            
            .nav-left {
                flex-direction: column;
            }
        }
        
        /* Loading animation */
        .loading-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid var(--border-color);
            border-top-color: var(--primary-color);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        /* Focus styles for accessibility */
        *:focus {
            outline: 2px solid var(--primary-color);
            outline-offset: 2px;
        }
        
        *:focus:not(.focus-visible) {
            outline: none;
        }

        .teacher-avatar-image {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
            background: var(--hover-color);
        }
    </style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head>
<body>
    <div class="teacher-profile-container">
        <!-- Header Navigation -->
        <div class="header-nav">
            <div class="nav-left">
                <a href="dashboard.php" class="back-btn">
                    ← Back to Dashboard
                </a>
                <h1 class="page-title">Teacher Profile</h1>
            </div>
            <div class="nav-right">
                <div class="flex items-center gap-4">
                    <div class="user-info">
                        Logged in as: <strong><?php echo htmlspecialchars($name); ?></strong>
                    </div>
                    <button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">
                        🌙
                    </button>
                </div>
            </div>
        </div>

        <!-- Teacher Info Card -->
        <div class="teacher-info-card">
            <div class="teacher-header">
                <div class="teacher-avatar">
                    <img src="<?= htmlspecialchars($teacherProfilePic); ?>" 
                         alt="<?= htmlspecialchars($teacher_name); ?>"
                         onerror="this.src='uploads/default.png'">
                </div>
                <div class="teacher-details">
                    <h2 class="teacher-name"><?php echo htmlspecialchars($teacher_name); ?></h2>
                    <div class="teacher-stats">
                        <span class="stat-badge">
                            📚 <?php echo $uploadCount; ?> Research Papers
                        </span>
                        <span class="stat-badge">
                            👨‍🏫 <?php echo htmlspecialchars(ucfirst($teacher['role'])); ?>
                        </span>
                        <?php if (!empty($teacher['strand'])): ?>
                        <span class="stat-badge">
                            🎓 <?php echo htmlspecialchars($teacher['strand']); ?>
                        </span>
                        <?php endif; ?>
                    </div>
                    <?php if (!empty($teacher['email'])): ?>
                        <div class="teacher-contact">
                            <span>📧</span>
                            <span><?php echo htmlspecialchars($teacher['email']); ?></span>
                        </div>
                    <?php endif; ?>
                    <?php if (!empty($teacher['lrn'])): ?>
                        <div class="teacher-contact">
                            <span>🏫</span>
                            <span>LRN: <?php echo htmlspecialchars($teacher['lrn']); ?></span>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
            
            <div class="teacher-summary">
                <p>
                    This teacher has contributed <?php echo $uploadCount; ?> research paper<?php echo $uploadCount !== 1 ? 's' : ''; ?> 
                    to the collection. Below you can browse and filter their publications.
                </p>
            </div>
        </div>

        <!-- Filter Section -->
        <div class="filter-section">
            <form id="filterForm" method="GET" action="">
                <input type="hidden" name="id" value="<?php echo $teacher_id; ?>">
                <div class="filter-grid">
                    <div class="filter-group">
                        <label for="strandFilter" class="filter-label">Filter by Strand</label>
                        <select name="strand" id="strandFilter" class="filter-select">
                            <option value="">🎓 All Strands</option>
                            <?php
                            $strandsQuery->data_seek(0); // Reset pointer
                            while ($strandRow = $strandsQuery->fetch_assoc()):
                            ?>
                                <option value="<?php echo htmlspecialchars($strandRow['strand']); ?>" 
                                    <?php echo ($strand == $strandRow['strand']) ? 'selected' : ''; ?>>
                                    <?php echo htmlspecialchars($strandRow['strand']); ?>
                                </option>
                            <?php endwhile; ?>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label for="searchInput" class="filter-label">Search Research</label>
                        <input type="text" 
                               name="search" 
                               id="searchInput" 
                               value="<?php echo htmlspecialchars($search); ?>" 
                               placeholder="Search by title, author, or abstract..." 
                               class="filter-input">
                    </div>
                    
                    <div class="filter-group">
                        <button type="submit" class="filter-btn">
                            🔍 Search
                        </button>
                    </div>
                    
                    <div class="filter-group">
                        <button type="button" id="clearFilters" class="clear-btn">
                            🔄 Clear
                        </button>
                    </div>
                </div>
            </form>
        </div>

        <!-- Research Grid -->
        <?php if ($all_researches && $all_researches->num_rows > 0): ?>
            <div class="research-grid">
                <?php while($r = $all_researches->fetch_assoc()): 
                    $pdfPath = $r['pdf_path'];
                    $abstract = htmlspecialchars($r['abstract']);
                    $shortAbstract = strlen($abstract) > 150 ? substr($abstract, 0, 150) . '...' : $abstract;
                ?>
                <div class="research-card">
                    <div class="research-header">
                        <h3 class="research-title"><?php echo htmlspecialchars($r['title']); ?></h3>
                        <div class="research-meta">
                            <?php if (!empty($r['strand'])): ?>
                            <span class="meta-badge badge-strand">
                                🎓 <?php echo htmlspecialchars($r['strand']); ?>
                            </span>
                            <?php endif; ?>
                            <span class="meta-badge badge-year">
                                📅 Year: <?php echo $r['year']; ?>
                            </span>
                            <span class="meta-badge badge-date">
                                📆 <?php echo formatDate($r['uploaded_at']); ?>
                            </span>
                        </div>
                    </div>
                    
                    <?php if (!empty($r['authors'])): ?>
                    <div class="research-authors">
                        <span>✍️</span>
                        <span><?php echo htmlspecialchars($r['authors']); ?></span>
                    </div>
                    <?php endif; ?>
                    
                    <?php if (!empty($abstract)): ?>
                    <div class="research-abstract">
                        <?php echo $shortAbstract; ?>
                    </div>
                    <?php endif; ?>
                    
                    <div class="research-actions">
                          <a href="research.php?doi=<?php echo urlencode($r['doi']); ?>" 
 class="action-btn btn-view">
    👁️ View
</a>
                        <?php if (($role ?? '') === 'admin' && !empty($r['pdf_path']) && file_exists($pdfPath)): ?>
                        <a href="download_pdf.php?id=<?php echo (int)$r['id']; ?>" 
                           class="action-btn btn-download">
                            📥 Admin Download
                        </a>
                        <?php endif; ?>
                    </div>
                </div>
                <?php endwhile; ?>
            </div>
            
            <!-- Pagination -->
            <?php if ($totalPages > 1): ?>
            <div class="pagination">
                <?php 
                // First page
                if ($currentPage > 1): 
                    $queryParams = ['id' => $teacher_id];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = 1;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-link">
                        « First
                    </a>
                <?php endif; ?>
                
                <!-- Previous page -->
                <?php if ($currentPage > 1): 
                    $queryParams = ['id' => $teacher_id];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $currentPage - 1;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-link">
                        ‹ Prev
                    </a>
                <?php endif; ?>
                
                <!-- Page numbers -->
                <?php 
                $maxPagesToShow = 5;
                $startPage = max(1, $currentPage - floor($maxPagesToShow / 2));
                $endPage = min($totalPages, $startPage + $maxPagesToShow - 1);
                
                if ($endPage - $startPage + 1 < $maxPagesToShow) {
                    $startPage = max(1, $endPage - $maxPagesToShow + 1);
                }
                
                for ($p = $startPage; $p <= $endPage; $p++): 
                    $queryParams = ['id' => $teacher_id];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $p;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" 
                       class="page-link <?php echo $p == $currentPage ? 'active' : ''; ?>">
                        <?php echo $p; ?>
                    </a>
                <?php endfor; ?>
                
                <!-- Next page -->
                <?php if ($currentPage < $totalPages): 
                    $queryParams = ['id' => $teacher_id];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $currentPage + 1;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-link">
                        Next ›
                    </a>
                <?php endif; ?>
                
                <!-- Last page -->
                <?php if ($currentPage < $totalPages): 
                    $queryParams = ['id' => $teacher_id];
                    if (!empty($search)) $queryParams['search'] = $search;
                    if (!empty($strand)) $queryParams['strand'] = $strand;
                    $queryParams['page'] = $totalPages;
                ?>
                    <a href="?<?php echo http_build_query($queryParams); ?>" class="page-link">
                        Last »
                    </a>
                <?php endif; ?>
            </div>
            
            <div class="page-info">
                Showing <?php echo ($currentPage - 1) * $perPage + 1; ?> to <?php echo min($currentPage * $perPage, $totalResearches); ?> 
                of <?php echo $totalResearches; ?> research papers by <?php echo htmlspecialchars($teacher_name); ?>
            </div>
            <?php endif; ?>
            
        <?php else: ?>
            <!-- Empty State -->
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <h3 class="empty-title">No Research Papers Found</h3>
                <p class="empty-description">
                    <?php if (!empty($search) || !empty($strand)): ?>
                        No research papers match your search criteria. Try adjusting your filters.
                    <?php else: ?>
                        This teacher hasn't uploaded any research papers yet.
                    <?php endif; ?>
                </p>
            </div>
        <?php endif; ?>
    </div>

    <script>
        // Theme Toggle Functionality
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
        
        // Toggle theme
        themeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('theme', currentTheme);
            themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
            
            // Add animation class
            document.body.classList.add('theme-changing');
            setTimeout(() => {
                document.body.classList.remove('theme-changing');
            }, 300);
        });
        
        // Listen for system theme changes
        prefersDarkScheme.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                const newTheme = e.matches ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', newTheme);
                themeToggle.innerHTML = newTheme === 'dark' ? '☀️' : '🌙';
            }
        });
        
        // Form handling
        document.getElementById('filterForm').addEventListener('submit', function(e) {
            // Show loading state
            const submitBtn = this.querySelector('.filter-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<div class="loading-spinner" style="width: 20px; height: 20px;"></div>';
            submitBtn.disabled = true;
            
            // Form will submit normally
        });
        
        // Clear filters
        document.getElementById('clearFilters').addEventListener('click', function() {
            window.location.href = 'teacher_profile.php?id=<?php echo $teacher_id; ?>';
        });
        
        // Auto-submit on filter change
        const strandFilter = document.getElementById('strandFilter');
        if (strandFilter) {
            strandFilter.addEventListener('change', function() {
                document.getElementById('filterForm').submit();
            });
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + F to focus search
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                document.getElementById('searchInput').focus();
            }
            
            // Escape to clear search if focused
            if (e.key === 'Escape' && document.activeElement === document.getElementById('searchInput')) {
                document.getElementById('searchInput').value = '';
                document.getElementById('filterForm').submit();
            }
            
            // Theme toggle with Ctrl/Cmd + T
            if ((e.ctrlKey || e.metaKey) && e.key === 't') {
                e.preventDefault();
                themeToggle.click();
            }
        });
        
        // Focus search input if there's a search parameter
        document.addEventListener('DOMContentLoaded', function() {
            const urlParams = new URLSearchParams(window.location.search);
            if (urlParams.has('search')) {
                document.getElementById('searchInput').focus();
                document.getElementById('searchInput').selectionStart = 
                document.getElementById('searchInput').selectionEnd = 
                document.getElementById('searchInput').value.length;
            }
            
            // Add animation to page load
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 0.3s ease';
                document.body.style.opacity = '1';
            }, 100);
        });
        
        // Image error handling
        document.addEventListener('error', function(e) {
            if (e.target.tagName === 'IMG') {
                e.target.src = 'uploads/default.png';
                e.target.onerror = null; // Prevent infinite loop
            }
        }, true);
    </script>
</body>
</html>
