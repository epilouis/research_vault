<?php
require_once 'includes/db.php';

echo "<h2>Adding Reply System to Comments...</h2>";

// Check if parent_id column exists
$check = $conn->query("SHOW COLUMNS FROM comments LIKE 'parent_id'");
if ($check->num_rows == 0) {
    // Add parent_id column
    $sql = "ALTER TABLE comments ADD COLUMN parent_id INT DEFAULT NULL";
    if ($conn->query($sql)) {
        echo "✅ Added 'parent_id' column to comments table<br>";
        
        // Add foreign key constraint
        $sql = "ALTER TABLE comments ADD FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE";
        if ($conn->query($sql)) {
            echo "✅ Added foreign key constraint for parent_id<br>";
        }
        
        // Add index for better performance
        $sql = "CREATE INDEX idx_comments_parent ON comments(parent_id)";
        if ($conn->query($sql)) {
            echo "✅ Created index for parent_id<br>";
        }
    } else {
        echo "❌ Error adding parent_id column: " . $conn->error . "<br>";
    }
} else {
    echo "✅ 'parent_id' column already exists<br>";
}

echo "<h3>✅ Migration completed!</h3>";
echo "<p><a href='all_researches.php'>Go to All Researches</a></p>";
?>