<?php
session_start();
include 'db.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header("Location: login.php");
    exit();
}

echo "<!DOCTYPE html><html><head><title>Delete Debug</title><style>body{font-family:Arial,sans-serif;padding:20px;background:#1a1a2e;color:white;} .success{color:green;} .error{color:red;} .info{color:orange;} pre{background:#2d2d44;padding:15px;border-radius:5px;}</style></head><body>";
echo "<h1>🧪 Delete Function Debug</h1>";

// Test delete functionality
if (isset($_GET['test_delete'])) {
    $test_id = intval($_GET['test_delete']);
    echo "<h2>Testing Delete for Research ID: $test_id</h2>";
    
    // 1. Check if research exists
    echo "<h3>1. Checking if research exists...</h3>";
    $check_sql = "SELECT * FROM researches WHERE id = ?";
    $check_stmt = $conn->prepare($check_sql);
    $check_stmt->bind_param("i", $test_id);
    $check_stmt->execute();
    $check_result = $check_stmt->get_result();
    
    if ($check_result->num_rows === 1) {
        $research = $check_result->fetch_assoc();
        echo "<p class='success'>✅ Research found:</p>";
        echo "<pre>";
        print_r($research);
        echo "</pre>";
        
        // 2. Try to delete
        echo "<h3>2. Attempting to delete...</h3>";
        $delete_sql = "DELETE FROM researches WHERE id = ?";
        $delete_stmt = $conn->prepare($delete_sql);
        $delete_stmt->bind_param("i", $test_id);
        
        if ($delete_stmt->execute()) {
            $affected_rows = $delete_stmt->affected_rows;
            echo "<p class='success'>✅ DELETE EXECUTED SUCCESSFULLY!</p>";
            echo "<p>Affected rows: $affected_rows</p>";
            
            // 3. Verify deletion
            echo "<h3>3. Verifying deletion...</h3>";
            $verify_sql = "SELECT * FROM researches WHERE id = ?";
            $verify_stmt = $conn->prepare($verify_sql);
            $verify_stmt->bind_param("i", $test_id);
            $verify_stmt->execute();
            $verify_result = $verify_stmt->get_result();
            
            if ($verify_result->num_rows === 0) {
                echo "<p class='success'>✅ Research successfully deleted from database!</p>";
            } else {
                echo "<p class='error'>❌ Research still exists in database!</p>";
            }
            $verify_stmt->close();
            
        } else {
            echo "<p class='error'>❌ DELETE FAILED: " . $delete_stmt->error . "</p>";
        }
        $delete_stmt->close();
    } else {
        echo "<p class='error'>❌ Research not found with ID: $test_id</p>";
    }
    $check_stmt->close();
}

// Show all researches
echo "<h2>📚 All Research Records</h2>";
$research_sql = "SELECT id, title, uploaded_at FROM researches ORDER BY id";
$research_result = $conn->query($research_sql);

if ($research_result && $research_result->num_rows > 0) {
    echo "<table border='1' cellpadding='8' style='border-collapse:collapse;width:100%;'>";
    echo "<tr><th>ID</th><th>Title</th><th>Date</th><th>Action</th></tr>";
    while ($research = $research_result->fetch_assoc()) {
        echo "<tr>";
        echo "<td>{$research['id']}</td>";
        echo "<td>{$research['title']}</td>";
        echo "<td>{$research['uploaded_at']}</td>";
        echo "<td><a href='debug_delete.php?test_delete={$research['id']}' style='color:red;'>Test Delete</a></td>";
        echo "</tr>";
    }
    echo "</table>";
} else {
    echo "<p class='info'>No research records found.</p>";
}

// Check database structure
echo "<h2>🔍 Database Structure</h2>";
echo "<h3>researches table:</h3>";
$structure = $conn->query("DESCRIBE researches");
echo "<pre>";
while ($row = $structure->fetch_assoc()) {
    echo "{$row['Field']} | {$row['Type']} | {$row['Null']} | {$row['Key']} | {$row['Default']}\n";
}
echo "</pre>";

// Check foreign key constraints
echo "<h3>Foreign Key Constraints:</h3>";
$constraints = $conn->query("
    SELECT 
        TABLE_NAME,
        COLUMN_NAME,
        CONSTRAINT_NAME,
        REFERENCED_TABLE_NAME,
        REFERENCED_COLUMN_NAME
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE REFERENCED_TABLE_NAME = 'researches'
    OR TABLE_NAME = 'researches'
");

echo "<pre>";
if ($constraints->num_rows > 0) {
    while ($row = $constraints->fetch_assoc()) {
        print_r($row);
    }
} else {
    echo "No foreign key constraints found.\n";
}
echo "</pre>";

echo "<h2>🔧 Quick Fixes</h2>";
echo "<p><a href='fix_database_now.php' style='color:yellow;'>Run Database Fix Script</a></p>";
echo "<p><a href='admin_research.php' style='color:cyan;'>Back to Admin Panel</a></p>";

echo "</body></html>";
?>