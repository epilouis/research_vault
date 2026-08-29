<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';
require_once 'includes/submissions.php';
require_once 'includes/comment_reports.php';
require_once 'includes/ai.php';
require_once 'includes/research_awards.php';

// ========== FEEDBACK FUNCTIONS (embedded) ==========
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

    function get_website_stats() {
        global $conn;
        $stats = [];

        $table_check = $conn->query("SHOW TABLES LIKE 'website_reviews'");
        if ($table_check->num_rows == 0) {
            return [
                'avg_rating' => 0,
                'total_reviews' => 0,
                'recommend_percent' => 0,
                'distribution' => [5=>0,4=>0,3=>0,2=>0,1=>0],
                'navigation_avg' => 0,
                'search_avg' => 0,
                'performance_avg' => 0,
                'design_avg' => 0,
                'papers' => (int)$conn->query("SELECT COUNT(*) FROM researches")->fetch_row()[0],
                'users' => (int)$conn->query("SELECT COUNT(*) FROM users")->fetch_row()[0],
                'downloads' => (int)$conn->query("SELECT SUM(download_count) FROM researches")->fetch_row()[0] ?? 0,
                'paper_avg' => 4.7
            ];
        }

        $res = $conn->query("SELECT AVG(overall_rating) as avg_rating, COUNT(*) as total_reviews FROM website_reviews");
        $row = $res->fetch_assoc();
        $stats['avg_rating'] = round($row['avg_rating'] ?? 0, 1);
        $stats['total_reviews'] = (int)$row['total_reviews'];

        $res = $conn->query("SELECT COUNT(*) as total, SUM(CASE WHEN recommendation = 1 THEN 1 ELSE 0 END) as yes FROM website_reviews");
        $row = $res->fetch_assoc();
        $total = (int)$row['total'];
        $yes = (int)$row['yes'];
        $stats['recommend_percent'] = $total > 0 ? round(($yes / $total) * 100) : 0;

        $dist = [];
        for ($i = 5; $i >= 1; $i--) {
            $res = $conn->query("SELECT COUNT(*) as count FROM website_reviews WHERE overall_rating = $i");
            $row = $res->fetch_assoc();
            $dist[$i] = (int)$row['count'];
        }
        $stats['distribution'] = $dist;

        $cat = ['navigation', 'search', 'performance', 'design'];
        foreach ($cat as $c) {
            $res = $conn->query("SELECT AVG({$c}_rating) as avg FROM website_reviews");
            $row = $res->fetch_assoc();
            $stats[$c.'_avg'] = round($row['avg'] ?? 0, 1);
        }

        $stats['papers'] = (int)$conn->query("SELECT COUNT(*) FROM researches")->fetch_row()[0];
        $stats['users'] = (int)$conn->query("SELECT COUNT(*) FROM users")->fetch_row()[0];
        $stats['downloads'] = (int)$conn->query("SELECT SUM(download_count) FROM researches")->fetch_row()[0] ?? 0;
        $stats['paper_avg'] = 4.7;
        return $stats;
    }
}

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

// ========== EXISTING ANALYTICS ==========
$pageTitle = 'Dashboard';
$totalResearches = (int) $conn->query("SELECT COUNT(*) AS total FROM researches")->fetch_assoc()['total'];
$totalAdmins = (int) $conn->query("SELECT COUNT(*) AS total FROM users WHERE role='admin'")->fetch_assoc()['total'];
$totalUploadsYear = (int) $conn->query("SELECT COUNT(*) AS total FROM researches WHERE YEAR(uploaded_at)=YEAR(CURDATE())")->fetch_assoc()['total'];
$totalStrands = (int) $conn->query("SELECT COUNT(DISTINCT strand) AS total FROM researches")->fetch_assoc()['total'];
$totalAwardWinningResearch = 0;
if (rv_awards_table_exists($conn)) {
    try {
        $awardCountRow = $conn->query("SELECT COUNT(DISTINCT research_id) AS total FROM research_awards WHERE LOWER(competition_name) = 'luisaliksik'")->fetch_assoc();
        $totalAwardWinningResearch = (int)($awardCountRow['total'] ?? 0);
    } catch (Throwable $e) {
        error_log('Dashboard award count error: '.$e->getMessage());
    }
}

$attention = ['submissions'=>0,'revisions'=>0,'reports'=>0,'ai_upgrade'=>0,'ai_failed'=>0];
if (($role ?? '') === 'admin') {
    try {
        if (rv_ensure_submission_schema($conn)) {
            $attention['submissions']=(int)($conn->query("SELECT COUNT(*) c FROM research_submissions WHERE status='pending'")->fetch_assoc()['c']??0);
            $attention['revisions']=(int)($conn->query("SELECT COUNT(*) c FROM research_submissions WHERE status='revision_required'")->fetch_assoc()['c']??0);
        }
        if (rv_ensure_comment_reports_table($conn)) $attention['reports']=rv_pending_comment_report_count($conn);
        if (rv_ai_ensure_schema($conn)) {
            $engine=$conn->real_escape_string(rv_ai_engine_name());
            $row=$conn->query("SELECT SUM(status='indexed' AND (embedding_model IS NULL OR embedding_model<>'{$engine}')) upgrade_count,SUM(status='failed') failed_count FROM research_ai_index")->fetch_assoc()?:[];
            $attention['ai_upgrade']=(int)($row['upgrade_count']??0);$attention['ai_failed']=(int)($row['failed_count']??0);
        }
    } catch(Throwable $e){ error_log('Dashboard attention summary error: '.$e->getMessage()); }
}


$chartRows = $conn->query("SELECT YEAR(uploaded_at) AS year, COUNT(*) AS total FROM researches GROUP BY YEAR(uploaded_at) ORDER BY YEAR(uploaded_at)");
$chart_labels = [];
$chart_data = [];
while ($r = $chartRows->fetch_assoc()) {
    $chart_labels[] = $r['year'];
    $chart_data[] = (int)$r['total'];
}

$totalTeachers = $conn->query("SELECT COUNT(*) as total FROM users WHERE role = 'admin'")->fetch_assoc()['total'];
$teachersPerPage = 6;
$currentTeacherPage = isset($_GET['teacher_page']) ? max(1, intval($_GET['teacher_page'])) : 1;
$teacherOffset = ($currentTeacherPage - 1) * $teachersPerPage;

$teachers = $conn->query("
    SELECT u.id, 
           CONCAT(
               COALESCE(u.first_name, ''), 
               ' ', 
               COALESCE(u.middle_name, ''), 
               ' ', 
               COALESCE(u.last_name, '')
           ) AS name,
           u.profile_pic, 
           COUNT(r.id) AS uploads
    FROM users u
    LEFT JOIN researches r ON u.id = r.user_id
    WHERE u.role = 'admin'
    GROUP BY u.id
    ORDER BY u.last_name ASC, u.first_name ASC
    LIMIT $teachersPerPage OFFSET $teacherOffset
");

$topContributorQuery = $conn->query("
    SELECT u.id,
           CONCAT(
               COALESCE(u.first_name, ''), ' ',
               COALESCE(u.middle_name, ''), ' ',
               COALESCE(u.last_name, '')
           ) AS name,
           u.profile_pic,
           COUNT(r.id) AS uploads
    FROM users u
    LEFT JOIN researches r ON u.id = r.user_id
    WHERE u.role = 'admin'
    GROUP BY u.id
    ORDER BY uploads DESC
    LIMIT 1
");
if ($topContributorQuery && $topContributorQuery->num_rows > 0) {
    $topContributorData = $topContributorQuery->fetch_assoc();
    $topContributor = $topContributorData['name'];
    $topContributorPic = $topContributorData['profile_pic'];
    $topContributorUploads = (int)$topContributorData['uploads'];
} else {
    $topContributor = 'N/A';
    $topContributorPic = 'default.png';
    $topContributorUploads = 0;
}
$totalTeacherPages = ceil($totalTeachers / $teachersPerPage);

?>

<!DOCTYPE html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="color-scheme" content="light dark">
    <title>ResearchVault — <?php echo $pageTitle; ?></title>
    <link rel="stylesheet" href="assets/css/tailwind.css?v=7">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <link rel="stylesheet" href="assets/css/dashboard.css?v=7">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head>
<body>

<button id="themeToggle" aria-label="Toggle theme">🌓</button>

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
                                             class="w-full h-full object-cover profile-pic-img teacher-avatar-img" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='pfp.jpg';">
                        </div>
                    </div>
                    <div>
                        <h2 class="main-heading">Research Dashboard</h2>
                        <p class="text-lg mt-2">Welcome back, <span class="font-semibold" style="color: var(--primary-color);">
                            <?php 
                            if (isset($_SESSION['first_name']) && isset($_SESSION['last_name'])) {
                                echo htmlspecialchars($_SESSION['first_name'] . ' ' . $_SESSION['last_name']);
                            } else if (isset($name)) {
                                echo htmlspecialchars($name);
                            } else {
                                echo 'User';
                            }
                            ?>
                        </span></p>
                        <p class="text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role ?? 'user')); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <?php if (($role ?? '') === 'admin'): $attentionTotal=array_sum($attention); ?>
        <section class="glass-card p-6 mb-8" id="needs-attention">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4"><div><h3 class="text-xl font-bold" style="color:var(--primary-color)">⚡ Needs Attention</h3><p class="text-sm" style="color:var(--text-secondary)">One place for items that may need an administrator action.</p></div><div class="badge badge-purple"><?= (int)$attentionTotal ?> item<?= $attentionTotal===1?'':'s' ?></div></div>
            <?php if($attentionTotal===0):?><div class="p-4 rounded-xl" style="background:var(--hover-color);color:var(--text-secondary)">✨ Nothing urgent right now.</div><?php else:?><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <a href="admin_submission_reviews.php?status=pending" class="btn-action flex-col items-start no-underline"><span class="text-xl">📥 <?= (int)$attention['submissions'] ?></span><span class="text-xs">Pending submissions</span></a>
                <a href="admin_submission_reviews.php?status=revision_required" class="btn-action flex-col items-start no-underline"><span class="text-xl">🔄 <?= (int)$attention['revisions'] ?></span><span class="text-xs">Waiting on revisions</span></a>
                <a href="admin_comment_reports.php?status=pending" class="btn-action flex-col items-start no-underline"><span class="text-xl">🚩 <?= (int)$attention['reports'] ?></span><span class="text-xs">Comment reports</span></a>
                <a href="admin_ai_index.php" class="btn-action flex-col items-start no-underline"><span class="text-xl">🆙 <?= (int)$attention['ai_upgrade'] ?></span><span class="text-xs">AI index upgrades</span></a>
                <a href="admin_ai_index.php" class="btn-action flex-col items-start no-underline"><span class="text-xl">⚠️ <?= (int)$attention['ai_failed'] ?></span><span class="text-xs">AI index failures</span></a>
            </div><?php endif; ?>
        </section>
        <?php endif; ?>

        <!-- ====== TEACHERS SECTION (unchanged) ====== -->
        <div class="mb-12">
            <div class="flex justify-between items-center mb-8">
                <h3 class="main-heading">👨‍🏫 Research Mentors</h3>
                <?php if ($totalTeachers > $teachersPerPage): ?>
                <div class="text-sm">
                    Page <?php echo $currentTeacherPage; ?> of <?php echo $totalTeacherPages; ?>
                </div>
                <?php endif; ?>
            </div>
            
            <div id="teacherList" class="teachers-grid">
                <?php 
                while ($t = $teachers->fetch_assoc()): 
                    $profileFile = trim($t['profile_pic'] ?? '');
                    $teacherPic = (!empty($profileFile) && file_exists(__DIR__ . '/uploads/' . $profileFile))
                        ? 'uploads/' . $profileFile
                        : 'uploads/default.png';
                    $teacherName = preg_replace('/\s+/', ' ', trim($t['name']));
                ?>
                    <a href="teacher_profile.php?id=<?= (int)$t['id']; ?>" class="teacher-card hover-lift">
                        <div class="flex items-center gap-4">
                            <div class="relative">
                                <div class="relative w-16 h-16 rounded-full overflow-hidden border-3 border-purple-500">
                                    <?php if ($teacherPic): ?>
                                        <img src="<?= htmlspecialchars($teacherPic); ?>" 
                                             alt="<?= htmlspecialchars($teacherName); ?>" 
                                             class="w-full h-full object-cover" loading="lazy" decoding="async">
                                    <?php endif; ?>
                                </div>
                            </div>
                            <div class="flex-1 min-w-0">
                                <div class="font-bold text-lg leading-tight truncate">
                                    <?= htmlspecialchars($teacherName); ?>
                                </div>
                                <div class="text-sm font-semibold mt-1" style="color: var(--primary-color);">
                                    📚 <?= (int)$t['uploads']; ?> publications
                                </div>
                            </div>
                        </div>
                    </a>
                <?php endwhile; ?>
            </div>
            
            <?php if ($totalTeacherPages > 1): ?>
            <div class="pagination">
                <?php 
                if ($currentTeacherPage > 1): ?>
                    <a href="?teacher_page=1" class="page-btn">« First</a>
                <?php endif; ?>
                <?php if ($currentTeacherPage > 1): ?>
                    <a href="?teacher_page=<?php echo $currentTeacherPage - 1; ?>" class="page-btn">‹ Prev</a>
                <?php endif; ?>
                <?php 
                $maxPagesToShow = 5;
                $startPage = max(1, $currentTeacherPage - floor($maxPagesToShow / 2));
                $endPage = min($totalTeacherPages, $startPage + $maxPagesToShow - 1);
                if ($endPage - $startPage + 1 < $maxPagesToShow) {
                    $startPage = max(1, $endPage - $maxPagesToShow + 1);
                }
                for ($p = $startPage; $p <= $endPage; $p++): ?>
                    <a href="?teacher_page=<?php echo $p; ?>" 
                       class="page-btn <?php echo $p == $currentTeacherPage ? 'active' : ''; ?>">
                        <?php echo $p; ?>
                    </a>
                <?php endfor; ?>
                <?php if ($currentTeacherPage < $totalTeacherPages): ?>
                    <a href="?teacher_page=<?php echo $currentTeacherPage + 1; ?>" class="page-btn">Next ›</a>
                <?php endif; ?>
                <?php if ($currentTeacherPage < $totalTeacherPages): ?>
                    <a href="?teacher_page=<?php echo $totalTeacherPages; ?>" class="page-btn">Last »</a>
                <?php endif; ?>
            </div>
            <?php endif; ?>
        </div>

        <!-- ====== ANALYTICS GRID ====== -->
        <section class="dashboard-overview mb-12" aria-labelledby="dashboardOverviewTitle">
            <div class="dashboard-section-heading"><div><span class="dashboard-section-eyebrow">At a glance</span><h3 id="dashboardOverviewTitle" class="main-heading">Research overview</h3></div><a href="all_researches.php" class="btn-action dashboard-browse-link no-underline">Browse library →</a></div>
        <div class="analytics-grid">
            <div class="analytics-card hover-lift">
                <div class="icon">📚</div>
                <div class="text-sm mb-2 font-semibold">Total Research Papers</div>
                <div class="text-3xl font-bold" style="color: var(--primary-color);"><?php echo $totalResearches; ?></div>
                <div class="text-xs mt-2">All-time collection</div>
            </div>
            <div class="analytics-card hover-lift">
                <div class="icon">👨‍🏫</div>
                <div class="text-sm mb-2 font-semibold">Research Mentors</div>
                <div class="text-3xl font-bold" style="color: var(--primary-color);"><?php echo $totalAdmins; ?></div>
                <div class="text-xs mt-2">Active faculty</div>
            </div>
            <div class="analytics-card hover-lift p-4 flex flex-col items-center text-center">
                <div class="icon text-3xl mb-2">🏆</div>
                <div class="text-sm font-semibold mb-2">Top Contributor</div>
                <?php 
                    $profilePath = $topContributorPic && file_exists("uploads/".$topContributorPic) 
                        ? "uploads/".$topContributorPic 
                        : "uploads/default.png"; 
                ?>
                <img src="<?php echo $profilePath; ?>" 
                     alt="profile" 
                     class="w-24 h-24 rounded-full border-4 border-primary mb-3 shadow-lg" loading="lazy" decoding="async">
                <div class="text-lg font-bold mb-1" style="color: var(--primary-color);"><?php echo $topContributor; ?></div>
                <div class="text-xs text-gray-500">Uploads this year: <?php echo $topContributorUploads; ?></div>
            </div>
            <div class="analytics-card hover-lift">
                <div class="icon">🔬</div>
                <div class="text-sm mb-2 font-semibold">Academic Strands</div>
                <div class="text-3xl font-bold" style="color: var(--primary-color);"><?php echo $totalStrands; ?></div>
                <div class="text-xs mt-2">Diverse fields</div>
            </div>
            <a href="luisaliksik.php" class="analytics-card hover-lift no-underline" style="color:inherit;display:block;">
                <div class="icon">🏅</div>
                <div class="text-sm mb-2 font-semibold">Award-Winning Research</div>
                <div class="text-3xl font-bold" style="color:#d97706;"><?php echo $totalAwardWinningResearch; ?></div>
                <div class="text-xs mt-2">Luisaliksik recognitions →</div>
            </a>
            <?php if ($role === 'admin'): ?>
            <div class="analytics-card hover-lift" id="openGenerateCodeModal" role="button" tabindex="0" aria-label="Generate a registration code" style="cursor: pointer;">
                <div class="icon">🔑</div>
                <div class="text-sm mb-2 font-semibold">Generate Registration Code</div>
                <div class="text-3xl font-bold" style="color: var(--primary-color);">+</div>
                <div class="text-xs mt-2">Create student registration codes</div>
            </div>
            <div class="analytics-card hover-lift" style="cursor: pointer;">    
                <a href="admin_social.php" class="btn-action px-4 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 no-underline">
                    <i class="fas fa-share-alt"></i> Manage Social Links
                </a>
            </div>
            <?php endif; ?>
        </div>
        </section>

        <?php if (($role ?? '') === 'admin'): ?>
        <div class="rv-code-modal" id="registrationCodeModal" aria-hidden="true">
            <div class="rv-code-modal-panel" role="dialog" aria-modal="true" aria-labelledby="registrationCodeTitle">
                <button type="button" class="rv-code-modal-close" id="closeRegistrationCodeModal" aria-label="Close registration code dialog">&times;</button>
                <div class="rv-code-modal-icon" aria-hidden="true">KEY</div>
                <span class="dashboard-section-eyebrow">Administrator tool</span>
                <h2 id="registrationCodeTitle">Generate a registration code</h2>
                <p class="rv-code-modal-intro">Create an invite code for students to use during registration.</p>
                <form id="registrationCodeForm">
                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>">
                    <div class="rv-code-form-grid">
                        <div class="rv-code-field">
                            <label for="registrationCodeMaxUses">Maximum uses <span>Number of students</span></label>
                            <input id="registrationCodeMaxUses" name="max_uses" type="number" min="1" max="1000" value="1" required>
                        </div>
                        <div class="rv-code-field">
                            <label for="registrationCodeExpires">Expiration <span>Optional</span></label>
                            <input id="registrationCodeExpires" name="expires_at" type="datetime-local">
                        </div>
                    </div>
                    <p id="registrationCodeStatus" class="rv-code-status" role="status" aria-live="polite"></p>
                    <button type="submit" class="btn-gradient" id="generateRegistrationCodeButton">Generate code</button>
                </form>
                <div class="rv-generated-code" id="generatedRegistrationCode" hidden>
                    <div><span>New registration code</span><strong id="generatedRegistrationCodeValue"></strong></div>
                    <button type="button" class="btn-action" id="copyRegistrationCode"><span aria-hidden="true">⧉</span> Copy code</button>
                </div>
            </div>
        </div>
        <?php endif; ?>

        <!-- ====== CHART SECTION ====== -->
        <?php
        $chartQuery = "SELECT year, COUNT(*) as count FROM researches GROUP BY year ORDER BY year ASC";
        $chartResult = $conn->query($chartQuery);
        $years = [];
        $counts = [];
        $colors = [];
        $primaryColors = ['rgba(124, 58, 237, 0.7)', 'rgba(139, 92, 246, 0.7)', 'rgba(124, 58, 237, 0.5)'];
        $hoverColorsArr = ['rgba(124, 58, 237, 0.9)', 'rgba(139, 92, 246, 0.9)', 'rgba(124, 58, 237, 0.7)'];
        if ($chartResult && $chartResult->num_rows > 0) {
            $i = 0;
            while($row = $chartResult->fetch_assoc()) {
                $years[] = $row['year'];
                $counts[] = $row['count'];
                $colors[] = $primaryColors[$i % count($primaryColors)];
                $hoverColorsArr[] = $hoverColorsArr[$i % count($hoverColorsArr)];
                $i++;
            }
        } else {
            $years = [date('Y')];
            $counts = [0];
            $colors = [$primaryColors[0]];
            $hoverColorsArr = [$hoverColorsArr[0]];
        }
        ?>
        <div class="chart-container hover-lift">
            <div class="flex justify-between items-center mb-6">
                <h3 class="font-bold text-xl" style="color: var(--primary-color);">📊 Research Publications by Year</h3>
                <div class="flex items-center gap-2 text-sm">
                    <div class="flex items-center gap-1">
                        <div class="w-3 h-3 rounded-full" style="background: <?php echo $primaryColors[0]; ?>"></div>
                        <span>Researches</span>
                    </div>
                </div>
            </div>
            <div style="height:250px; min-height:250px; position: relative;">
                <canvas id="yearChart"></canvas>
            </div>
            <div class="mt-4 pt-4 border-t" style="border-color: var(--border-color);">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div class="text-center">
                        <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo array_sum($counts); ?></div>
                        <div class="text-sm" style="color: var(--text-secondary);">Total Researches</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo count($years); ?></div>
                        <div class="text-sm" style="color: var(--text-secondary);">Years Covered</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo max($counts); ?></div>
                        <div class="text-sm" style="color: var(--text-secondary);">Most in a Year</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold" style="color: var(--primary-color);"><?php echo number_format(array_sum($counts) / count($years), 1); ?></div>
                        <div class="text-sm" style="color: var(--text-secondary);">Average per Year</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ====== COMMUNITY SATISFACTION CARD (BOTTOM) ====== -->
        <?php
        $stats = get_website_stats();
        ?>
        <div class="glass-card p-6 hover-lift mt-8">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Research Vault Community Satisfaction</h3>
            <div class="flex flex-wrap items-center gap-4 mb-4">
                <div class="flex items-center gap-1 text-3xl">
                    <?php for ($i = 1; $i <= 5; $i++): ?>
                        <span class="<?= $i <= round($stats['avg_rating']) ? 'text-yellow-400' : 'text-gray-300' ?>">★</span>
                    <?php endfor; ?>
                </div>
                <span class="text-2xl font-bold text-gray-900 dark:text-white"><?= number_format($stats['avg_rating'], 1) ?> / 5</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div class="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
                    <span class="text-2xl">✔</span>
                    <p class="text-lg font-semibold text-gray-800 dark:text-gray-200"><?= $stats['recommend_percent'] ?>%</p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">of users recommend this website</p>
                </div>
                <div class="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
                    <span class="text-2xl">📊</span>
                    <p class="text-lg font-semibold text-gray-800 dark:text-gray-200"><?= $stats['total_reviews'] ?></p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">Verified Student Reviews</p>
                </div>
                <div class="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
                    <span class="text-2xl">🏆</span>
                    <p class="text-lg font-semibold text-gray-800 dark:text-gray-200"><?= number_format($stats['avg_rating'], 1) ?></p>
                    <p class="text-sm text-gray-600 dark:text-gray-400">Average Website Rating</p>
                </div>
            </div>

            <!-- Rating Distribution -->
            <div class="space-y-1 mb-6">
                <?php foreach ($stats['distribution'] as $stars => $count): ?>
                    <div class="flex items-center gap-2 text-sm">
                        <span class="w-16 text-right font-medium text-gray-700 dark:text-gray-300"><?= $stars ?> ★</span>
                        <div class="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div class="h-full bg-yellow-400 rounded-full" style="width: <?= $stats['total_reviews'] > 0 ? round(($count / $stats['total_reviews']) * 100) : 0 ?>%"></div>
                        </div>
                        <span class="w-16 text-gray-600 dark:text-gray-400"><?= round(($count / max(1, $stats['total_reviews'])) * 100) ?>%</span>
                    </div>
                <?php endforeach; ?>
            </div>

            <!-- Category Averages -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <div><span class="font-medium">Navigation:</span> <?= number_format($stats['navigation_avg'], 1) ?> ★</div>
                <div><span class="font-medium">Search:</span> <?= number_format($stats['search_avg'], 1) ?> ★</div>
                <div><span class="font-medium">Performance:</span> <?= number_format($stats['performance_avg'], 1) ?> ★</div>
                <div><span class="font-medium">Design:</span> <?= number_format($stats['design_avg'], 1) ?> ★</div>
            </div>
        </div>

        <!-- ====== FEEDBACK MODAL ====== -->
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
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Ease of Navigation</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="navigation">
                                    <span class="star cursor-pointer" data-value="1">☆</span>
                                    <span class="star cursor-pointer" data-value="2">☆</span>
                                    <span class="star cursor-pointer" data-value="3">☆</span>
                                    <span class="star cursor-pointer" data-value="4">☆</span>
                                    <span class="star cursor-pointer" data-value="5">☆</span>
                                </div>
                                <input type="hidden" name="navigation" value="0" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Search Functionality</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="search">
                                    <span class="star cursor-pointer" data-value="1">☆</span>
                                    <span class="star cursor-pointer" data-value="2">☆</span>
                                    <span class="star cursor-pointer" data-value="3">☆</span>
                                    <span class="star cursor-pointer" data-value="4">☆</span>
                                    <span class="star cursor-pointer" data-value="5">☆</span>
                                </div>
                                <input type="hidden" name="search" value="0" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">Website Performance</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="performance">
                                    <span class="star cursor-pointer" data-value="1">☆</span>
                                    <span class="star cursor-pointer" data-value="2">☆</span>
                                    <span class="star cursor-pointer" data-value="3">☆</span>
                                    <span class="star cursor-pointer" data-value="4">☆</span>
                                    <span class="star cursor-pointer" data-value="5">☆</span>
                                </div>
                                <input type="hidden" name="performance" value="0" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300">UI &amp; Design</label>
                                <div class="flex gap-1 text-xl star-rating" data-target="design">
                                    <span class="star cursor-pointer" data-value="1">☆</span>
                                    <span class="star cursor-pointer" data-value="2">☆</span>
                                    <span class="star cursor-pointer" data-value="3">☆</span>
                                    <span class="star cursor-pointer" data-value="4">☆</span>
                                    <span class="star cursor-pointer" data-value="5">☆</span>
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
    document.addEventListener('DOMContentLoaded', function() {
    const yearCtx = document.getElementById('yearChart').getContext('2d');
    
    // Prepare chart data
    const years = <?php echo json_encode($years); ?>;
    const counts = <?php echo json_encode($counts); ?>;
    const colors = <?php echo json_encode($colors); ?>;
    const hoverColors = <?php echo json_encode($hoverColorsArr ?? $colors); ?>;
    
    // Create gradient for each bar
    const gradients = years.map((year, index) => {
        const gradient = yearCtx.createLinearGradient(0, 0, 0, 250);
        gradient.addColorStop(0, colors[index].replace('0.7', '0.8'));
        gradient.addColorStop(1, colors[index].replace('0.7', '0.4'));
        return gradient;
    });
    
    // Get theme for chart colors
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const textColor = isDark ? '#F8FAFC' : '#1F2937';
    const secondaryTextColor = isDark ? '#CBD5E1' : '#6B7280';
    
    // Create the chart
    const yearChart = new Chart(yearCtx, {
        type: 'bar',
        data: {
            labels: years,
            datasets: [{
                label: 'Research Publications',
                data: counts,
                backgroundColor: gradients,
                borderColor: colors.map(color => color.replace('0.7', '1')),
                borderWidth: 1,
                borderRadius: 6,
                hoverBackgroundColor: hoverColors,
                hoverBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: isDark ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                    titleColor: isDark ? '#F8FAFC' : '#1F2937',
                    bodyColor: isDark ? '#CBD5E1' : '#6B7280',
                    borderColor: isDark ? 'rgba(124, 58, 237, 0.3)' : 'rgba(124, 58, 237, 0.2)',
                    borderWidth: 1,
                    padding: 12,
                    boxPadding: 6,
                    callbacks: {
                        label: function(context) {
                            const count = context.raw;
                            const year = context.label;
                            return `${year}: ${count} research${count !== 1 ? 'es' : ''}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            weight: '500'
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor,
                        precision: 0,
                        callback: function(value) {
                            if (value % 1 === 0) {
                                return value;
                            }
                        }
                    },
                    title: {
                        display: true,
                        text: 'Number of Publications',
                        color: secondaryTextColor,
                        font: {
                            size: 12
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });
    
    // Update chart colors when theme changes
document.getElementById('themeToggle').addEventListener('click', function() {
        setTimeout(() => {
            const isDarkNow = document.documentElement.getAttribute('data-theme') === 'dark';
            const newGridColor = isDarkNow ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
            const newTextColor = isDarkNow ? '#F8FAFC' : '#1F2937';
            const newSecondaryTextColor = isDarkNow ? '#CBD5E1' : '#6B7280';
            
            yearChart.options.scales.x.grid.color = newGridColor;
            yearChart.options.scales.y.grid.color = newGridColor;
            yearChart.options.scales.x.ticks.color = newTextColor;
            yearChart.options.scales.y.ticks.color = newTextColor;
            yearChart.options.scales.y.title.color = newSecondaryTextColor;
            yearChart.options.plugins.tooltip.backgroundColor = isDarkNow ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)';
            yearChart.options.plugins.tooltip.titleColor = isDarkNow ? '#F8FAFC' : '#1F2937';
            yearChart.options.plugins.tooltip.bodyColor = isDarkNow ? '#CBD5E1' : '#6B7280';
            
            yearChart.update();
        }, 100);
    });
    
    // Add click functionality to bars
    yearChart.canvas.addEventListener('click', function(evt) {
        const points = yearChart.getElementsAtEventForMode(evt, 'nearest', { intersect: true }, true);
        if (points.length) {
            const firstPoint = points[0];
            const year = yearChart.data.labels[firstPoint.index];
            const count = yearChart.data.datasets[0].data[firstPoint.index];
            
            // Show toast notification
            showToast(`Year ${year}: ${count} research${count !== 1 ? 'es' : ''} published`, 'info');
            
            // Optional: Navigate to filtered view of researches for that year
            // window.location.href = `all_researches.php?year=${year}`;
        }
    });
});

const registrationCodeCard = document.getElementById('openGenerateCodeModal');
const registrationCodeModal = document.getElementById('registrationCodeModal');
const registrationCodeForm = document.getElementById('registrationCodeForm');
const closeRegistrationCodeModal = document.getElementById('closeRegistrationCodeModal');
const registrationCodeStatus = document.getElementById('registrationCodeStatus');
const generatedRegistrationCode = document.getElementById('generatedRegistrationCode');
const generatedRegistrationCodeValue = document.getElementById('generatedRegistrationCodeValue');
const copyRegistrationCode = document.getElementById('copyRegistrationCode');
let registrationCodePreviousFocus = null;
function closeRegistrationCodeDialog() {
    if (!registrationCodeModal) return;
    registrationCodeModal.classList.remove('open');
    registrationCodeModal.setAttribute('aria-hidden', 'true');
    registrationCodePreviousFocus?.focus({ preventScroll: true });
}
if (registrationCodeCard && registrationCodeModal) {
    const openRegistrationCodeDialog = () => {
        registrationCodePreviousFocus = document.activeElement;
        registrationCodeModal.classList.add('open');
        registrationCodeModal.setAttribute('aria-hidden', 'false');
        document.getElementById('registrationCodeMaxUses')?.focus();
    };
    registrationCodeCard.addEventListener('click', openRegistrationCodeDialog);
    registrationCodeCard.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openRegistrationCodeDialog(); } });
    closeRegistrationCodeModal?.addEventListener('click', closeRegistrationCodeDialog);
    registrationCodeModal.addEventListener('click', (event) => { if (event.target === registrationCodeModal) closeRegistrationCodeDialog(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && registrationCodeModal.classList.contains('open')) closeRegistrationCodeDialog(); });
}
registrationCodeForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = document.getElementById('generateRegistrationCodeButton');
    if (button) { button.disabled = true; button.textContent = 'Generating...'; }
    if (registrationCodeStatus) registrationCodeStatus.textContent = '';
    try {
        const response = await fetch('ajax_generate_code.php', { method: 'POST', credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' }, body: new FormData(registrationCodeForm) });
        const raw = await response.text();
        if (!raw.trim()) throw new Error(`Server returned an empty response (${response.status}).`);
        let data;
        try {
            data = JSON.parse(raw);
        } catch (parseError) {
            console.error('Invalid registration-code server response:', raw);
            throw new Error('The server returned an invalid response.');
        }
        if (!response.ok || !data.success) throw new Error(data.message || 'Unable to generate a registration code.');
        generatedRegistrationCode.hidden = false;
        generatedRegistrationCodeValue.textContent = data.code;
        registrationCodeStatus.textContent = data.message;
        window.RVUX?.toast(data.message, 'success');
    } catch (error) {
        if (registrationCodeStatus) registrationCodeStatus.textContent = error.message;
        window.RVUX?.toast(error.message, 'error');
    } finally {
        if (button) { button.disabled = false; button.textContent = 'Generate code'; }
    }
});
copyRegistrationCode?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(generatedRegistrationCodeValue.textContent); window.RVUX?.toast('Registration code copied.', 'success'); }
    catch (_) { window.RVUX?.toast('Copy failed. Select the code manually.', 'error'); }
});
// ====== THEME TOGGLE (from all_researches) ======
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
let currentTheme = localStorage.getItem('theme');

if (!currentTheme) {
    currentTheme = prefersDarkScheme.matches ? 'dark' : 'light';
}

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

// ====== MOBILE SIDEBAR ======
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

// ====== FEEDBACK MODAL CONTROLS ======
document.addEventListener('DOMContentLoaded', function() {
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

    modal.addEventListener('click', function(e) {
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
                showToast('Please rate all categories before submitting.', 'error');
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
                showToast('Network error. Please check your connection and try again.', 'error');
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
                showToast(message, 'error');
            } else if (!data || typeof data.success !== 'boolean') {
                showToast('The server returned an invalid response. Please try again.', 'error');
            } else if (data.success) {
                showToast(data.message || 'Thank you for your feedback!', 'success');
                closeModal();
            } else {
                showToast(data.message || 'Unable to submit feedback.', 'error');
            }

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = origText;
            }
        });
    }
  
});


// ====== HELPER: showToast ======
if (typeof showToast !== 'function') {
    function showToast(message, type = 'info') {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.className = 'toast fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 border-l-4 ' + 
            (type === 'error' ? 'border-red-500' : 'border-green-500');
        toast.innerHTML = `
            <div class="flex items-center gap-3">
                <span>${type === 'error' ? '❌' : '✅'}</span>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="text-gray-500 hover:text-gray-700">×</button>
            </div>
        `;
        document.body.appendChild(toast);
        setTimeout(() => { if (toast.parentElement) toast.remove(); }, 5000);
    }
}
</script>
</body>
</html>
