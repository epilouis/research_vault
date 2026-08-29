<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/ai.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    rv_require_csrf();
    $research_id = intval($_POST['research_id'] ?? 0);
    $status = $_POST['status'] ?? '';
    
    if ($research_id > 0 && in_array($status, ['pending', 'approved', 'rejected'])) {
        $update_sql = "UPDATE researches SET status = ? WHERE id = ?";
        $update_stmt = $conn->prepare($update_sql);
        $update_stmt->bind_param("si", $status, $research_id);
        
        if ($update_stmt->execute()) {
            // Approval/rejection changes which papers are eligible for AI retrieval.
            // Mark it stale; admins deliberately index/re-index from AI Research Index
            // so an approval click never triggers an unexpected paid API call.
            rv_ai_mark_stale($conn, $research_id);
            $_SESSION['success'] = "Research status updated to " . ucfirst($status) . "!";
        } else {
            $_SESSION['error'] = "Failed to update research status.";
        }
        $update_stmt->close();
    } else {
        $_SESSION['error'] = "Invalid request!";
    }
}

// Redirect back to previous page
header("Location: " . ($_SERVER['HTTP_REFERER'] ?? 'dashboard.php'));
exit();
?>