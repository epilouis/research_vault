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
$totalPages = max(1, (int)ceil($totalResearches / $perPage));
$currentPage = min($currentPage, $totalPages);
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

// Compact profile metrics for the teacher-profile UX.
$metricsStmt = $conn->prepare("
    SELECT
        COUNT(*) AS total,
        COUNT(DISTINCT NULLIF(strand, '')) AS strand_count,
        MIN(NULLIF(year, 0)) AS min_year,
        MAX(NULLIF(year, 0)) AS max_year,
        MAX(uploaded_at) AS latest_upload
    FROM researches
    WHERE user_id = ?
");
$metricsStmt->bind_param('i', $teacher_id);
$metricsStmt->execute();
$teacherMetrics = $metricsStmt->get_result()->fetch_assoc() ?: [];
$metricsStmt->close();

$strandCount = (int)($teacherMetrics['strand_count'] ?? 0);
$minYear = !empty($teacherMetrics['min_year']) ? (int)$teacherMetrics['min_year'] : null;
$maxYear = !empty($teacherMetrics['max_year']) ? (int)$teacherMetrics['max_year'] : null;
$yearRange = $minYear && $maxYear ? ($minYear === $maxYear ? (string)$minYear : $minYear . '–' . $maxYear) : '—';
$latestUpload = !empty($teacherMetrics['latest_upload']) ? formatDate($teacherMetrics['latest_upload']) : 'No uploads yet';
$searchWasCorrected = $search !== '' && strcasecmp($searchForQuery, $search) !== 0;
?>

<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <script>try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($teacher_name, ENT_QUOTES, 'UTF-8') ?> · Teacher Profile</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/teacher-profile.css?v=2">
    <link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
    <script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
<div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel">
<div class="tp-shell">
    <header class="tp-topbar">
        <a class="tp-back" href="dashboard.php">
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to dashboard</span>
        </a>
        <div class="tp-context">
            <i class="fa-regular fa-user"></i>
            <span>Viewing as</span>
            <strong><?= htmlspecialchars($name, ENT_QUOTES, 'UTF-8') ?></strong>
        </div>
    </header>

    <section class="tp-hero" aria-labelledby="teacherProfileName">
        <div class="tp-hero-inner">
            <div class="tp-avatar-wrap">
                <img class="tp-avatar" src="<?= htmlspecialchars($teacherProfilePic, ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($teacher_name, ENT_QUOTES, 'UTF-8') ?>" onerror="this.src='uploads/default.png'">
                <span class="tp-avatar-badge" title="ResearchVault teacher profile" aria-label="ResearchVault teacher profile">
                    <i class="fa-solid fa-check"></i>
                </span>
            </div>

            <div>
                <p class="tp-eyebrow">ResearchVault educator profile</p>
                <h1 class="tp-name" id="teacherProfileName"><?= htmlspecialchars($teacher_name, ENT_QUOTES, 'UTF-8') ?></h1>
                <div class="tp-roleline">
                    <span class="tp-chip"><i class="fa-solid fa-chalkboard-user"></i> <?= htmlspecialchars(ucfirst((string)$teacher['role']), ENT_QUOTES, 'UTF-8') ?></span>
                    <?php if (!empty($teacher['strand'])): ?>
                        <span class="tp-chip"><i class="fa-solid fa-graduation-cap"></i> <?= htmlspecialchars($teacher['strand'], ENT_QUOTES, 'UTF-8') ?></span>
                    <?php endif; ?>
                    <span class="tp-chip"><i class="fa-solid fa-book-open"></i> <?= $uploadCount ?> publication<?= $uploadCount === 1 ? '' : 's' ?></span>
                </div>
            </div>

            <div class="tp-hero-contact">
                <?php if (!empty($teacher['email'])): ?>
                    <a class="tp-contact-link" href="mailto:<?= htmlspecialchars($teacher['email'], ENT_QUOTES, 'UTF-8') ?>">
                        <i class="fa-regular fa-envelope"></i>
                        <span><?= htmlspecialchars($teacher['email'], ENT_QUOTES, 'UTF-8') ?></span>
                    </a>
                    <button class="tp-contact-copy" id="copyTeacherEmail" type="button" data-email="<?= htmlspecialchars($teacher['email'], ENT_QUOTES, 'UTF-8') ?>">
                        <i class="fa-regular fa-copy"></i> Copy email
                    </button>
                <?php endif; ?>
            </div>
        </div>
    </section>

    <section class="tp-stats" aria-label="Teacher publication statistics">
        <article class="tp-stat">
            <div class="tp-stat-icon"><i class="fa-solid fa-book-open"></i></div>
            <div class="tp-stat-value"><?= $uploadCount ?></div>
            <div class="tp-stat-label">Research papers</div>
        </article>
        <article class="tp-stat">
            <div class="tp-stat-icon"><i class="fa-solid fa-layer-group"></i></div>
            <div class="tp-stat-value"><?= $strandCount ?></div>
            <div class="tp-stat-label">Research strands</div>
        </article>
        <article class="tp-stat">
            <div class="tp-stat-icon"><i class="fa-regular fa-calendar"></i></div>
            <div class="tp-stat-value"><?= htmlspecialchars($yearRange, ENT_QUOTES, 'UTF-8') ?></div>
            <div class="tp-stat-label">Publication years</div>
        </article>
        <article class="tp-stat">
            <div class="tp-stat-icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
            <div class="tp-stat-value" style="font-size:1rem;line-height:1.2"><?= htmlspecialchars($latestUpload, ENT_QUOTES, 'UTF-8') ?></div>
            <div class="tp-stat-label">Latest contribution</div>
        </article>
    </section>

    <div class="tp-section-head">
        <div>
            <p class="tp-section-kicker">Publication library</p>
            <h2 class="tp-section-title">Research by <?= htmlspecialchars($teacher_first_name ?: $teacher_name, ENT_QUOTES, 'UTF-8') ?></h2>
        </div>
        <div class="tp-section-count"><?= (int)$totalResearches ?> result<?= (int)$totalResearches === 1 ? '' : 's' ?><?= ($search !== '' || $strand !== '') ? ' with current filters' : '' ?></div>
    </div>

    <section class="tp-filter-panel" aria-label="Research filters">
        <form class="tp-filter-form" id="teacherFilterForm" method="GET" action="teacher_profile.php">
            <input type="hidden" name="id" value="<?= $teacher_id ?>">
            <div class="tp-search-wrap">
                <i class="fa-solid fa-magnifying-glass tp-search-icon"></i>
                <input class="tp-search" id="teacherSearch" type="search" name="search" value="<?= htmlspecialchars($search, ENT_QUOTES, 'UTF-8') ?>" placeholder="Search title, author, or abstract…" autocomplete="off">
                <button class="tp-search-clear" id="teacherSearchClear" type="button" aria-label="Clear search"><i class="fa-solid fa-xmark"></i></button>
            </div>

            <select class="tp-select" id="teacherStrand" name="strand" aria-label="Filter by strand">
                <option value="">All strands</option>
                <?php while ($strandRow = $strandsQuery->fetch_assoc()): ?>
                    <option value="<?= htmlspecialchars($strandRow['strand'], ENT_QUOTES, 'UTF-8') ?>" <?= $strand === $strandRow['strand'] ? 'selected' : '' ?>>
                        <?= htmlspecialchars($strandRow['strand'], ENT_QUOTES, 'UTF-8') ?>
                    </option>
                <?php endwhile; ?>
            </select>

            <div class="tp-filter-actions">
                <button class="tp-button tp-button-primary" id="teacherApplyFilters" type="submit">
                    <i class="fa-solid fa-arrow-right tp-button-icon"></i><span>Apply</span>
                </button>
                <button class="tp-button tp-button-ghost" id="teacherClearFilters" type="button" title="Clear filters" aria-label="Clear filters">
                    <i class="fa-solid fa-rotate-left"></i>
                </button>
            </div>
        </form>
    </section>

    <?php if ($searchWasCorrected): ?>
        <div class="tp-correction">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            <span>Noisy query cleaned up. Searching for <strong><?= htmlspecialchars($searchForQuery, ENT_QUOTES, 'UTF-8') ?></strong> instead of “<?= htmlspecialchars($search, ENT_QUOTES, 'UTF-8') ?>”.</span>
        </div>
    <?php endif; ?>

    <?php if ($all_researches && $all_researches->num_rows > 0): ?>
        <section class="tp-grid" aria-label="Teacher research publications">
            <?php $paperIndex = $offset; ?>
            <?php while ($r = $all_researches->fetch_assoc()): ?>
                <?php
                    $paperIndex++;
                    $abstractText = trim((string)($r['abstract'] ?? ''));
                    $authorsText = trim((string)($r['authors'] ?? ''));
                    $hasDownload = ($role ?? '') === 'admin' && !empty($r['pdf_path']) && file_exists((string)$r['pdf_path']);
                    $rating = isset($r['rating_avg']) ? (float)$r['rating_avg'] : 0.0;
                    $ratingCount = isset($r['rating_count']) ? (int)$r['rating_count'] : 0;
                ?>
                <article class="tp-paper">
                    <div class="tp-paper-top">
                        <span class="tp-paper-index"><?= str_pad((string)$paperIndex, 2, '0', STR_PAD_LEFT) ?></span>
                        <div class="tp-paper-badges">
                            <?php if (!empty($r['strand'])): ?>
                                <span class="tp-badge tp-badge-strand"><i class="fa-solid fa-layer-group"></i> <?= htmlspecialchars($r['strand'], ENT_QUOTES, 'UTF-8') ?></span>
                            <?php endif; ?>
                            <?php if (!empty($r['year'])): ?>
                                <span class="tp-badge tp-badge-year"><?= (int)$r['year'] ?></span>
                            <?php endif; ?>
                        </div>
                    </div>

                    <h3 class="tp-paper-title"><?= htmlspecialchars((string)$r['title'], ENT_QUOTES, 'UTF-8') ?></h3>

                    <?php if ($authorsText !== ''): ?>
                        <div class="tp-paper-authors">
                            <i class="fa-solid fa-user-group"></i>
                            <span><?= htmlspecialchars($authorsText, ENT_QUOTES, 'UTF-8') ?></span>
                        </div>
                    <?php endif; ?>

                    <?php if ($abstractText !== ''): ?>
                        <p class="tp-paper-abstract"><?= htmlspecialchars($abstractText, ENT_QUOTES, 'UTF-8') ?></p>
                    <?php else: ?>
                        <p class="tp-paper-abstract">No abstract is available for this research yet.</p>
                    <?php endif; ?>

                    <div class="tp-paper-meta">
                        <span class="tp-paper-date"><i class="fa-regular fa-calendar"></i> <?= htmlspecialchars(formatDate($r['uploaded_at'] ?? null), ENT_QUOTES, 'UTF-8') ?></span>
                        <?php if ($ratingCount > 0): ?>
                            <span class="tp-paper-rating"><i class="fa-solid fa-star"></i> <?= number_format($rating, 1) ?> <span style="color:var(--tp-muted);font-weight:700">(<?= $ratingCount ?>)</span></span>
                        <?php endif; ?>
                    </div>

                    <div class="tp-paper-actions <?= $hasDownload ? '' : 'is-single' ?>">
                        <a class="tp-paper-open" href="research.php?doi=<?= urlencode((string)$r['doi']) ?>">
                            Open research <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                        <?php if ($hasDownload): ?>
                            <a class="tp-paper-download" href="download_pdf.php?id=<?= (int)$r['id'] ?>" title="Admin download" aria-label="Download research PDF">
                                <i class="fa-solid fa-download"></i>
                            </a>
                        <?php endif; ?>
                    </div>
                </article>
            <?php endwhile; ?>
        </section>

        <?php if ($totalPages > 1): ?>
            <nav class="tp-pagination-wrap" aria-label="Research pagination">
                <div class="tp-pagination">
                    <?php
                    $makePageUrl = static function (int $page) use ($teacher_id, $search, $strand): string {
                        $params = ['id' => $teacher_id, 'page' => $page];
                        if ($search !== '') $params['search'] = $search;
                        if ($strand !== '') $params['strand'] = $strand;
                        return '?' . http_build_query($params);
                    };
                    $startPage = max(1, $currentPage - 2);
                    $endPage = min($totalPages, $startPage + 4);
                    $startPage = max(1, $endPage - 4);
                    ?>
                    <?php if ($currentPage > 1): ?>
                        <a class="tp-page" href="<?= htmlspecialchars($makePageUrl($currentPage - 1), ENT_QUOTES, 'UTF-8') ?>" aria-label="Previous page"><i class="fa-solid fa-chevron-left"></i></a>
                    <?php endif; ?>
                    <?php for ($p = $startPage; $p <= $endPage; $p++): ?>
                        <a class="tp-page <?= $p === $currentPage ? 'is-active' : '' ?>" href="<?= htmlspecialchars($makePageUrl($p), ENT_QUOTES, 'UTF-8') ?>" <?= $p === $currentPage ? 'aria-current="page"' : '' ?>><?= $p ?></a>
                    <?php endfor; ?>
                    <?php if ($currentPage < $totalPages): ?>
                        <a class="tp-page" href="<?= htmlspecialchars($makePageUrl($currentPage + 1), ENT_QUOTES, 'UTF-8') ?>" aria-label="Next page"><i class="fa-solid fa-chevron-right"></i></a>
                    <?php endif; ?>
                </div>
                <div class="tp-page-info">Showing <?= $offset + 1 ?>–<?= min($offset + $perPage, (int)$totalResearches) ?> of <?= (int)$totalResearches ?> publications</div>
            </nav>
        <?php endif; ?>
    <?php else: ?>
        <section class="tp-empty">
            <div class="tp-empty-icon"><i class="fa-regular fa-folder-open"></i></div>
            <h3><?= ($search !== '' || $strand !== '') ? 'No matching research' : 'No publications yet' ?></h3>
            <p><?= ($search !== '' || $strand !== '') ? 'Nothing matches the current search and strand filters. Clear them or try a broader keyword.' : 'This teacher has not contributed a research paper to the collection yet.' ?></p>
        </section>
    <?php endif; ?>
</div>
</main>
</div>

<button class="tp-theme-toggle" id="teacherThemeToggle" type="button" aria-label="Toggle theme"><i class="fa-solid fa-moon"></i></button>
<div class="tp-toast" id="teacherToast" role="status" aria-live="polite"></div>

<script>
window.RVTeacherProfile = { teacherId: <?= (int)$teacher_id ?> };
</script>
<script src="assets/js/teacher-profile.js?v=2" defer></script>
</body>
</html>
