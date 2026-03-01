<?php
require_once 'includes/db.php';

echo "<h2>Updating Comments System...</h2>";

// Check if columns exist
$columns = ['deleted_at', 'is_deleted'];
foreach ($columns as $column) {
    $check = $conn->query("SHOW COLUMNS FROM comments LIKE '$column'");
    if ($check->num_rows == 0) {
        if ($column == 'deleted_at') {
            $conn->query("ALTER TABLE comments ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL");
        } else {
            $conn->query("ALTER TABLE comments ADD COLUMN is_deleted BOOLEAN DEFAULT FALSE");
        }
        echo "✅ Added '$column' column to comments<br>";
    } else {
        echo "✅ '$column' column already exists<br>";
    }
}

// Create comment_reactions table if it doesn't exist
$sql = "CREATE TABLE IF NOT EXISTS comment_reactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    comment_id INT NOT NULL,
    reaction_type ENUM('like', 'dislike') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_comment_reaction (user_id, comment_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (comment_id) REFERENCES comments(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

if ($conn->query($sql)) {
    echo "✅ Created comment_reactions table<br>";
} else {
    echo "❌ Error creating comment_reactions table: " . $conn->error . "<br>";
}

echo "<h3>✅ Migration completed!</h3>";
echo "<p><a href='all_researches.php'>Go to All Researches</a></p>";
?>