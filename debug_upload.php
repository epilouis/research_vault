<?php
session_start();
include 'db.php';

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit();
}

echo "<h2>Duplicate Detection Debug</h2>";

// Check a specific file
if (isset($_POST['check_file'])) {
    $file = $_FILES['check_file'];
    
    if ($file['error'] === UPLOAD_ERR_OK) {
        // Calculate hash of uploaded file
        $uploaded_hash = hash_file('sha256', $file['tmp_name']);
        $uploaded_size = $file['size'];
        
        echo "<h3>Uploaded File Analysis:</h3>";
        echo "<p><strong>File:</strong> " . htmlspecialchars($file['name']) . "</p>";
        echo "<p><strong>Size:</strong> " . $uploaded_size . " bytes</p>";
        echo "<p><strong>SHA-256 Hash:</strong> " . $uploaded_hash . "</p>";
        
        // Check against database
        $stmt = $conn->prepare("SELECT id, title, file_hash, file_size FROM researches WHERE file_hash = ?");
        $stmt->bind_param("s", $uploaded_hash);
        $stmt->execute();
        $result = $stmt->get_result();
        
        echo "<h3>Database Check:</h3>";
        if ($result->num_rows > 0) {
            echo "<p style='color: red;'>❌ DUPLICATE FOUND!</p>";
            while ($row = $result->fetch_assoc()) {
                echo "<div style='background: #f8d7da; padding: 10px; margin: 5px;'>";
                echo "<p><strong>Existing Research:</strong></p>";
                echo "<p>ID: {$row['id']}</p>";
                echo "<p>Title: " . htmlspecialchars($row['title']) . "</p>";
                echo "<p>Stored Hash: " . $row['file_hash'] . "</p>";
                echo "<p>Stored Size: " . $row['file_size'] . " bytes</p>";
                echo "</div>";
            }
        } else {
            echo "<p style='color: green;'>✅ No duplicates found in database</p>";
            
            // Show all file hashes in database for comparison
            echo "<h4>All File Hashes in Database:</h4>";
            $all_hashes = $conn->query("SELECT id, title, file_hash, file_size FROM researches WHERE file_hash IS NOT NULL AND file_hash != ''");
            echo "<table border='1' cellpadding='5' style='font-size: 12px;'>";
            echo "<tr><th>ID</th><th>Title</th><th>File Hash (first 20 chars)</th><th>Size</th></tr>";
            while ($row = $all_hashes->fetch_assoc()) {
                echo "<tr>";
                echo "<td>{$row['id']}</td>";
                echo "<td>" . htmlspecialchars(substr($row['title'], 0, 30)) . "...</td>";
                echo "<td>" . substr($row['file_hash'], 0, 20) . "...</td>";
                echo "<td>{$row['file_size']}</td>";
                echo "</tr>";
            }
            echo "</table>";
        }
    }
}

echo "<h3>Test Duplicate Detection:</h3>";
echo "<form method='post' enctype='multipart/form-data'>";
echo "<input type='file' name='check_file' accept='application/pdf' required>";
echo "<input type='submit' value='Check for Duplicates'>";
echo "</form>";

// Test hash calculation consistency
echo "<h3>Hash Calculation Test:</h3>";
$test_file = 'uploads/test_hash_consistency.pdf';
if (file_exists($test_file)) {
    $hash1 = hash_file('sha256', $test_file);
    $hash2 = hash_file('sha256', $test_file);
    echo "<p>File: $test_file</p>";
    echo "<p>First hash: $hash1</p>";
    echo "<p>Second hash: $hash2</p>";
    echo "<p>Hashes match: " . ($hash1 === $hash2 ? '✅ YES' : '❌ NO') . "</p>";
} else {
    echo "<p>Create a test file at: $test_file to check hash consistency</p>";
}
?>