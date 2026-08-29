<?php
// ========== FEEDBACK FUNCTIONS ==========
if (!function_exists('has_user_reviewed')) {
    function has_user_reviewed($user_id) {
        global $conn;
        $stmt = $conn->prepare("SELECT id FROM website_reviews WHERE user_id = ?");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        return $result->num_rows > 0;
    }

    function submit_website_review($user_id, $data) {
        global $conn;
        $overall = (int)$data['overall'];
        $navigation = (int)$data['navigation'];
        $search = (int)$data['search'];
        $performance = (int)$data['performance'];
        $design = (int)$data['design'];
        $recommendation = isset($data['recommendation']) ? (int)$data['recommendation'] : null;
        $feedback = trim($data['feedback'] ?? '');

        if ($overall < 1 || $overall > 5 || $navigation < 1 || $navigation > 5 || 
            $search < 1 || $search > 5 || $performance < 1 || $performance > 5 || 
            $design < 1 || $design > 5) {
            return ['success' => false, 'message' => 'All ratings must be between 1 and 5.'];
        }

        $existing = $conn->prepare("SELECT id FROM website_reviews WHERE user_id = ?");
        $existing->bind_param("i", $user_id);
        $existing->execute();
        $existing_result = $existing->get_result();

        if ($existing_result->num_rows > 0) {
            $row = $existing_result->fetch_assoc();
            $stmt = $conn->prepare("UPDATE website_reviews SET 
                overall_rating = ?, navigation_rating = ?, search_rating = ?, 
                performance_rating = ?, design_rating = ?, recommendation = ?, feedback = ? 
                WHERE id = ?");
            $stmt->bind_param("iiiiiisi", $overall, $navigation, $search, $performance, $design, $recommendation, $feedback, $row['id']);
            $stmt->execute();
            $success = $stmt->affected_rows >= 0;
            $msg = $success ? 'Your feedback has been updated. Thank you!' : 'No changes were made.';
        } else {
            $stmt = $conn->prepare("INSERT INTO website_reviews 
                (user_id, overall_rating, navigation_rating, search_rating, performance_rating, design_rating, recommendation, feedback) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->bind_param("iiiiiiis", $user_id, $overall, $navigation, $search, $performance, $design, $recommendation, $feedback);
            $stmt->execute();
            $success = $stmt->affected_rows > 0;
            $msg = $success ? 'Thank you for your feedback!' : 'Failed to save feedback.';
        }
        return ['success' => $success, 'message' => $msg];
    }
}

// Load session/authentication + database BEFORE any feedback/database logic.
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';
require_once 'includes/search_utils.php';
require_once 'includes/research_awards.php';

// ========== FEEDBACK TRIGGER LOGIC ==========
$show_feedback_modal = false;
if (isset($_SESSION['user_id'])) {
    $uid = $_SESSION['user_id'];
    if (!has_user_reviewed($uid)) {
        if (!isset($_SESSION['feedback_maybe_later']) || $_SESSION['feedback_maybe_later'] < time() - 30*24*3600) {
            $viewCount = $_SESSION['research_views'] ?? 0;
            $downloadCount = $_SESSION['research_downloads'] ?? 0;
            $sessionStart = $_SESSION['login_time'] ?? time();
            $sessionDuration = time() - $sessionStart;
            if ($viewCount >= 5 || $downloadCount >= 1 || $sessionDuration > 300) {
                $show_feedback_modal = true;
            }
        }
    }
}

// ========== EXISTING PAGE LOGIC ==========
$pageTitle = 'All Researches';

// Get current user info from session
$user_id = (int)$_SESSION['user_id'];
$userStmt = $conn->prepare("SELECT role, email, first_name, middle_name, last_name, profile_pic FROM users WHERE id = ? LIMIT 1");
$userStmt->bind_param('i', $user_id);
$userStmt->execute();
$user = $userStmt->get_result()->fetch_assoc();
$userStmt->close();

if ($user) {
    $profilePic = !empty($user['profile_pic']) && file_exists('uploads/' . $user['profile_pic']) 
        ? 'uploads/' . $user['profile_pic'] 
        : 'uploads/default.png';
    
    $name = trim($user['first_name'] . ' ' . 
                (!empty($user['middle_name']) ? $user['middle_name'] . ' ' : '') . 
                $user['last_name']);
    if (empty(trim($name))) $name = $user['email'];
    $role = isset($user['role']) ? $user['role'] : 'student';
} else {
    $profilePic = 'uploads/default.png';
    $name = 'Unknown User';
    $role = 'student';
}

// Advanced search/filter parameters
$search = trim($_GET['search'] ?? '');
$strand = trim($_GET['strand'] ?? '');
$author = trim($_GET['author'] ?? '');

// Typo-tolerant repository search. Keep what the user typed in the form/URL,
// but use a conservatively corrected interpretation for matching.
$searchCorrection = rv_search_correct_query($conn, $search, false);
$searchForQuery = (string)$searchCorrection['corrected'];
$authorCorrection = rv_search_correct_query($conn, $author, false);
$authorForQuery = (string)$authorCorrection['corrected'];
$yearFrom = isset($_GET['year_from']) && $_GET['year_from'] !== '' ? max(1900, min((int)date('Y') + 1, (int)$_GET['year_from'])) : null;
$yearTo = isset($_GET['year_to']) && $_GET['year_to'] !== '' ? min((int)date('Y') + 1, (int)$_GET['year_to']) : null;
$sort = trim($_GET['sort'] ?? 'newest');
$awardOnly = isset($_GET['award_only']) && $_GET['award_only'] === '1';
$currentPage = isset($_GET['page']) ? max(1, intval($_GET['page'])) : 1;
$perPage = 10;

if ($yearFrom !== null && $yearTo !== null && $yearFrom > $yearTo) {
    [$yearFrom, $yearTo] = [$yearTo, $yearFrom];
}

$allowedSorts = [
    'newest' => 'r.uploaded_at DESC',
    'oldest' => 'r.uploaded_at ASC',
    'title_az' => 'r.title ASC',
    'title_za' => 'r.title DESC',
    'most_downloaded' => 'COALESCE(r.download_count, 0) DESC, r.uploaded_at DESC',
    'highest_rated' => '(SELECT COALESCE(AVG(rt.rating), 0) FROM ratings rt WHERE rt.research_id = r.id) DESC, r.uploaded_at DESC',
];
if (!array_key_exists($sort, $allowedSorts)) {
    $sort = 'newest';
}
$orderBy = $allowedSorts[$sort];

$whereConditions = [];
$filterParams = [];
$paramTypes = '';

// Keyword search: title, authors, abstract, ResearchVault ID/DOI, and uploader name.
if ($search !== '') {
    $searchTerm = '%' . $searchForQuery . '%';
    $whereConditions[] = "(r.title LIKE ? OR r.authors LIKE ? OR r.abstract LIKE ? OR r.doi LIKE ? OR
                          u.first_name LIKE ? OR u.middle_name LIKE ? OR u.last_name LIKE ? OR
                          CONCAT_WS(' ', u.first_name, u.middle_name, u.last_name) LIKE ?)";
    for ($i = 0; $i < 8; $i++) {
        $filterParams[] = $searchTerm;
        $paramTypes .= 's';
    }
}

if ($author !== '') {
    $authorTerm = '%' . $authorForQuery . '%';
    $whereConditions[] = 'r.authors LIKE ?';
    $filterParams[] = $authorTerm;
    $paramTypes .= 's';
}

if ($strand !== '') {
    $whereConditions[] = 'r.strand = ?';
    $filterParams[] = $strand;
    $paramTypes .= 's';
}

if ($yearFrom !== null) {
    $whereConditions[] = 'r.year >= ?';
    $filterParams[] = $yearFrom;
    $paramTypes .= 'i';
}

if ($yearTo !== null) {
    $whereConditions[] = 'r.year <= ?';
    $filterParams[] = $yearTo;
    $paramTypes .= 'i';
}

if ($awardOnly) {
    $whereConditions[] = 'EXISTS (SELECT 1 FROM research_awards ra_filter WHERE ra_filter.research_id = r.id)';
}

$whereClause = $whereConditions ? ' WHERE ' . implode(' AND ', $whereConditions) : '';

// Preserve filters across pagination.
$activeFilters = [];
if ($search !== '') $activeFilters['search'] = $search;
if ($strand !== '') $activeFilters['strand'] = $strand;
if ($author !== '') $activeFilters['author'] = $author;
if ($yearFrom !== null) $activeFilters['year_from'] = $yearFrom;
if ($yearTo !== null) $activeFilters['year_to'] = $yearTo;
if ($sort !== 'newest') $activeFilters['sort'] = $sort;
if ($awardOnly) $activeFilters['award_only'] = '1';

// Total count for pagination.
$countQuery = "SELECT COUNT(*) AS total FROM researches r JOIN users u ON r.user_id = u.id" . $whereClause;
if ($filterParams) {
    $countStmt = $conn->prepare($countQuery);
    $countStmt->bind_param($paramTypes, ...$filterParams);
    $countStmt->execute();
    $totalResearches = (int)$countStmt->get_result()->fetch_assoc()['total'];
    $countStmt->close();
} else {
    $countResult = $conn->query($countQuery);
    $totalResearches = $countResult ? (int)$countResult->fetch_assoc()['total'] : 0;
}

$totalPages = max(1, (int)ceil($totalResearches / $perPage));
if ($currentPage > $totalPages) $currentPage = $totalPages;
$offset = ($currentPage - 1) * $perPage;

$query = "
    SELECT r.id, r.title, r.authors, r.abstract, r.strand, r.year, r.doi, r.pdf_path, r.uploaded_at,
           CONCAT_WS(' ', u.first_name, NULLIF(u.middle_name, ''), u.last_name) AS uploader
    FROM researches r
    JOIN users u ON r.user_id = u.id" . $whereClause . "
    ORDER BY {$orderBy}
    LIMIT ? OFFSET ?
";

$stmt = $conn->prepare($query);
$queryBindParams = $filterParams;
$queryBindParams[] = $perPage;
$queryBindParams[] = $offset;
$queryParamTypes = $paramTypes . 'ii';
$stmt->bind_param($queryParamTypes, ...$queryBindParams);
$stmt->execute();
$all_researches_result = $stmt->get_result();
$researchRows = $all_researches_result->fetch_all(MYSQLI_ASSOC);
$awardsMap = rv_get_awards_map($conn, array_column($researchRows, 'id'));
$stmt->close();

$currentPageFile = 'all_researches.php';
?>
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light dark">
    <title>ResearchVault — <?php echo $pageTitle; ?></title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
    <link rel="stylesheet" href="assets/css/all-researches.css?v=7">
    <link rel="stylesheet" href="assets/css/awards.css?v=1">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head>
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
                <form id="filterForm" method="GET" action="all_researches.php" class="space-y-4" role="search" aria-label="Search research papers">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div class="lg:col-span-2">
                            <label for="searchInput" class="block text-sm font-medium mb-1">Keywords or ResearchVault ID</label>
                            <input type="text" name="search" id="searchInput" value="<?php echo htmlspecialchars($search); ?>"
                                   placeholder="🔍 Title, abstract, author, uploader, ID..." class="form-input w-full">
                            <p class="rv-search-hint" id="searchHint">Search updates as you type. Press <kbd>Ctrl</kbd> + <kbd>F</kbd> to focus this field.</p>
                        </div>
                        <div>
                            <label for="strandFilter" class="block text-sm font-medium mb-1">Strand</label>
                            <select name="strand" id="strandFilter" class="form-input w-full">
                                <option value="">🎓 All Strands</option>
                                <?php
                                $strandsQuery = $conn->query("SELECT DISTINCT strand FROM researches WHERE strand IS NOT NULL AND strand != '' ORDER BY strand");
                                while ($strandRow = $strandsQuery->fetch_assoc()):
                                ?>
                                    <option value="<?php echo htmlspecialchars($strandRow['strand']); ?>"
                                        <?php echo ($strand === $strandRow['strand']) ? 'selected' : ''; ?>>
                                        <?php echo htmlspecialchars($strandRow['strand']); ?>
                                    </option>
                                <?php endwhile; ?>
                            </select>
                        </div>
                        <div>
                            <label for="sortFilter" class="block text-sm font-medium mb-1">Sort by</label>
                            <select name="sort" id="sortFilter" class="form-input w-full">
                                <option value="newest" <?php echo $sort === 'newest' ? 'selected' : ''; ?>>Newest uploads</option>
                                <option value="oldest" <?php echo $sort === 'oldest' ? 'selected' : ''; ?>>Oldest uploads</option>
                                <option value="title_az" <?php echo $sort === 'title_az' ? 'selected' : ''; ?>>Title A–Z</option>
                                <option value="title_za" <?php echo $sort === 'title_za' ? 'selected' : ''; ?>>Title Z–A</option>
                                <option value="most_downloaded" <?php echo $sort === 'most_downloaded' ? 'selected' : ''; ?>>Most downloaded</option>
                                <option value="highest_rated" <?php echo $sort === 'highest_rated' ? 'selected' : ''; ?>>Highest rated</option>
                            </select>
                        </div>
                    </div>

                    <details class="rounded-xl border p-4" style="border-color: var(--border-color);" <?php echo ($author !== '' || $yearFrom !== null || $yearTo !== null || $awardOnly) ? 'open' : ''; ?>>
                        <summary class="cursor-pointer font-semibold" style="color: var(--primary-color);">⚙️ Advanced Filters</summary>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                            <div>
                                <label for="authorFilter" class="block text-sm font-medium mb-1">Research author</label>
                                <input type="text" name="author" id="authorFilter" value="<?php echo htmlspecialchars($author); ?>"
                                       placeholder="e.g. Juan Dela Cruz" class="form-input w-full">
                            </div>
                            <div>
                                <label for="yearFrom" class="block text-sm font-medium mb-1">Year from</label>
                                <input type="number" name="year_from" id="yearFrom" min="1900" max="<?php echo date('Y') + 1; ?>"
                                       value="<?php echo $yearFrom !== null ? htmlspecialchars((string)$yearFrom) : ''; ?>" class="form-input w-full" placeholder="2022">
                            </div>
                            <div>
                                <label for="yearTo" class="block text-sm font-medium mb-1">Year to</label>
                                <input type="number" name="year_to" id="yearTo" min="1900" max="<?php echo date('Y') + 1; ?>"
                                       value="<?php echo $yearTo !== null ? htmlspecialchars((string)$yearTo) : ''; ?>" class="form-input w-full" placeholder="2026">
                            </div>
                            <div>
                                <label class="block text-sm font-medium mb-1">Recognition</label>
                                <label class="rv-award-filter-check">
                                    <input type="checkbox" name="award_only" value="1" <?php echo $awardOnly ? 'checked' : ''; ?>>
                                    <span>🏅 Award-winning only</span>
                                </label>
                            </div>
                        </div>
                    </details>

                    <div class="rv-filter-actions flex flex-wrap gap-3">
                        <button type="submit" class="btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2">
                            🔎 Search & Filter
                        </button>
                        <a href="all_researches.php" id="clearFilters" class="btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 no-underline">
                            🔄 Clear Filters
                        </a>
                        <a href="semantic_search.php<?php echo $search !== '' ? '?q=' . urlencode($search) : ''; ?>" class="btn-action px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 no-underline" style="background: linear-gradient(135deg, #7C3AED, #4F46E5); color: white;">
                            🧠 Search by Meaning
                        </a>
                    </div>
                </form>
            </div>

            <div id="researchResultsRegion" aria-live="polite">
            <?php if (!empty($searchCorrection['changed']) || !empty($authorCorrection['changed'])): ?>
            <div class="mb-6 px-4 py-3 rounded-xl" style="background: rgba(124, 58, 237, 0.09); border: 1px solid rgba(124, 58, 237, 0.22); color: var(--text-primary);">
                <span class="font-semibold">✨ Typo-tolerant search:</span>
                <?php if (!empty($searchCorrection['changed'])): ?>
                    interpreted <strong><?= htmlspecialchars($search) ?></strong> as <strong><?= htmlspecialchars($searchForQuery) ?></strong>.
                <?php endif; ?>
                <?php if (!empty($authorCorrection['changed'])): ?>
                    Author interpreted <strong><?= htmlspecialchars($author) ?></strong> as <strong><?= htmlspecialchars($authorForQuery) ?></strong>.
                <?php endif; ?>
            </div>
            <?php endif; ?>

            <!-- Research List -->
             <div class="rv-results-heading">
                 <div>
                     <h3 class="rv-results-title">Research results</h3>
                     <p class="rv-results-summary" aria-live="polite">
                         <?php if ($totalResearches > 0): ?>
                             Showing <?php echo (($currentPage - 1) * $perPage + 1); ?>–<?php echo min($currentPage * $perPage, $totalResearches); ?> of <?php echo $totalResearches; ?> papers
                         <?php else: ?>
                             No papers match the current filters
                         <?php endif; ?>
                     </p>
                 </div>
                 <span class="rv-live-status" data-rv-search-status aria-live="polite"></span>
             </div>
             <div id="researchList" class="modal-research-list space-y-4">
                <?php if (!empty($researchRows)): ?>
                    <?php foreach($researchRows as $r): 
                        $pdfPath = $r['pdf_path'];
                        $researchAwards = $awardsMap[(int)$r['id']] ?? [];
                    ?>
                    <div class="modal-research-item">
                        <div class="flex flex-col md:flex-row gap-4">
                            <div class="flex-1">
                                <span class="badge" style="background: rgba(34, 197, 94, 0.15); color: #22c55e; border-color: rgba(34, 197, 94, 0.3);">
                                    🔑 <?php echo substr($r['doi'], 0, 15) . '...'; ?>
                                </span>
                                <?php if (!empty($researchAwards)): ?>
                                <div class="rv-award-badges" aria-label="Research awards">
                                    <?php foreach ($researchAwards as $award): ?>
                                    <span class="rv-award-badge<?= rv_is_luisaliksik_award($award) ? ' rv-award-luisaliksik' : '' ?>" title="<?= htmlspecialchars((string)$award['competition_name']) ?> <?= (int)$award['competition_year'] ?>">
                                        <span class="rv-award-medal"><?= rv_award_medal($award['placement'] ?? '', $award['award_title'] ?? '') ?></span>
                                        <span><?= htmlspecialchars((string)$award['competition_name']) ?> <?= (int)$award['competition_year'] ?><?php if (rv_award_summary($award) !== ''): ?> · <?= htmlspecialchars(rv_award_summary($award)) ?><?php endif; ?></span>
                                    </span>
                                    <?php endforeach; ?>
                                </div>
                                <?php endif; ?>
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
                                <?php if (($role ?? '') === 'admin' && !empty($r['pdf_path']) && file_exists($pdfPath)): ?>
                                <a href="download_pdf.php?doi=<?php echo urlencode($r['doi']); ?>" 
                                   class="btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline">
                                    📥 Admin Download
                                </a>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                    <?php endforeach; ?>
                <?php else: ?>
                <div class="rv-empty-state text-center py-8" style="color: var(--text-secondary);">
                    <div class="text-5xl mb-4">📭</div>
                    <p class="rv-empty-title">No research papers found</p>
                    <?php if ($search !== '' || $strand !== '' || $author !== '' || $yearFrom !== null || $yearTo !== null): ?>
                        <p class="mt-2">Try a broader keyword or remove one of the filters.</p>
                        <a href="all_researches.php" class="btn-action rv-empty-action no-underline">Clear all filters</a>
                    <?php else: ?>
                        <p class="mt-2">Research papers will appear here when they are available.</p>
                    <?php endif; ?>
                </div>
                <?php endif; ?>
            </div>

            <!-- Pagination -->
            <?php if ($totalPages > 1): ?>
             <nav class="pagination mt-8" aria-label="Research results pages">
                <?php
                $pageUrl = function(int $page) use ($activeFilters): string {
                    return '?' . http_build_query(array_merge($activeFilters, ['page' => $page]));
                };
                ?>
                <?php if ($currentPage > 1): ?>
                    <a href="<?php echo htmlspecialchars($pageUrl(1)); ?>" class="page-btn">« First</a>
                    <a href="<?php echo htmlspecialchars($pageUrl($currentPage - 1)); ?>" class="page-btn">‹ Prev</a>
                <?php endif; ?>

                <?php
                $maxPagesToShow = 5;
                $startPage = max(1, $currentPage - (int)floor($maxPagesToShow / 2));
                $endPage = min($totalPages, $startPage + $maxPagesToShow - 1);
                if ($endPage - $startPage + 1 < $maxPagesToShow) {
                    $startPage = max(1, $endPage - $maxPagesToShow + 1);
                }
                for ($p = $startPage; $p <= $endPage; $p++):
                ?>
                    <a href="<?php echo htmlspecialchars($pageUrl($p)); ?>"
                        class="page-btn <?php echo $p === $currentPage ? 'active' : ''; ?>"<?php echo $p === $currentPage ? ' aria-current="page"' : ''; ?>><?php echo $p; ?></a>
                <?php endfor; ?>

                <?php if ($currentPage < $totalPages): ?>
                    <a href="<?php echo htmlspecialchars($pageUrl($currentPage + 1)); ?>" class="page-btn">Next ›</a>
                    <a href="<?php echo htmlspecialchars($pageUrl($totalPages)); ?>" class="page-btn">Last »</a>
                <?php endif; ?>
             </nav>
            <?php endif; ?>

            </div><!-- /#researchResultsRegion -->
        </div>

        <!-- ========== FEEDBACK MODAL ========== -->
        <div id="feedbackModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity duration-300 opacity-0 pointer-events-none">
            <div data-feedback-panel class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto transform transition-transform duration-300 scale-95">
                <div class="p-6 md:p-8">
                    <div class="flex justify-between items-center mb-6">
                        <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Share Your Experience</h3>
                        <button id="closeFeedbackModal" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-3xl leading-none">&times;</button>
                    </div>

                    <form id="feedbackForm" action="submit_feedback.php" method="POST">
                        <input type="hidden" name="action" value="submit">
                        <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8'); ?>">
                        
                        <!-- Overall Rating -->
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Overall Website Rating</label>
                            <div class="flex gap-1 text-3xl star-rating" data-target="overall">
                                <span class="star cursor-pointer" data-value="1">☆</span>
                                <span class="star cursor-pointer" data-value="2">☆</span>
                                <span class="star cursor-pointer" data-value="3">☆</span>
                                <span class="star cursor-pointer" data-value="4">☆</span>
                                <span class="star cursor-pointer" data-value="5">☆</span>
                            </div>
                            <input type="hidden" name="overall" value="0" required>
                        </div>

                        <!-- Category Ratings -->
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Navigation</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="navigation">
                                    <span class="star" data-value="1">☆</span>
                                    <span class="star" data-value="2">☆</span>
                                    <span class="star" data-value="3">☆</span>
                                    <span class="star" data-value="4">☆</span>
                                    <span class="star" data-value="5">☆</span>
                                </div>
                                <input type="hidden" name="navigation" value="0" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Search</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="search">
                                    <span class="star" data-value="1">☆</span>
                                    <span class="star" data-value="2">☆</span>
                                    <span class="star" data-value="3">☆</span>
                                    <span class="star" data-value="4">☆</span>
                                    <span class="star" data-value="5">☆</span>
                                </div>
                                <input type="hidden" name="search" value="0" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Performance</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="performance">
                                    <span class="star" data-value="1">☆</span>
                                    <span class="star" data-value="2">☆</span>
                                    <span class="star" data-value="3">☆</span>
                                    <span class="star" data-value="4">☆</span>
                                    <span class="star" data-value="5">☆</span>
                                </div>
                                <input type="hidden" name="performance" value="0" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Design</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="design">
                                    <span class="star" data-value="1">☆</span>
                                    <span class="star" data-value="2">☆</span>
                                    <span class="star" data-value="3">☆</span>
                                    <span class="star" data-value="4">☆</span>
                                    <span class="star" data-value="5">☆</span>
                                </div>
                                <input type="hidden" name="design" value="0" required>
                            </div>
                        </div>

                        <!-- Recommendation -->
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Would you recommend Research Vault to other students?</label>
                            <div class="flex gap-6">
                                <label class="inline-flex items-center">
                                    <input type="radio" name="recommendation" value="1" class="form-radio text-purple-600"> <span class="ml-2">Yes</span>
                                </label>
                                <label class="inline-flex items-center">
                                    <input type="radio" name="recommendation" value="0" class="form-radio text-purple-600"> <span class="ml-2">No</span>
                                </label>
                            </div>
                        </div>

                        <!-- Feedback Text -->
                        <div class="mb-6">
                            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Additional Feedback</label>
                            <textarea name="feedback" rows="3" class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:border-purple-500 focus:ring-purple-500" placeholder="Tell us how we can improve Research Vault..."></textarea>
                        </div>

                        <!-- Buttons -->
                        <div class="flex flex-wrap gap-3 justify-end">
                            <button type="button" id="maybeLaterBtn" class="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition">Maybe Later</button>
                            <button type="submit" class="px-6 py-2 bg-gradient-to-r from-purple-600 to-yellow-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition">Submit Feedback</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

    </main>
</div>

<script>
// ====== THEME TOGGLE ======
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    let currentTheme = localStorage.getItem('theme') || (prefersDarkScheme.matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
    themeToggle.addEventListener('click', function() {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.innerHTML = newTheme === 'dark' ? '☀️' : '🌙';
        document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, div, td, th, li, a:not(.load-btn)').forEach(el => {
            el.style.color = '';
        });
    });

    // Mobile sidebar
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
    if (hamburger) hamburger.addEventListener('click', toggleSidebar);
    if (overlay) overlay.addEventListener('click', closeSidebar);
    if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) closeSidebar();
    });

    // Filter functionality — instant AJAX.
    // The existing PHP interface updates results without navigating/reloading.
    const filterForm = document.getElementById('filterForm');
    const searchInput = document.getElementById('searchInput');
    const strandFilter = document.getElementById('strandFilter');
    const sortFilter = document.getElementById('sortFilter');
    const authorFilter = document.getElementById('authorFilter');
    const yearFrom = document.getElementById('yearFrom');
    const yearTo = document.getElementById('yearTo');
    const awardOnly = filterForm?.querySelector('input[name="award_only"]');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const researchResultsRegion = document.getElementById('researchResultsRegion');

    let rvSearchTimer = null;
    let rvSearchController = null;
    let rvSearchRequestId = 0;


    function rvBuildFilterUrl() {
        const url = new URL(filterForm?.action || 'all_researches.php', window.location.href);
        const params = new URLSearchParams();
        if (filterForm) {
            const formData = new FormData(filterForm);
            for (const [key, rawValue] of formData.entries()) {
                const value = String(rawValue ?? '').trim();
                if (value !== '' && !(key === 'sort' && value === 'newest')) {
                    params.set(key, value);
                }
            }
        }
        url.search = params.toString();
        return url;
    }

    function rvSetLegacySearching(active) {
        if (!researchResultsRegion) return;
        researchResultsRegion.setAttribute('aria-busy', active ? 'true' : 'false');
        researchResultsRegion.style.pointerEvents = active ? 'none' : '';
        // Keep the current results fully visible. No opacity/fade = no flash.
    }

    async function rvLoadLegacyResults(targetUrl = null) {
        if (!filterForm || !researchResultsRegion) return;

        const url = targetUrl instanceof URL
            ? targetUrl
            : (targetUrl ? new URL(targetUrl, window.location.href) : rvBuildFilterUrl());

        if (rvSearchController) rvSearchController.abort();
        rvSearchController = new AbortController();
        const requestId = ++rvSearchRequestId;
        rvSetLegacySearching(true);
        if (window.RVUX) RVUX.progress(true);

        try {
            const response = await fetch(url.toString(), {
                method: 'GET',
                credentials: 'same-origin',
                signal: rvSearchController.signal,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'text/html'
                }
            });

            if (!response.ok) throw new Error(`Search request failed (${response.status})`);
            const html = await response.text();
            if (requestId !== rvSearchRequestId) return;

            const parsed = new DOMParser().parseFromString(html, 'text/html');
            const nextRegion = parsed.getElementById('researchResultsRegion');
            if (!nextRegion) throw new Error('Updated research results were not found in the response.');

            researchResultsRegion.innerHTML = nextRegion.innerHTML;

            // Keep the URL shareable without navigating the document.
            const cleanUrl = `${url.pathname}${url.search}${window.location.hash || ''}`;
            window.history.replaceState({ rvInstantLibrary: true }, '', cleanUrl);

            const semanticLink = filterForm.querySelector('a[href^="semantic_search.php"]');
            if (semanticLink) {
                const currentSearch = String(searchInput?.value || '').trim();
                semanticLink.href = `semantic_search.php${currentSearch ? `?q=${encodeURIComponent(currentSearch)}` : ''}`;
            }

            console.info('[Research Vault] PHP research library updated through AJAX — no page reload.');
        } catch (error) {
            if (error?.name === 'AbortError') return;
            console.error('[Research Vault] Instant PHP research search failed.', error);
            window.RVUX?.toast('Search could not be refreshed. Your current results were kept.', 'error', 4500);
            // Deliberately do NOT fall back to a navigation. Preserve the current page.
        } finally {
            if (window.RVUX) RVUX.progress(false);
            if (requestId === rvSearchRequestId) rvSetLegacySearching(false);
        }
    }

    function rvScheduleLegacySearch(delay = 420) {
                window.clearTimeout(rvSearchTimer);
        rvSearchTimer = window.setTimeout(() => rvLoadLegacyResults(), delay);
    }

    if (filterForm) {
        filterForm.addEventListener('submit', function (event) {
                        event.preventDefault();
            window.clearTimeout(rvSearchTimer);
            rvLoadLegacyResults();
        });
    }

    [searchInput, authorFilter, yearFrom, yearTo].forEach((input) => {
        if (!input) return;
        input.addEventListener('input', () => rvScheduleLegacySearch());
    });

    [strandFilter, sortFilter, awardOnly].forEach((input) => {
        if (!input) return;
        input.addEventListener('change', () => {
                        window.clearTimeout(rvSearchTimer);
            rvLoadLegacyResults();
        });
    });

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function (event) {
                        event.preventDefault();
            if (filterForm) filterForm.reset();
            if (searchInput) searchInput.value = '';
            if (strandFilter) strandFilter.value = '';
            if (sortFilter) sortFilter.value = 'newest';
            if (authorFilter) authorFilter.value = '';
            if (yearFrom) yearFrom.value = '';
            if (yearTo) yearTo.value = '';
            if (awardOnly) awardOnly.checked = false;
            window.clearTimeout(rvSearchTimer);
            rvLoadLegacyResults(new URL('all_researches.php', window.location.href));
        });
    }

    // Pagination in the classic UI is also AJAX now.
    if (researchResultsRegion) {
        researchResultsRegion.addEventListener('click', function (event) {
                        const link = event.target.closest('.pagination a.page-btn');
            if (!link) return;
            event.preventDefault();
            window.clearTimeout(rvSearchTimer);
            rvLoadLegacyResults(new URL(link.href, window.location.href));
        });
    }

    // Keyboard shortcuts stay local and never submit/navigate.
    document.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') {
            event.preventDefault();
            searchInput?.focus();
        }
        if (event.key === 'Escape' && document.activeElement === searchInput && !rvReactOwnsLibrary()) {
            searchInput.value = '';
            rvScheduleLegacySearch(0);
        }
    });

    // ====== FEEDBACK MODAL CONTROLS ======
    const modal = document.getElementById('feedbackModal');
    const modalPanel = modal ? modal.querySelector('[data-feedback-panel]') : null;
    const closeBtn = document.getElementById('closeFeedbackModal');
    const maybeLaterBtn = document.getElementById('maybeLaterBtn');

    <?php if ($show_feedback_modal): ?>
        if (modal) modal.classList.remove('opacity-0', 'pointer-events-none');
        if (modalPanel) modalPanel.classList.remove('scale-95');
    <?php endif; ?>

    function closeModal() {
        if (!modal) return;
        modal.classList.add('opacity-0', 'pointer-events-none');
        if (modalPanel) modalPanel.classList.add('scale-95');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (maybeLaterBtn) {
        maybeLaterBtn.addEventListener('click', async function() {
            const csrfToken = modal ? modal.querySelector('input[name="csrf_token"]')?.value : '';
            const body = new URLSearchParams({ action: 'maybe_later', csrf_token: csrfToken || '' });

            try {
                const response = await fetch('submit_feedback.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
                    body: body.toString()
                });
                if (response.ok) closeModal();
            } catch (err) {
                console.error('Unable to postpone feedback reminder:', err);
            }
        });
    }
    if (modal) modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });

    // Star rating logic
    document.querySelectorAll('.star-rating').forEach(function(container) {
        const stars = container.querySelectorAll('.star');
        const targetInput = container.closest('.star-rating').parentElement.querySelector('input[type="hidden"]');
        let currentValue = 0;

        function setRating(value) {
            currentValue = value;
            targetInput.value = value;
            stars.forEach(function(star, index) {
                const val = index + 1;
                star.textContent = val <= value ? '★' : '☆';
                star.style.color = val <= value ? '#FBBF24' : '#D1D5DB';
            });
        }

        stars.forEach(function(star) {
            star.addEventListener('click', function() {
                setRating(parseInt(this.dataset.value));
            });
            star.addEventListener('mouseover', function() {
                const val = parseInt(this.dataset.value);
                stars.forEach(function(s, idx) {
                    const v = idx + 1;
                    s.textContent = v <= val ? '★' : '☆';
                    s.style.color = v <= val ? '#FBBF24' : '#D1D5DB';
                });
            });
            star.addEventListener('mouseout', function() {
                setRating(currentValue);
            });
        });
    });

    // Form submission via AJAX
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            formData.set('action', 'submit');

            const ratingFields = ['overall', 'navigation', 'search', 'performance', 'design'];
            const missingRating = ratingFields.some(field => {
                const value = Number.parseInt(String(formData.get(field) ?? '0'), 10);
                return !Number.isInteger(value) || value < 1 || value > 5;
            });

            if (missingRating) {
                alert('Please rate all categories before submitting.');
                return;
            }

            const submitBtn = this.querySelector('button[type="submit"]');
            const origText = submitBtn ? submitBtn.textContent : 'Submit Feedback';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="loading-spinner" style="display:inline-block;width:20px;height:20px;border:3px solid rgba(255,255,255,0.3);border-top-color:#fff;border-radius:50%;animation:spin 1s linear infinite;"></span> Submitting...';
            }

            let response;
            try {
                response = await fetch('submit_feedback.php', {
                    method: 'POST',
                    body: formData
                });
            } catch (networkErr) {
                console.error('Feedback network request failed:', networkErr);
                alert('Network error — please check your connection and try again.');
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = origText;
                }
                return;
            }

            let data = null;
            const rawResponse = await response.text();
            try {
                data = JSON.parse(rawResponse);
            } catch (parseErr) {
                console.error('Feedback endpoint returned invalid JSON:', rawResponse, parseErr);
            }

            if (!response.ok) {
                const message = data?.message || `Server error (${response.status}). Please try again.`;
                alert(message);
            } else if (!data || typeof data.success !== 'boolean') {
                alert('The server returned an invalid response. Please try again.');
            } else if (data.success) {
                alert(data.message || 'Thank you for your feedback!');
                closeModal();
            } else {
                alert(data.message || 'Unable to submit feedback.');
            }

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = origText;
            }
        });
    }
});
</script>
</body>
</html>
