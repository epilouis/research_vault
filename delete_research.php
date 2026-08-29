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
    
    if ($research_id > 0) {
        // Get research details to delete file
        $get_sql = "SELECT pdf_path FROM researches WHERE id = ?";
        $get_stmt = $conn->prepare($get_sql);
        $get_stmt->bind_param("i", $research_id);
        $get_stmt->execute();
        $result = $get_stmt->get_result();
        
        if ($result->num_rows === 1) {
            $research = $result->fetch_assoc();
            
            // Delete the research record
            $delete_sql = "DELETE FROM researches WHERE id = ?";
            $delete_stmt = $conn->prepare($delete_sql);
            $delete_stmt->bind_param("i", $research_id);
            
            if ($delete_stmt->execute()) {
                rv_ai_delete_index($conn, $research_id);
                // Delete the associated file if it exists
                if (!empty($research['pdf_path']) && file_exists($research['pdf_path'])) {
                    unlink($research['pdf_path']);
                }
                $_SESSION['success'] = "Research deleted successfully!";
            } else {
                $_SESSION['error'] = "Failed to delete research.";
            }
            $delete_stmt->close();
        } else {
            $_SESSION['error'] = "Research not found!";
        }
        $get_stmt->close();
    } else {
        $_SESSION['error'] = "Invalid research ID!";
    }
}

// Redirect back to previous page
header("Location: " . ($_SERVER['HTTP_REFERER'] ?? 'dashboard.php'));
exit();
?>