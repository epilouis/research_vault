<?php
// research.php - protected PDF viewer with traceable access watermark

ob_start();
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';
require_once 'includes/ai.php';
require_once 'includes/research_awards.php';

$pageTitle = 'Research Details';
$success_message = '';
$error_message = '';
if (!isset($_SESSION['research_views'])) {
    $_SESSION['research_views'] = 0;
}
$_SESSION['research_views']++;
$doi = isset($_GET['doi']) ? trim($_GET['doi']) : '';
if (empty($doi)) {
    header('Location: all_researches.php');
    ob_end_clean();
    exit();
}

$stmt = $conn->prepare("SELECT id FROM researches WHERE doi = ?");
$stmt->bind_param("s", $doi);
$stmt->execute();
$result = $stmt->get_result();
if ($result->num_rows === 0) {
    ob_end_clean();
    die('Research not found.');
}
$research = $result->fetch_assoc();
$research_id = $research['id'];
$stmt->close();

$user_id = $_SESSION['user_id'];
$userStmt = $conn->prepare("SELECT role, email, first_name, middle_name, last_name, profile_pic FROM users WHERE id = ? LIMIT 1");
$userStmt->bind_param('i', $user_id);
$userStmt->execute();
$user = $userStmt->get_result()->fetch_assoc();
$userStmt->close();

if ($user) {
    $profilePic = !empty($user['profile_pic']) && file_exists('uploads/' . $user['profile_pic'])
        ? 'uploads/' . $user['profile_pic']
        : 'uploads/default.png';
    $name = trim($user['first_name'] . ' ' . (!empty($user['middle_name']) ? $user['middle_name'] . ' ' : '') . $user['last_name']);
    if (empty(trim($name))) $name = $user['email'];
    $role = isset($user['role']) ? $user['role'] : 'student';
    $email = $user['email'];
} else {
    $profilePic = 'uploads/default.png';
    $name = 'Unknown User';
    $role = 'student';
    $email = 'unknown@example.com';
}

// POST handling (rating, comments, delete) - unchanged
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    rv_require_csrf();
    if (isset($_POST['rating'])) {
        $rating = intval($_POST['rating']);
        if ($rating >= 1 && $rating <= 5) {
            $checkStmt = $conn->prepare("SELECT id FROM ratings WHERE user_id = ? AND research_id = ?");
            $checkStmt->bind_param("ii", $_SESSION['user_id'], $research_id);
            $checkStmt->execute();
            $checkResult = $checkStmt->get_result();
            if ($checkResult->num_rows > 0) {
                $updateStmt = $conn->prepare("UPDATE ratings SET rating = ? WHERE user_id = ? AND research_id = ?");
                $updateStmt->bind_param("iii", $rating, $_SESSION['user_id'], $research_id);
                if ($updateStmt->execute()) $success_message = "Rating updated successfully!";
                $updateStmt->close();
            } else {
                $insertStmt = $conn->prepare("INSERT INTO ratings (user_id, research_id, rating) VALUES (?, ?, ?)");
                $insertStmt->bind_param("iii", $_SESSION['user_id'], $research_id, $rating);
                if ($insertStmt->execute()) $success_message = "Rating submitted successfully!";
                $insertStmt->close();
            }
            header("Location: research.php?doi=" . urlencode($doi));
            ob_end_clean();
            exit();
        }
    }
    if (isset($_POST['comment']) && !empty(trim($_POST['comment']))) {
        $comment = trim($_POST['comment']);
        $parent_id = isset($_POST['parent_id']) ? intval($_POST['parent_id']) : 0;
        if ($parent_id > 0) {
            $commentStmt = $conn->prepare("INSERT INTO comments (user_id, research_id, comment, parent_id) VALUES (?, ?, ?, ?)");
            $commentStmt->bind_param("iisi", $_SESSION['user_id'], $research_id, $comment, $parent_id);
        } else {
            $commentStmt = $conn->prepare("INSERT INTO comments (user_id, research_id, comment) VALUES (?, ?, ?)");
            $commentStmt->bind_param("iis", $_SESSION['user_id'], $research_id, $comment);
        }
        if ($commentStmt->execute()) $success_message = "Comment posted successfully!";
        else $error_message = "Failed to post comment. Please try again.";
        $commentStmt->close();
        header("Location: research.php?doi=" . urlencode($doi));
        ob_end_clean();
        exit();
    }
    if (isset($_POST['delete_comment'])) {
        $comment_id = intval($_POST['delete_comment']);
        $result = deleteComment($conn, $comment_id, $_SESSION['user_id'], $role);
        if ($result['success']) $success_message = $result['message'];
        else $error_message = $result['message'];
        header("Location: research.php?doi=" . urlencode($doi));
        ob_end_clean();
        exit();
    }
}

// Fetch research details - including uploader's email
$stmt = $conn->prepare("SELECT r.id, r.user_id, r.title, r.authors, r.abstract, r.strand, r.year, r.doi, r.pdf_path, r.uploaded_at,
       CONCAT(u.first_name, ' ', CASE WHEN u.middle_name IS NOT NULL AND u.middle_name != '' THEN CONCAT(u.middle_name, ' ') ELSE '' END, u.last_name) as uploader
FROM researches r JOIN users u ON r.user_id = u.id WHERE r.doi = ?");
$stmt->bind_param("s", $doi);
$stmt->execute();
$research = $stmt->get_result()->fetch_assoc();
$stmt->close();

$ratingData = getAverageRating($conn, $research['id']);
$userRating = getUserRating($conn, $user_id, $research['id']);
$nested_comments = getNestedComments($conn, $research['id']);
$researchAwards = rv_get_research_awards($conn, (int)$research['id']);
$csrfToken = rv_csrf_token();
$aiCoverage = rv_ai_research_coverage($conn, (int)$research['id']);
$similarResearches = [];
try {
    $sim = $conn->prepare("SELECT id,title,authors,strand,year,doi,abstract FROM researches WHERE id<>? AND (strand=? OR year=?) ORDER BY (strand=?) DESC, ABS(year-?) ASC, uploaded_at DESC LIMIT 3");
    $rid=(int)$research['id'];$strand=(string)$research['strand'];$yr=(int)$research['year'];
    $sim->bind_param('isisi',$rid,$strand,$yr,$strand,$yr);$sim->execute();$similarResearches=$sim->get_result()->fetch_all(MYSQLI_ASSOC);$sim->close();
} catch(Throwable $e){ error_log('ResearchVault similar research lookup error: '.$e->getMessage()); }
$aiQuickQuestions = [
    'Summarize this research: ' . (string)$research['title'],
    'What methodology was used in the research titled "' . (string)$research['title'] . '"?',
    'What were the major findings of the research titled "' . (string)$research['title'] . '"?',
    'What limitations or recommendations are mentioned in the research titled "' . (string)$research['title'] . '"?'
];


// Citation generator uses the metadata already stored in ResearchVault.
$citationInstitution = 'Luis Y. Ferrer Jr. Senior High School';
$citationAuthors = rtrim(trim((string)($research['authors'] ?: $research['uploader'])), " .");
$citationTitle = rtrim(trim((string)$research['title']), " .");
$citationYear = !empty($research['year']) ? (int)$research['year'] : (int)date('Y', strtotime($research['uploaded_at']));
$scheme = rv_is_https() ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'] ?? 'localhost';
$baseDir = rtrim(str_replace('\\', '/', dirname($_SERVER['PHP_SELF'] ?? '/')), '/');
$citationUrl = $scheme . '://' . $host . ($baseDir ? $baseDir : '') . '/research.php?doi=' . rawurlencode($research['doi']);
$citationApa = $citationAuthors . '. (' . $citationYear . '). ' . $citationTitle . ' [Research paper]. ' . $citationInstitution . '. ' . $citationUrl;
$citationMla = $citationAuthors . '. “' . $citationTitle . '.” ' . $citationInstitution . ', ' . $citationYear . '. ResearchVault, ' . $citationUrl . '.';
$citationChicago = $citationAuthors . '. “' . $citationTitle . '.” Research paper, ' . $citationInstitution . ', ' . $citationYear . '. ' . $citationUrl . '.';
$currentPageFile = 'research.php';
?>
<!doctype html>
<html lang="en">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light dark">
<title>ResearchVault — <?php echo $pageTitle; ?></title>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<!-- PDF.js library -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap">
<link rel="stylesheet" href="assets/css/research.css?v=7">
<link rel="stylesheet" href="assets/css/awards.css?v=1">
<link rel="stylesheet" href="assets/react-comments/research-comments.css?v=2">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=1"><script src="assets/js/rv-ux.js?v=1" defer></script></head>
<body>
<button id="themeToggle" class="theme-toggle" aria-label="Toggle theme">🌓</button>

<div class="app-container">
    <!-- Sidebar -->
    <?php include 'includes/sidebar.php'; ?>

    <!-- Main Content -->
    <main class="right-panel" id="main-content">
        <?php if ($success_message): ?>
        <div class="toast success" id="successToast">✅ <?php echo htmlspecialchars($success_message); ?></div>
        <?php endif; ?>
        <?php if ($error_message): ?>
        <div class="toast error" id="errorToast">❌ <?php echo htmlspecialchars($error_message); ?></div>
        <?php endif; ?>

        <div class="dashboard-header">
            <div class="header-content">
                <div class="flex items-center gap-4 mb-4">
                    <button id="hamburger" class="hamburger" aria-label="Open menu">☰</button>
                    <div class="relative">
                        <div class="relative w-14 h-14 rounded-full overflow-hidden border-3 border-purple-500">
                            <img src="<?= htmlspecialchars($profilePic); ?>" alt="Profile Picture" class="w-full h-full object-cover">
                        </div>
                    </div>
                    <div>
                        <h2 class="main-heading">Research Details</h2>
                        <p class="text-lg mt-2">Welcome back, <span class="font-semibold" style="color: var(--primary-color);"><?php echo htmlspecialchars($name); ?></span></p>
                        <p class="text-sm mt-1">Role: <?php echo htmlspecialchars(ucfirst($role)); ?></p>
                    </div>
                </div>
            </div>
        </div>

        <div class="max-w-4xl mx-auto">
            <!-- Research Details Card -->
            <div class="glass-card mb-6">
                <?php if (!empty($researchAwards)): ?>
                <div class="rv-award-strip mb-5">
                    <div class="rv-award-kicker">🏆 Award-Winning Research</div>
                    <div class="rv-award-sub">This paper has been recognized in a research competition.</div>
                    <div class="rv-award-badges">
                        <?php foreach ($researchAwards as $award): ?>
                        <span class="rv-award-badge<?= rv_is_luisaliksik_award($award) ? ' rv-award-luisaliksik' : '' ?>">
                            <span class="rv-award-medal"><?= rv_award_medal($award['placement'] ?? '', $award['award_title'] ?? '') ?></span>
                            <span><?= htmlspecialchars((string)$award['competition_name']) ?> <?= (int)$award['competition_year'] ?><?php if (rv_award_summary($award) !== ''): ?> · <?= htmlspecialchars(rv_award_summary($award)) ?><?php endif; ?></span>
                        </span>
                        <?php endforeach; ?>
                    </div>
                </div>
                <?php endif; ?>
                <h1 class="text-3xl font-bold mb-4" style="color: var(--primary-color);"><?php echo htmlspecialchars($research['title']); ?></h1>
                <div class="flex flex-wrap gap-2 mb-4">
                    <span class="badge badge-purple">🎓 <?php echo htmlspecialchars($research['strand']); ?></span>
                    <span class="badge badge-yellow">📅 <?php echo formatDate($research['uploaded_at']); ?></span>
                    <span class="badge" style="background: rgba(59, 130, 246, 0.15); color: #3b82f6; border-color: rgba(59, 130, 246, 0.3);">📅 Year: <?php echo $research['year']; ?></span>
                    <span class="badge" style="background: rgba(34, 197, 94, 0.15); color: #22c55e; border-color: rgba(34, 197, 94, 0.3);">🔑 DOI: <?php echo htmlspecialchars($research['doi']); ?></span>
                </div>
                <div class="mb-4">
                    <p class="mb-2"><span class="font-semibold">📝 Authors:</span> <?php echo htmlspecialchars($research['authors']); ?></p>
                    <p class="mb-2"><span class="font-semibold">👤 Uploaded by:</span> <?php echo htmlspecialchars($research['uploader']); ?></p>
                </div>
                <div class="research-hub">
                    <section class="hub-panel">
                        <div class="flex items-center justify-between gap-2"><h4>🧠 AI Coverage</h4><span class="coverage-badge <?= htmlspecialchars(rv_ai_coverage_class($aiCoverage)) ?>"><?= htmlspecialchars((string)$aiCoverage['emoji']) ?> <?= htmlspecialchars((string)$aiCoverage['label']) ?></span></div>
                        <p class="text-sm mt-2" style="color:var(--text-secondary)"><?= htmlspecialchars((string)$aiCoverage['message']) ?></p>
                        <div class="coverage-sections"><span>Methodology <?= !empty($aiCoverage['sections']['methodology'])?'✓':'—' ?></span><span>Results <?= !empty($aiCoverage['sections']['results'])?'✓':'—' ?></span><span>Conclusion <?= !empty($aiCoverage['sections']['conclusion'])?'✓':'—' ?></span><span><?= (int)$aiCoverage['chunk_count'] ?> chunks</span></div>
                    </section>
                    <section class="hub-panel">
                        <h4>✨ Ask about this research</h4><p class="text-sm" style="color:var(--text-secondary)">Jump into Ask Research Vault with this paper already named in the question.</p>
                        <div class="quick-ask-grid"><?php foreach($aiQuickQuestions as $i=>$q):?><a class="quick-ask" href="ask_research_vault.php?q=<?= urlencode($q) ?>"><?= ['📝 Summarize','🔬 Methodology','📊 Findings','⚠️ Limitations'][ $i ] ?></a><?php endforeach;?></div>
                    </section>
                </div>

                <div class="mb-6">
                    <h3 class="text-xl font-semibold mb-2">Abstract</h3>
                    <p class="text-justify leading-relaxed"><?php echo nl2br(htmlspecialchars($research['abstract'])); ?></p>
                </div>

                <?php if (!empty($research['pdf_path']) && file_exists($research['pdf_path'])): ?>
                <div class="flex gap-3 flex-wrap">
                    <?php if ($role === 'admin'): // Only admins can download ?>
                    <a href="download_pdf.php?doi=<?php echo urlencode($research['doi']); ?>" class="btn-gradient">📥 Download PDF</a>
                    <?php endif; ?>
                    <button onclick="openPdfViewer('<?php echo $research['id']; ?>')"
                            class="btn-action px-4 py-2 rounded-lg font-medium flex items-center gap-2">
                        🔏 View Protected PDF
                    </button>
                </div>
                <p class="text-xs mt-3" style="color: var(--text-secondary);">Protected viewing uses a short-lived session and a traceable Access ID watermark. Screenshots cannot be completely prevented, but redistributed images can retain the session trace.</p>
                <?php endif; ?>
            </div>

            <!-- Citation Generator -->
            <div class="glass-card mb-6" id="citationGenerator">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                    <div>
                        <h3 class="text-xl font-semibold">📚 Citation Generator</h3>
                        <p class="text-sm mt-1" style="color: var(--text-secondary);">Generate a reference from this research's stored metadata.</p>
                    </div>
                    <select id="citationStyle" class="form-input md:w-48">
                        <option value="apa">APA 7th</option>
                        <option value="mla">MLA 9th</option>
                        <option value="chicago">Chicago</option>
                    </select>
                </div>
                <textarea id="citationText" class="form-input w-full" rows="4" readonly></textarea>
                <div class="flex flex-wrap items-center gap-3 mt-3">
                    <button type="button" id="copyCitation" class="btn-gradient">📋 Copy Citation</button>
                    <span id="citationCopyStatus" class="text-sm" style="color: var(--text-secondary);"></span>
                </div>
                <p class="text-xs mt-3" style="color: var(--text-secondary);">Note: author names are taken exactly as stored in Research Vault. Review the final formatting before submitting academic work.</p>
            </div>

            <?php if($similarResearches): ?>
            <div class="glass-card mb-6">
                <div class="flex items-center justify-between gap-3 mb-4"><div><h3 class="text-xl font-semibold">🔗 Similar Research</h3><p class="text-sm mt-1" style="color:var(--text-secondary)">Related by strand/year to help you continue exploring the repository.</p></div><a href="all_researches.php?strand=<?= urlencode((string)$research['strand']) ?>" class="text-purple-600 font-semibold text-sm no-underline">See more →</a></div>
                <div class="similar-grid"><?php foreach($similarResearches as $sr):?><a class="similar-card" href="research.php?doi=<?= urlencode((string)$sr['doi']) ?>"><div class="text-xs" style="color:var(--text-secondary)"><?= htmlspecialchars((string)$sr['strand']) ?> · <?= (int)$sr['year'] ?></div><div class="font-bold mt-1"><?= htmlspecialchars((string)$sr['title']) ?></div><div class="text-xs mt-2" style="color:var(--text-secondary)"><?= htmlspecialchars((string)$sr['authors']) ?></div></a><?php endforeach;?></div>
            </div>
            <?php endif; ?>

            <!-- Rating Section -->
            <div class="glass-card mb-6">
                <h3 class="text-xl font-semibold mb-4">⭐ Ratings</h3>
                <div class="flex items-center gap-4 mb-6">
                    <div class="text-center">
                        <div id="ratingAverage" class="text-4xl font-bold" style="color: var(--primary-color);"><?php echo $ratingData['average']; ?></div>
                        <div id="ratingAverageStars" class="flex items-center justify-center mt-1">
                            <?php
                            $average = $ratingData['average'];
                            for ($i = 1; $i <= 5; $i++):
                                if ($i <= floor($average)): ?>
                                    <span class="text-yellow-500 text-xl">★</span>
                                <?php elseif ($i - 0.5 <= $average): ?>
                                    <span class="text-yellow-500 text-xl">⭐</span>
                                <?php else: ?>
                                    <span class="text-gray-300 text-xl">★</span>
                                <?php endif;
                            endfor; ?>
                        </div>
                        <p id="ratingCount" class="text-sm mt-1">Based on <?php echo $ratingData['count']; ?> ratings</p>
                    </div>
                    <div class="flex-1">
                        <form id="ratingForm" method="POST" class="space-y-2" data-api-url="api/rating.php">
                            <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars($csrfToken); ?>">
                            <input type="hidden" name="research_id" value="<?php echo (int)$research['id']; ?>">
                            <p class="text-sm mb-2">Rate this research:</p>
                            <div class="flex gap-1">
                                <?php for ($i = 1; $i <= 5; $i++): ?>
                                    <button type="submit" name="rating" value="<?php echo $i; ?>"
                                            data-rating-star="<?php echo $i; ?>" class="text-2xl transition-transform hover:scale-110 <?php echo ($userRating && $i <= $userRating) ? 'text-yellow-500' : 'text-gray-300'; ?>"
                                            title="Rate <?php echo $i; ?> star<?php echo $i > 1 ? 's' : ''; ?>">★</button>
                                <?php endfor; ?>
                            </div>
                            <p id="userRatingText" class="text-sm mt-1"<?php echo $userRating ? '' : ' style="display:none"'; ?>><?php echo $userRating ? 'You rated this: ' . (int)$userRating . ' stars' : ''; ?></p>
                        </form>
                    </div>
                </div>
            </div>

            <!-- React Comments Island: progressively enhances the existing PHP comment UI -->
            <div id="research-comments-app"
                 data-research-id="<?php echo (int)$research['id']; ?>"
                 data-csrf="<?php echo htmlspecialchars($csrfToken, ENT_QUOTES); ?>"
                 data-current-user-name="<?php echo htmlspecialchars($name, ENT_QUOTES); ?>"
                 data-current-user-avatar="<?php echo htmlspecialchars($profilePic ?: 'uploads/default.png', ENT_QUOTES); ?>"
                 data-api-url="api/comments.php"
                 data-report-url="report_comment.php"></div>

            <!-- Legacy PHP comments stay available as a fallback if the React bundle cannot load. -->
            <div id="legacy-comments-fallback">
            <!-- Comments Section -->
            <div class="glass-card comments-shell">
                <?php $commentTotal=0; $stack=$nested_comments; while($stack){$c=array_pop($stack);$commentTotal++;foreach(($c['replies']??[]) as $rp)$stack[]=$rp;} ?>
                <div class="comments-header"><div><h3 class="text-xl font-semibold">💬 Discussion</h3><p class="text-sm mt-1" style="color:var(--text-secondary)">Questions, reactions, and replies about this research.</p></div><span class="comment-count-pill"><?= (int)$commentTotal ?> comment<?= $commentTotal===1?'':'s' ?></span></div>
                <form id="mainCommentForm" method="POST" class="comment-composer">
                    <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars($csrfToken); ?>">
                    <div class="form-group">
                        <label class="form-label" id="commentFormLabel">Add your comment:</label>
                        <div id="replyingTo" class="replying-to" style="display: none;">
                            <span class="replying-to-name" id="replyingToName"></span>
                            <button type="button" id="cancelReply" class="replying-to-close">×</button>
                        </div>
                        <textarea name="comment" id="commentText" class="form-input" rows="3"
                                  placeholder="Share your thoughts about this research..." required></textarea>
                        <input type="hidden" name="parent_id" id="parentId" value="">
                    </div>
                    <div class="flex justify-end"><button type="submit" class="submit-btn">💬 Post Comment</button></div>
                </form>
                <div class="comments-list" id="commentsContainer">
                    <?php if (!empty($nested_comments)): ?>
                        <?php
                        function displayComments($comments, $depth = 0) {
                            global $user_id, $role, $conn, $research;
                            foreach ($comments as $comment):
                                $reactions = $comment['reaction_counts'];
                                $user_reaction = $comment['user_reaction'];
                        ?>
                            <div id="comment-<?php echo (int)$comment['id']; ?>" class="comment-item <?php echo $depth > 0 ? 'reply-indicator' : ''; ?>" data-comment-id="<?php echo (int)$comment['id']; ?>" style="--comment-depth:<?php echo min(3,(int)$depth); ?>">
                                <div class="comment-body">
                                    <div class="flex items-start gap-3">
                                        <div class="comment-avatar">
                                            <img src="<?php echo !empty($comment['profile_pic']) && file_exists('uploads/' . $comment['profile_pic']) ? 'uploads/' . $comment['profile_pic'] : 'uploads/default.png'; ?>" alt="<?php echo htmlspecialchars($comment['commenter_name']); ?>" class="w-full h-full object-cover" loading="lazy" decoding="async">
                                        </div>
                                        <div class="flex-1 min-w-0">
                                            <div class="comment-author-row">
                                                <div><div class="comment-author"><?php echo htmlspecialchars($comment['commenter_name']); ?><?php if((int)$comment['commenter_id']===(int)$research['user_id']):?><span class="badge badge-purple" style="margin-left:.35rem">Uploader</span><?php endif;?></div><div class="comment-time"><?php echo formatDate($comment['created_at']); ?></div></div>
                                                <?php if ($comment['commenter_id'] == $user_id || $role === 'admin'): ?>
                                                <form method="POST" class="delete-form">
                                                    <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars($csrfToken); ?>">
                                                    <input type="hidden" name="delete_comment" value="<?php echo $comment['id']; ?>">
                                                    <button type="submit" class="delete-comment-btn" onclick="return confirm('Are you sure you want to delete this comment?');">🗑️ Delete</button>
                                                </form>
                                                <?php endif; ?>
                                            </div>
                                            <p class="comment-text"><?php echo nl2br(htmlspecialchars($comment['comment'])); ?></p>
                                            <div class="comment-actions">
                                                <button class="reaction-btn like-btn <?php echo $user_reaction === 'like' ? 'liked' : ''; ?>" data-comment-id="<?php echo $comment['id']; ?>">👍 <span class="like-count"><?php echo $reactions['likes'] ?? 0; ?></span></button>
                                                <button class="reaction-btn dislike-btn <?php echo $user_reaction === 'dislike' ? 'disliked' : ''; ?>" data-comment-id="<?php echo $comment['id']; ?>">👎 <span class="dislike-count"><?php echo $reactions['dislikes'] ?? 0; ?></span></button>
                                                <button type="button" class="reply-btn" data-comment-id="<?php echo $comment['id']; ?>" data-commenter-name="<?php echo htmlspecialchars($comment['commenter_name']); ?>">💬 Reply</button>
                                                <?php if ((int)$comment['commenter_id'] !== (int)$user_id): ?>
                                                <button type="button" class="report-comment-btn" data-comment-id="<?php echo (int)$comment['id']; ?>" data-commenter-name="<?php echo htmlspecialchars($comment['commenter_name'], ENT_QUOTES); ?>">🚩 Report</button>
                                                <?php endif; ?>
                                            </div>
                                        </div>
                                    </div>
                                    <?php if (!empty($comment['replies'])): ?>
                                        <div class="replies-container mt-4">
                                            <?php if (count($comment['replies']) > 2): ?>
                                                <button type="button" class="show-replies-btn" data-comment-id="<?php echo $comment['id']; ?>">👁️ Show <?php echo count($comment['replies']); ?> replies</button>
                                                <div class="hidden-replies nested-replies" id="replies-<?php echo $comment['id']; ?>" style="display: none;"><?php displayComments($comment['replies'], $depth + 1); ?></div>
                                            <?php else: ?>
                                                <?php displayComments($comment['replies'], $depth + 1); ?>
                                            <?php endif; ?>
                                        </div>
                                    <?php endif; ?>
                                </div>
                            </div>
                        <?php endforeach;
                        }
                        displayComments($nested_comments);
                        ?>
                    <?php else: ?>
                        <div class="empty-comments"><div class="text-4xl mb-2">💭</div><p class="font-semibold">No discussion yet</p><p class="text-sm mt-1">Be the first to leave a thoughtful comment about this research.</p></div>
                    <?php endif; ?>
                </div>
            </div>
            </div><!-- /legacy-comments-fallback -->
        </div>
    </main>
</div>

<!-- ===== COMMENT REPORT MODAL ===== -->
<div id="commentReportModal" class="fixed inset-0 z-[70] hidden items-center justify-center bg-black/60 p-4">
    <div class="w-full max-w-lg rounded-2xl p-6 shadow-2xl" style="background: var(--card-bg); color: var(--text-color);">
        <div class="flex items-center justify-between gap-4 mb-4">
            <div>
                <h3 class="text-xl font-bold">🚩 Report Comment</h3>
                <p id="reportingCommenter" class="text-sm mt-1" style="color: var(--text-secondary);"></p>
            </div>
            <button type="button" id="closeReportModal" class="text-2xl">×</button>
        </div>
        <form id="commentReportForm" class="space-y-4">
            <input type="hidden" name="comment_id" id="reportCommentId">
            <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars($csrfToken); ?>">
            <div>
                <label class="form-label" for="reportReason">Reason</label>
                <select name="reason" id="reportReason" class="form-input" required>
                    <option value="">Choose a reason</option>
                    <option value="spam">Spam</option>
                    <option value="harassment">Harassment or bullying</option>
                    <option value="inappropriate">Inappropriate content</option>
                    <option value="misinformation">Misleading / incorrect information</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div>
                <label class="form-label" for="reportDetails">Details (optional)</label>
                <textarea name="details" id="reportDetails" class="form-input" rows="4" maxlength="500" placeholder="Briefly explain why you are reporting this comment..."></textarea>
                <p class="text-xs mt-1" style="color: var(--text-secondary);">Maximum 500 characters.</p>
            </div>
            <div class="flex justify-end gap-3">
                <button type="button" id="cancelReport" class="btn-action px-4 py-2 rounded-lg">Cancel</button>
                <button type="submit" class="btn-gradient">Send Report</button>
            </div>
        </form>
    </div>
</div>

<!-- ===== PDF VIEWER MODAL WITH SUBTLE CANVAS WATERMARK ===== -->
<div id="pdfViewerModal" class="no-select">
    <div class="pdf-viewer-container">
        <button class="pdf-close-btn" onclick="closePdfViewer()">✕</button>
        <canvas id="pdfCanvas"></canvas>
        <!-- Trace watermark overlay; contains no viewer PII. -->
        <div class="watermark-overlay" id="traceWatermarkOverlay" aria-hidden="true">
            <div class="watermark-grid">
                <?php for ($i = 0; $i < 12; $i++): ?>
                    <span class="trace-watermark">Research Vault · Protected</span>
                <?php endfor; ?>
            </div>
        </div>
        <div class="watermark-footer"><span id="traceWatermarkFooter">Research Vault protected viewing</span></div>
        <div class="pdf-controls">
            <button onclick="prevPage()">◀ Prev</button>
            <span id="pageInfo">Page 1 / 1</span>
            <button onclick="nextPage()">Next ▶</button>
        </div>
    </div>
</div>

<script>
// ===== Instant Ratings =====
const ratingForm = document.getElementById('ratingForm');
if (ratingForm) {
    ratingForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submitter = event.submitter;
        const rating = Number(submitter?.value || 0);
        if (!rating) return;
        const buttons = [...ratingForm.querySelectorAll('[data-rating-star]')];
        buttons.forEach(button => button.disabled = true);
        if (window.RVUX) RVUX.progress(true);
        try {
            const payload = new FormData(ratingForm);
            payload.set('rating', String(rating));
            const response = await fetch(ratingForm.dataset.apiUrl || 'api/rating.php', {
                method: 'POST', body: payload, credentials: 'same-origin',
                headers: {'X-ResearchVault-Ajax': '1'}
            });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || 'Could not save rating.');
            document.getElementById('ratingAverage').textContent = Number(data.average).toFixed(1).replace(/\.0$/, '');
            document.getElementById('ratingCount').textContent = `Based on ${data.count} rating${Number(data.count) === 1 ? '' : 's'}`;
            const averageStars = document.getElementById('ratingAverageStars');
            if (averageStars) {
                const rounded = Math.round(Number(data.average));
                averageStars.innerHTML = Array.from({length: 5}, (_, index) => `<span class="${index < rounded ? 'text-yellow-500' : 'text-gray-300'} text-xl">★</span>`).join('');
            }
            buttons.forEach((button, index) => {
                button.classList.toggle('text-yellow-500', index < rating);
                button.classList.toggle('text-gray-300', index >= rating);
            });
            const userText = document.getElementById('userRatingText');
            if (userText) { userText.style.display = ''; userText.textContent = `You rated this: ${rating} stars`; }
            showToast(data.message || 'Rating saved.', 'success');
        } catch (error) {
            showToast(error.message || 'Could not save rating.', 'error');
        } finally {
            buttons.forEach(button => button.disabled = false);
            if (window.RVUX) RVUX.progress(false);
        }
    });
}

// ===== Citation Generator =====
const citationData = <?php echo json_encode([
    'apa' => $citationApa,
    'mla' => $citationMla,
    'chicago' => $citationChicago,
], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE); ?>;
const citationStyle = document.getElementById('citationStyle');
const citationText = document.getElementById('citationText');
const copyCitation = document.getElementById('copyCitation');
const citationCopyStatus = document.getElementById('citationCopyStatus');
function updateCitation() {
    if (citationStyle && citationText) citationText.value = citationData[citationStyle.value] || citationData.apa;
}
if (citationStyle) citationStyle.addEventListener('change', updateCitation);
if (copyCitation) copyCitation.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(citationText.value);
        citationCopyStatus.textContent = 'Copied!';
    } catch (_) {
        citationText.select();
        document.execCommand('copy');
        citationCopyStatus.textContent = 'Copied!';
    }
    setTimeout(() => citationCopyStatus.textContent = '', 1800);
});
updateCitation();

// ===== Comment Reporting =====
const reportModal = document.getElementById('commentReportModal');
const reportForm = document.getElementById('commentReportForm');
const reportCommentId = document.getElementById('reportCommentId');
const reportingCommenter = document.getElementById('reportingCommenter');
function closeCommentReportModal() {
    reportModal.classList.add('hidden');
    reportModal.classList.remove('flex');
    reportForm.reset();
}
document.querySelectorAll('.report-comment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        reportCommentId.value = btn.dataset.commentId;
        reportingCommenter.textContent = `Reporting a comment by ${btn.dataset.commenterName}`;
        reportModal.classList.remove('hidden');
        reportModal.classList.add('flex');
    });
});
document.getElementById('closeReportModal')?.addEventListener('click', closeCommentReportModal);
document.getElementById('cancelReport')?.addEventListener('click', closeCommentReportModal);
reportModal?.addEventListener('click', e => { if (e.target === reportModal) closeCommentReportModal(); });
reportForm?.addEventListener('submit', async e => {
    e.preventDefault();
    const submitButton = reportForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    try {
        const response = await fetch('report_comment.php', { method: 'POST', body: new FormData(reportForm) });
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || 'Could not submit report.');
        showToast(data.message, 'success');
        closeCommentReportModal();
    } catch (err) {
        showToast(err.message || 'Could not submit report.', 'error');
    } finally {
        submitButton.disabled = false;
    }
});

// ===== PDF.js Setup =====
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

let pdfDoc = null;
let currentPage = 1;
let totalPages = 0;
let scale = 1.5;
let activeAccessCode = '';
let activeResearchId = '';
let activeViewedDate = '';
let activeWatermarkText = 'Research Vault · Protected';

function renderPage(pageNum) {
    if (!pdfDoc) return;
    pdfDoc.getPage(pageNum).then(function(page) {
        const canvas = document.getElementById('pdfCanvas');
        const context = canvas.getContext('2d');
        const viewport = page.getViewport({ scale: scale });
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        const renderContext = {
            canvasContext: context,
            viewport: viewport
        };
        // Render the page, then draw watermark on top
        page.render(renderContext).promise.then(function() {
            // ---- Draw the trace watermark directly into the rendered canvas. ----
            context.save();
            const darkMode = document.documentElement.getAttribute('data-theme') === 'dark';
            const fontSize = Math.max(14, Math.min(canvas.width, canvas.height) * 0.022);
            context.font = '700 ' + fontSize + 'px Inter, sans-serif';
            context.textAlign = 'center';
            context.textBaseline = 'middle';
            context.fillStyle = darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.13)';
            context.translate(canvas.width / 2, canvas.height / 2);
            context.rotate(-28 * Math.PI / 180);
            const stepX = Math.max(360, canvas.width * 0.55);
            const stepY = Math.max(180, canvas.height * 0.22);
            for (let y = -canvas.height; y <= canvas.height; y += stepY) {
                for (let x = -canvas.width; x <= canvas.width; x += stepX) {
                    context.fillText(activeWatermarkText, x, y);
                }
            }
            context.restore();
            // ---- End trace watermark ----
        });
        document.getElementById('pageInfo').textContent = `Page ${pageNum} / ${totalPages}`;
    });
}

function setTraceWatermark(accessCode, researchId, viewedDate) {
    activeAccessCode = accessCode || '';
    activeResearchId = String(researchId || '');
    activeViewedDate = viewedDate || '';
    activeWatermarkText = `Research Vault · ${activeAccessCode}`;
    const footer=document.getElementById('traceWatermarkFooter'); if(footer) footer.textContent=`Protected Research Vault Access · ${activeAccessCode} · Research #${activeResearchId} · ${activeViewedDate}`;
    document.querySelectorAll('.trace-watermark').forEach(el => {
        el.textContent = activeWatermarkText;
    });
}

async function openPdfViewer(id) {
    const modal = document.getElementById('pdfViewerModal');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    try {
        const form = new FormData();
        form.append('research_id', id);
        form.append('csrf_token', <?php echo json_encode($csrfToken); ?>);

        const accessResponse = await fetch('create_research_access.php', {
            method: 'POST',
            body: form,
            credentials: 'same-origin',
            cache: 'no-store'
        });
        const data = await accessResponse.json();
        if (!accessResponse.ok || !data.success) {
            throw new Error(data.message || 'Could not create protected viewer access.');
        }

        setTraceWatermark(data.access_code, data.research_id, data.viewed_date);
        const loadingTask = pdfjsLib.getDocument({ url: data.view_url, disableAutoFetch: false, disableStream: false });
        pdfDoc = await loadingTask.promise;
        totalPages = pdfDoc.numPages;
        currentPage = 1;
        renderPage(currentPage);
    } catch (error) {
        console.error('Protected PDF load error:', error);
        showToast(error.message || 'Failed to load protected PDF. Please try again.', 'error');
        closePdfViewer();
    }
}

function closePdfViewer() {
    const modal = document.getElementById('pdfViewerModal');
    const canvas = document.getElementById('pdfCanvas');
    modal.classList.remove('open');
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    document.body.style.overflow = '';
    pdfDoc = null;
    currentPage = 1;
    totalPages = 0;
    activeAccessCode = '';
    activeResearchId = '';
    activeViewedDate = '';
    activeWatermarkText = 'Research Vault · Protected';
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderPage(currentPage);
    }
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        renderPage(currentPage);
    }
}

// Close modal with ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('pdfViewerModal');
        if (modal.classList.contains('open')) closePdfViewer();
    }
});

// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
let currentTheme = localStorage.getItem('theme');
if (!currentTheme) currentTheme = prefersDarkScheme.matches ? 'dark' : 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '☀️' : '🌙';
});

// ===== Mobile Sidebar =====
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
window.addEventListener('resize', function() { if (window.innerWidth > 768) closeSidebar(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && window.innerWidth <= 768) closeSidebar(); });

// ===== Toast auto-hide =====
setTimeout(() => {
    document.querySelectorAll('.toast').forEach(toast => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    });
}, 5000);

// ===== Reply functionality =====
document.addEventListener('click', function(e) {
    if (e.target.closest('.reply-btn')) {
        const btn = e.target.closest('.reply-btn');
        const commentId = btn.dataset.commentId;
        const commenterName = btn.dataset.commenterName;
        document.getElementById('parentId').value = commentId;
        document.getElementById('replyingToName').textContent = `Replying to ${commenterName}`;
        document.getElementById('replyingTo').style.display = 'block';
        document.getElementById('commentFormLabel').textContent = 'Write your reply:';
        document.getElementById('commentText').placeholder = `Reply to ${commenterName}...`;
        document.getElementById('commentText').focus();
        document.getElementById('mainCommentForm').scrollIntoView({ behavior: 'smooth' });
    }
    if (e.target.id === 'cancelReply' || e.target.closest('#cancelReply')) {
        cancelReply();
    }
    if (e.target.closest('.show-replies-btn')) {
        const btn = e.target.closest('.show-replies-btn');
        const commentId = btn.dataset.commentId;
        const repliesDiv = document.getElementById(`replies-${commentId}`);
        if (repliesDiv.style.display === 'none') {
            repliesDiv.style.display = 'block';
            btn.textContent = '👁️ Hide replies';
        } else {
            repliesDiv.style.display = 'none';
            btn.textContent = `👁️ Show ${repliesDiv.children.length} replies`;
        }
    }
});

window.cancelReply = function cancelReply() {
    document.getElementById('parentId').value = '';
    document.getElementById('replyingTo').style.display = 'none';
    document.getElementById('commentFormLabel').textContent = 'Add your comment:';
    document.getElementById('commentText').placeholder = 'Share your thoughts about this research...';
}

// ===== Main comment form submit =====
document.getElementById('mainCommentForm').addEventListener('submit', function(e) {
    if (!document.getElementById('commentText').value.trim()) {
        e.preventDefault();
        showToast('Please enter a comment', 'error');
    }
});

// ===== AJAX Reactions =====
document.querySelectorAll('.like-btn, .dislike-btn').forEach(button => {
    button.addEventListener('click', async function() {
        if (window.__rvCommentsBridgeActive) return;
        const commentId = this.dataset.commentId;
        const reactionType = this.classList.contains('like-btn') ? 'like' : 'dislike';
        const commentItem = this.closest('.comment-item');
        try {
            const response = await fetch('ajax_react_comment.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Requested-With': 'XMLHttpRequest' },
                body: `comment_id=${commentId}&reaction_type=${reactionType}`
            });
            const data = await response.json();
            if (data.status === 'success') {
                const likeBtn = commentItem.querySelector('.like-btn');
                const dislikeBtn = commentItem.querySelector('.dislike-btn');
                const likeCount = commentItem.querySelector('.like-count');
                const dislikeCount = commentItem.querySelector('.dislike-count');
                likeCount.textContent = data.likes || 0;
                dislikeCount.textContent = data.dislikes || 0;
                if (data.user_reaction === 'like') {
                    likeBtn.classList.add('liked');
                    dislikeBtn.classList.remove('disliked');
                } else if (data.user_reaction === 'dislike') {
                    dislikeBtn.classList.add('disliked');
                    likeBtn.classList.remove('liked');
                } else {
                    likeBtn.classList.remove('liked');
                    dislikeBtn.classList.remove('disliked');
                }
                this.style.transform = 'scale(1.2)';
                setTimeout(() => this.style.transform = '', 200);
            } else {
                showToast(data.message || 'Failed to react', 'error');
            }
        } catch (error) {
            showToast('Network error. Please try again.', 'error');
        }
    });
});

window.showToast = function showToast(message, type = 'success') {
    document.querySelectorAll('.toast').forEach(t => { if (t.id !== 'successToast' && t.id !== 'errorToast') t.remove(); });
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = (type === 'success' ? '✅ ' : '❌ ') + message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

document.querySelectorAll('.delete-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (!confirm('Are you sure you want to delete this comment?')) {
            e.preventDefault();
            return false;
        }
    });
});

// ===== Anti‑screenshot measures on the modal =====
(function() {
    const modal = document.getElementById('pdfViewerModal');
    modal.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        showToast('Right-click is disabled for security.', 'error');
        return false;
    });

    document.addEventListener('keydown', function(e) {
        const ctrl = e.ctrlKey || e.metaKey;
        const shift = e.shiftKey;
        const key = e.key.toLowerCase();

        if (ctrl && (key === 's' || key === 'p')) {
            e.preventDefault();
            showToast('Saving/Printing is disabled.', 'error');
            return false;
        }
        if (ctrl && shift && key === 'i') {
            e.preventDefault();
            showToast('Developer tools are restricted.', 'error');
            return false;
        }
        if (key === 'f12') {
            e.preventDefault();
            showToast('Developer tools are restricted.', 'error');
            return false;
        }
        if (key === 'printscreen') {
            e.preventDefault();
            showToast('Screenshots are not allowed.', 'error');
            return false;
        }
    });

    document.addEventListener('keyup', function(e) {
        if (e.key === 'PrintScreen') {
            e.preventDefault();
            showToast('Screenshots are not allowed.', 'error');
            return false;
        }
    });

    const viewerContainer = document.querySelector('.pdf-viewer-container');
    if (viewerContainer) {
        viewerContainer.style.userSelect = 'none';
        viewerContainer.style.webkitUserSelect = 'none';
    }
})();
</script>

<script>
// Viewer deterrence only: a browser cannot guarantee screenshot prevention.
(function () {
    const modal = document.getElementById('pdfViewerModal');
    if (!modal) return;
    modal.addEventListener('contextmenu', event => event.preventDefault());
    document.addEventListener('keydown', event => {
        if (!modal.classList.contains('open')) return;
        const key = String(event.key || '').toLowerCase();
        if ((event.ctrlKey || event.metaKey) && (key === 's' || key === 'p')) {
            event.preventDefault();
            showToast('Saving and printing are disabled in the protected viewer.', 'error');
        }
    });
})();
</script>
<script type="module" src="assets/react-comments/research-comments.js?v=2"></script>
<script>window.__rvCommentsBridgeActive = true;</script>
<script src="assets/js/research-comments-bridge.js?v=2"></script>
</body>
</html>
<?php ob_end_flush(); ?>