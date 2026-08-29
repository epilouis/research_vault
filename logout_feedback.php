<?php
require_once __DIR__ . '/includes/security.php';
rv_start_session();
require_once __DIR__ . '/includes/db.php';

ini_set('display_errors', '0');
error_reporting(E_ALL);

function rv_logout_feedback_json(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function rv_logout_destroy_session(): void
{
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            (bool)$params['secure'],
            (bool)$params['httponly']
        );
    }
    session_destroy();
}

function rv_logout_has_reviewed(mysqli $conn, int $userId): bool
{
    $stmt = $conn->prepare('SELECT id FROM website_reviews WHERE user_id = ? LIMIT 1');
    if (!$stmt) {
        throw new RuntimeException('Feedback lookup preparation failed: ' . $conn->error);
    }
    if (!$stmt->bind_param('i', $userId)) {
        throw new RuntimeException('Feedback lookup binding failed: ' . $stmt->error);
    }
    if (!$stmt->execute()) {
        throw new RuntimeException('Feedback lookup failed: ' . $stmt->error);
    }
    $stmt->store_result();
    $found = $stmt->num_rows > 0;
    $stmt->close();
    return $found;
}

function rv_logout_save_review(mysqli $conn, int $userId, array $data): array
{
    $overall = (int)($data['overall'] ?? 0);
    $navigation = (int)($data['navigation'] ?? 0);
    $search = (int)($data['search'] ?? 0);
    $performance = (int)($data['performance'] ?? 0);
    $design = (int)($data['design'] ?? 0);
    $recommendation = array_key_exists('recommendation', $data) && $data['recommendation'] !== ''
        ? (int)$data['recommendation']
        : null;
    $feedback = trim((string)($data['feedback'] ?? ''));

    foreach ([$overall, $navigation, $search, $performance, $design] as $rating) {
        if ($rating < 1 || $rating > 5) {
            return ['success' => false, 'message' => 'Please rate all five categories before submitting.'];
        }
    }
    if ($recommendation !== null && !in_array($recommendation, [0, 1], true)) {
        return ['success' => false, 'message' => 'Choose Yes or No for the recommendation question.'];
    }
    if (mb_strlen($feedback) > 2000) {
        return ['success' => false, 'message' => 'Feedback must be 2,000 characters or fewer.'];
    }

    $lookup = $conn->prepare('SELECT id FROM website_reviews WHERE user_id = ? LIMIT 1');
    if (!$lookup) throw new RuntimeException('Feedback save lookup preparation failed: ' . $conn->error);
    if (!$lookup->bind_param('i', $userId)) throw new RuntimeException('Feedback save lookup binding failed: ' . $lookup->error);
    if (!$lookup->execute()) throw new RuntimeException('Feedback save lookup failed: ' . $lookup->error);
    $lookup->store_result();
    $lookup->bind_result($reviewId);
    $hasExisting = $lookup->fetch();
    $lookup->close();

    if ($hasExisting) {
        $reviewId = (int)$reviewId;
        $stmt = $conn->prepare(
            'UPDATE website_reviews SET overall_rating = ?, navigation_rating = ?, search_rating = ?, performance_rating = ?, design_rating = ?, recommendation = ?, feedback = ? WHERE id = ?'
        );
        if (!$stmt) throw new RuntimeException('Feedback update preparation failed: ' . $conn->error);
        if (!$stmt->bind_param('iiiiiisi', $overall, $navigation, $search, $performance, $design, $recommendation, $feedback, $reviewId)) {
            throw new RuntimeException('Feedback update binding failed: ' . $stmt->error);
        }
        if (!$stmt->execute()) throw new RuntimeException('Feedback update failed: ' . $stmt->error);
        $stmt->close();
        return ['success' => true, 'message' => 'Your feedback has been updated. Thank you.'];
    }

    $stmt = $conn->prepare(
        'INSERT INTO website_reviews (user_id, overall_rating, navigation_rating, search_rating, performance_rating, design_rating, recommendation, feedback) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    if (!$stmt) throw new RuntimeException('Feedback insert preparation failed: ' . $conn->error);
    if (!$stmt->bind_param('iiiiiiis', $userId, $overall, $navigation, $search, $performance, $design, $recommendation, $feedback)) {
        throw new RuntimeException('Feedback insert binding failed: ' . $stmt->error);
    }
    if (!$stmt->execute()) throw new RuntimeException('Feedback insert failed: ' . $stmt->error);
    $saved = $stmt->affected_rows === 1;
    $stmt->close();

    return $saved
        ? ['success' => true, 'message' => 'Thank you for helping shape ResearchVault.']
        : ['success' => false, 'message' => 'Your feedback could not be saved. Please try again.'];
}

if (empty($_SESSION['user_id'])) {
    header('Location: login.php');
    exit;
}

$userId = (int)$_SESSION['user_id'];
$userName = trim((string)($_SESSION['name'] ?? ''));
if ($userName === '') $userName = 'ResearchVault user';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $csrf = $_POST['csrf_token'] ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null);
    if (!rv_verify_csrf(is_string($csrf) ? $csrf : null)) {
        rv_logout_feedback_json(['success' => false, 'message' => 'Your security token expired. Refresh and try again.'], 403);
    }

    $action = (string)($_POST['action'] ?? '');

    try {
        if ($action === 'logout' || $action === 'skip') {
            rv_logout_destroy_session();
            rv_logout_feedback_json([
                'success' => true,
                'message' => $action === 'skip' ? 'Signed out. We will ask again next time.' : 'Signed out safely.',
                'redirect' => 'login.php?logged_out=1'
            ]);
        }

        if ($action !== 'submit') {
            rv_logout_feedback_json(['success' => false, 'message' => 'Invalid logout request.'], 400);
        }

        $result = rv_logout_save_review($conn, $userId, [
            'overall' => $_POST['overall'] ?? 0,
            'navigation' => $_POST['navigation'] ?? 0,
            'search' => $_POST['search'] ?? 0,
            'performance' => $_POST['performance'] ?? 0,
            'design' => $_POST['design'] ?? 0,
            'recommendation' => $_POST['recommendation'] ?? '',
            'feedback' => $_POST['feedback'] ?? '',
        ]);

        if (empty($result['success'])) {
            rv_logout_feedback_json($result, 422);
        }

        rv_logout_destroy_session();
        rv_logout_feedback_json([
            'success' => true,
            'message' => (string)$result['message'],
            'redirect' => 'login.php?logged_out=1'
        ]);
    } catch (Throwable $e) {
        error_log('ResearchVault logout/feedback failed: ' . $e->getMessage());
        rv_logout_feedback_json([
            'success' => false,
            'message' => 'We could not complete that request right now. Please try again.'
        ], 500);
    }
}

$hasReviewed = true;
try {
    $hasReviewed = rv_logout_has_reviewed($conn, $userId);
} catch (Throwable $e) {
    // Never trap someone inside the app because the feedback table is unavailable.
    error_log('ResearchVault logout feedback lookup failed: ' . $e->getMessage());
    $hasReviewed = true;
}
$mode = $hasReviewed ? 'logout' : 'feedback';
$csrfToken = rv_csrf_token();
?>
<!doctype html>
<html lang="en">
<head>
<script>try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'dark')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Sign out</title>
<link rel="stylesheet" href="assets/css/auth-transitions.css?v=1">
</head>
<body class="rv-logout-page" data-mode="<?= htmlspecialchars($mode, ENT_QUOTES, 'UTF-8') ?>">
<main class="rv-logout-shell">
<?php if ($mode === 'feedback'): ?>
    <section class="rv-logout-modal" id="feedbackModal" aria-labelledby="feedbackTitle">
        <div class="rv-logout-modal-header">
            <span class="rv-logout-kicker">✦ Before you leave</span>
            <h1 id="feedbackTitle">One last thing.</h1>
            <p>You have not shared feedback yet. Tell us how ResearchVault felt to use, then we’ll sign you out.</p>
        </div>

        <form class="rv-logout-form" id="logoutFeedbackForm" novalidate>
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">
            <input type="hidden" name="action" value="submit">

            <?php
            $ratings = [
                'overall' => ['Overall experience', 'How did ResearchVault feel as a whole?'],
                'navigation' => ['Navigation', 'Could you move around the system easily?'],
                'search' => ['Research discovery', 'How useful was search and browsing?'],
                'performance' => ['Performance', 'Did the system feel responsive?'],
                'design' => ['Design', 'How clear and polished was the interface?'],
            ];
            foreach ($ratings as $key => [$label, $hint]):
            ?>
            <div class="rv-rating-block" data-rating="<?= htmlspecialchars($key, ENT_QUOTES, 'UTF-8') ?>">
                <div class="rv-rating-copy"><strong><?= htmlspecialchars($label, ENT_QUOTES, 'UTF-8') ?></strong><small><?= htmlspecialchars($hint, ENT_QUOTES, 'UTF-8') ?></small></div>
                <div class="rv-stars" role="radiogroup" aria-label="<?= htmlspecialchars($label, ENT_QUOTES, 'UTF-8') ?> rating">
                    <?php for ($i = 1; $i <= 5; $i++): ?>
                    <button type="button" class="rv-star" data-value="<?= $i ?>" role="radio" aria-checked="false" aria-label="<?= $i ?> out of 5">★</button>
                    <?php endfor; ?>
                </div>
                <input type="hidden" name="<?= htmlspecialchars($key, ENT_QUOTES, 'UTF-8') ?>" value="0">
            </div>
            <?php endforeach; ?>

            <div class="rv-feedback-grid">
                <div class="rv-feedback-field">
                    <label>Would you recommend ResearchVault?</label>
                    <div class="rv-recommend">
                        <label><input type="radio" name="recommendation" value="1"><span>Yes</span></label>
                        <label><input type="radio" name="recommendation" value="0"><span>No</span></label>
                    </div>
                </div>
                <div class="rv-feedback-field rv-feedback-field--wide">
                    <label for="feedbackText">Anything we should improve? <span style="font-weight:500;color:var(--rv-logout-muted)">(optional)</span></label>
                    <textarea id="feedbackText" name="feedback" maxlength="2000" placeholder="Tell us what worked, what felt confusing, or what you want next."></textarea>
                </div>
            </div>

            <p class="rv-feedback-error" id="feedbackError" aria-live="polite"></p>
            <div class="rv-logout-actions">
                <button type="button" class="rv-skip-btn" id="skipFeedback">Skip &amp; logout</button>
                <button type="submit" class="rv-submit-feedback" id="submitFeedback">Submit feedback &amp; logout</button>
            </div>
            <p class="rv-feedback-note">If you skip, we’ll ask again the next time you sign out.</p>
        </form>

        <div class="rv-feedback-thanks" id="feedbackThanks" aria-hidden="true">
            <div class="rv-session-check" aria-hidden="true"><span></span></div>
            <h2>Feedback received.</h2>
            <p id="feedbackThanksText">Thank you for helping ResearchVault grow.</p>
        </div>
    </section>
<?php else: ?>
    <section class="rv-logout-transition" id="logoutTransition" aria-live="polite">
        <div class="rv-session-rings" aria-hidden="true"><span></span><span></span><span></span><div class="rv-logout-ring-center">RV</div></div>
        <p class="rv-session-eyebrow">Secure session close</p>
        <h1>Closing the vault.</h1>
        <p>Signing out <?= htmlspecialchars($userName, ENT_QUOTES, 'UTF-8') ?> and clearing the current ResearchVault session.</p>
        <div class="rv-session-loading"><span></span></div>
    </section>
<?php endif; ?>
</main>
<script>
window.RVLogoutFeedback = {
    mode: <?= json_encode($mode) ?>,
    csrf: <?= json_encode($csrfToken) ?>,
    endpoint: 'logout_feedback.php'
};
</script>
<script src="assets/js/logout-feedback.js?v=1" defer></script>
</body>
</html>
