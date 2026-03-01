<?php
// ajax_reply_comment.php
require_once 'includes/db.php';
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

// Set header for JSON response
header('Content-Type: application/json');

// Check if request is AJAX
if (empty($_SERVER['HTTP_X_REQUESTED_WITH']) || strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) != 'xmlhttprequest') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request']);
    exit();
}

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Not logged in']);
    exit();
}

// Get POST data
$parent_id = isset($_POST['parent_id']) ? intval($_POST['parent_id']) : 0;
$comment_text = isset($_POST['comment']) ? trim($_POST['comment']) : '';
$research_id = isset($_POST['research_id']) ? intval($_POST['research_id']) : 0;

// Validate input
if (empty($comment_text)) {
    echo json_encode(['status' => 'error', 'message' => 'Comment cannot be empty']);
    exit();
}

if ($parent_id <= 0 || $research_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid parent comment or research']);
    exit();
}

// Check if parent comment exists
$check = $conn->prepare("SELECT id FROM comments WHERE id = ? AND research_id = ? AND (is_deleted = FALSE OR is_deleted IS NULL)");
$check->bind_param("ii", $parent_id, $research_id);
$check->execute();
$result = $check->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['status' => 'error', 'message' => 'Parent comment not found']);
    exit();
}

// Add the reply
$result = addCommentReply($conn, $_SESSION['user_id'], $research_id, $comment_text, $parent_id);

if ($result['success']) {
    // Get the newly created reply
    $stmt = $conn->prepare("
        SELECT c.*, 
               CONCAT(
                   u.first_name, 
                   ' ', 
                   CASE WHEN u.middle_name IS NOT NULL AND u.middle_name != '' 
                        THEN CONCAT(u.middle_name, ' ') 
                        ELSE '' 
                   END,
                   u.last_name
               ) as commenter_name,
               u.profile_pic,
               u.id as commenter_id
        FROM comments c 
        JOIN users u ON c.user_id = u.id 
        WHERE c.id = ?
    ");
    $stmt->bind_param("i", $result['comment_id']);
    $stmt->execute();
    $reply = $stmt->get_result()->fetch_assoc();
    
    echo json_encode([
        'status' => 'success',
        'message' => 'Reply posted successfully!',
        'reply' => $reply
    ]);
} else {
    echo json_encode(['status' => 'error', 'message' => $result['message']]);
}
?>