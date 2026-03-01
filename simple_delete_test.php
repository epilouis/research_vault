<?php
include 'db.php';

echo "<h1>Simple Delete Test</h1><pre>";

// Get the first research ID
$result = $conn->query("SELECT id FROM researches LIMIT 1");
if ($result->num_rows > 0) {
    $research = $result->fetch_assoc();
    $test_id = $research['id'];
    
    echo "Testing delete for research ID: $test_id\n\n";
    
    // Simple direct delete
    $sql = "DELETE FROM researches WHERE id = $test_id";
    echo "SQL: $sql\n\n";
    
    if ($conn->query($sql)) {
        echo "✅ SUCCESS! Research deleted.\n";
        echo "Affected rows: " . $conn->affected_rows . "\n";
    } else {
        echo "❌ FAILED: " . $conn->error . "\n";
    }
} else {
    echo "No researches found to test with.\n";
}

echo "</pre>";
echo "<a href='admin_research.php'>Back to Admin</a>";
?>