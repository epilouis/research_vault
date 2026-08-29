<?php
require_once __DIR__ . '/../includes/security.php';
rv_start_session();
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/functions.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

function rv_comments_json(array $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['user_id'])) {
    rv_comments_json(['success' => false, 'message' => 'Please log in first.'], 401);
}

$userId = (int) $_SESSION['user_id'];
$userRole = 'student';
$userStmt = $conn->prepare('SELECT role FROM users WHERE id = ? LIMIT 1');
$userStmt->bind_param('i', $userId);
$userStmt->execute();
$userRow = $userStmt->get_result()->fetch_assoc();
$userStmt->close();
if ($userRow) {
    $userRole = (string) ($userRow['role'] ?? 'student');
}

function rv_comment_payload(array $comment, int $userId, string $userRole, int $uploaderId): array
{
    $profile = trim((string) ($comment['profile_pic'] ?? ''));
    $profileUrl = $profile !== '' ? 'uploads/' . rawurlencode($profile) : 'uploads/default.png';
    $reactions = $comment['reaction_counts'] ?? ['likes' => 0, 'dislikes' => 0];
    $replies = [];
    foreach (($comment['replies'] ?? []) as $reply) {
        $replies[] = rv_comment_payload($reply, $userId, $userRole, $uploaderId);
    }

    $commenterId = (int) ($comment['commenter_id'] ?? $comment['user_id'] ?? 0);
    return [
        'id' => (int) ($comment['id'] ?? 0),
        'parent_id' => !empty($comment['parent_id']) ? (int) $comment['parent_id'] : null,
        'comment' => (string) ($comment['comment'] ?? ''),
        'created_at' => (string) ($comment['created_at'] ?? ''),
        'commenter_id' => $commenterId,
        'commenter_name' => trim((string) ($comment['commenter_name'] ?? 'Research Vault user')),
        'profile_pic' => $profileUrl,
        'is_uploader' => $commenterId === $uploaderId,
        'can_delete' => $commenterId === $userId || $userRole === 'admin',
        'can_report' => $commenterId !== $userId,
        'reactions' => [
            'likes' => (int) ($reactions['likes'] ?? 0),
            'dislikes' => (int) ($reactions['dislikes'] ?? 0),
        ],
        'user_reaction' => $comment['user_reaction'] ?? null,
        'replies' => $replies,
    ];
}

function rv_get_research_owner(mysqli $conn, int $researchId): ?int
{
    $stmt = $conn->prepare('SELECT user_id FROM researches WHERE id = ? LIMIT 1');
    $stmt->bind_param('i', $researchId);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();
    return $row ? (int) $row['user_id'] : null;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $researchId = (int) ($_GET['research_id'] ?? 0);
    if ($researchId < 1) {
        rv_comments_json(['success' => false, 'message' => 'Invalid research.'], 422);
    }
    $uploaderId = rv_get_research_owner($conn, $researchId);
    if ($uploaderId === null) {
        rv_comments_json(['success' => false, 'message' => 'Research not found.'], 404);
    }

    $nested = getNestedComments($conn, $researchId);
    $items = [];
    foreach ($nested as $comment) {
        $items[] = rv_comment_payload($comment, $userId, $userRole, $uploaderId);
    }

    rv_comments_json([
        'success' => true,
        'comments' => $items,
        'current_user' => ['id' => $userId, 'role' => $userRole],
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    rv_comments_json(['success' => false, 'message' => 'Method not allowed.'], 405);
}

$csrf = $_POST['csrf_token'] ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? null);
if (!rv_verify_csrf(is_string($csrf) ? $csrf : null)) {
    rv_comments_json(['success' => false, 'message' => 'Your session token expired. Refresh the page and try again.'], 403);
}

$action = strtolower(trim((string) ($_POST['action'] ?? '')));
$researchId = (int) ($_POST['research_id'] ?? 0);

if ($action === 'create') {
    if ($researchId < 1 || rv_get_research_owner($conn, $researchId) === null) {
        rv_comments_json(['success' => false, 'message' => 'Research not found.'], 404);
    }

    $limit = rv_rate_limit_consume($conn, 'comment_create', $userId . '|' . rv_client_ip(), 30, 3600);
    if (!$limit['allowed']) {
        rv_comments_json(['success' => false, 'message' => 'You are commenting too quickly. Please try again later.'], 429);
    }

    $text = trim((string) ($_POST['comment'] ?? ''));
    $parentId = (int) ($_POST['parent_id'] ?? 0);
    $length = function_exists('mb_strlen') ? mb_strlen($text) : strlen($text);
    if ($text === '' || $length > 2000) {
        rv_comments_json(['success' => false, 'message' => 'Comment must be between 1 and 2,000 characters.'], 422);
    }

    if ($parentId > 0) {
        $parentStmt = $conn->prepare('SELECT id FROM comments WHERE id = ? AND research_id = ? AND (is_deleted = FALSE OR is_deleted IS NULL) LIMIT 1');
        $parentStmt->bind_param('ii', $parentId, $researchId);
        $parentStmt->execute();
        $parent = $parentStmt->get_result()->fetch_assoc();
        $parentStmt->close();
        if (!$parent) {
            rv_comments_json(['success' => false, 'message' => 'The comment you are replying to is no longer available.'], 404);
        }
    }

    if ($parentId > 0) {
        $stmt = $conn->prepare('INSERT INTO comments (user_id, research_id, comment, parent_id) VALUES (?, ?, ?, ?)');
        $stmt->bind_param('iisi', $userId, $researchId, $text, $parentId);
    } else {
        $stmt = $conn->prepare('INSERT INTO comments (user_id, research_id, comment) VALUES (?, ?, ?)');
        $stmt->bind_param('iis', $userId, $researchId, $text);
    }

    if (!$stmt->execute()) {
        $stmt->close();
        rv_comments_json(['success' => false, 'message' => 'Could not post your comment.'], 500);
    }
    $newId = (int) $stmt->insert_id;
    $stmt->close();

    rv_comments_json(['success' => true, 'message' => $parentId > 0 ? 'Reply posted.' : 'Comment posted.', 'comment_id' => $newId]);
}

if ($action === 'react') {
    $commentId = (int) ($_POST['comment_id'] ?? 0);
    $reaction = strtolower(trim((string) ($_POST['reaction_type'] ?? '')));
    if ($commentId < 1 || !in_array($reaction, ['like', 'dislike'], true)) {
        rv_comments_json(['success' => false, 'message' => 'Invalid reaction.'], 422);
    }

    $check = $conn->prepare('SELECT id FROM comments WHERE id = ? AND (is_deleted = FALSE OR is_deleted IS NULL) LIMIT 1');
    $check->bind_param('i', $commentId);
    $check->execute();
    $exists = $check->get_result()->fetch_assoc();
    $check->close();
    if (!$exists) {
        rv_comments_json(['success' => false, 'message' => 'Comment not found.'], 404);
    }

    $result = toggleReaction($conn, $userId, $commentId, $reaction);
    if ($result === 'error') {
        rv_comments_json(['success' => false, 'message' => 'Could not update reaction.'], 500);
    }

    $counts = getCommentReactions($conn, $commentId);
    rv_comments_json([
        'success' => true,
        'reactions' => ['likes' => (int) ($counts['likes'] ?? 0), 'dislikes' => (int) ($counts['dislikes'] ?? 0)],
        'user_reaction' => getUserReaction($conn, $userId, $commentId),
    ]);
}

if ($action === 'delete') {
    $commentId = (int) ($_POST['comment_id'] ?? 0);
    if ($commentId < 1) {
        rv_comments_json(['success' => false, 'message' => 'Invalid comment.'], 422);
    }
    $result = deleteComment($conn, $commentId, $userId, $userRole);
    rv_comments_json(['success' => (bool) $result['success'], 'message' => (string) $result['message']], $result['success'] ? 200 : 403);
}

rv_comments_json(['success' => false, 'message' => 'Unknown comment action.'], 422);
