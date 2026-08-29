<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php'; // Your database connection file

header('Content-Type: application/json');

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    echo json_encode(['success' => false, 'message' => 'Unauthorized access']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    rv_require_csrf();
    $codeId = isset($_POST['code_id']) ? intval($_POST['code_id']) : 0;
    
    if ($codeId <= 0) {
        echo json_encode(['success' => false, 'message' => 'Invalid code ID']);
        exit;
    }
    
    try {
        // Check if code exists
        $checkStmt = $conn->prepare("SELECT id FROM registration_codes WHERE id = ?");
        $checkStmt->bind_param("i", $codeId);
        $checkStmt->execute();
        $checkResult = $checkStmt->get_result();
        
        if ($checkResult->num_rows === 0) {
            echo json_encode(['success' => false, 'message' => 'Code not found']);
            exit;
        }
        
        // Delete the code
        $deleteStmt = $conn->prepare("DELETE FROM registration_codes WHERE id = ?");
        $deleteStmt->bind_param("i", $codeId);
        
        if ($deleteStmt->execute()) {
            echo json_encode([
                'success' => true, 
                'message' => 'Code deleted successfully'
            ]);
        } else {
            echo json_encode([
                'success' => false, 
                'message' => 'Failed to delete: ' . $conn->error
            ]);
        }
        
        $deleteStmt->close();
        $checkStmt->close();
        
    } catch (Exception $e) {
        echo json_encode([
            'success' => false, 
            'message' => 'Error: ' . $e->getMessage()
        ]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
