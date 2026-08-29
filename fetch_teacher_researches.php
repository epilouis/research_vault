<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';

if (!isset($_SESSION['user_id'])) {
    echo '<div class="col-span-full text-center py-16">
        <div class="glass-card max-w-md mx-auto border border-red-500/30">
            <div class="text-4xl mb-4">🔒</div>
            <h3 class="text-white text-xl font-semibold mb-2">Access Denied</h3>
            <p class="text-green-200">Please log in to view researches.</p>
        </div>
    </div>';
    exit();
}

$isAdminViewer = (($_SESSION['role'] ?? '') === 'admin');

$teacher_id = isset($_GET['teacher_id']) ? (int)$_GET['teacher_id'] : 0;
$strand = $_GET['strand'] ?? '';

// Validate teacher exists
$teacherStmt = $conn->prepare("SELECT name FROM users WHERE id = ? LIMIT 1");
$teacherStmt->bind_param('i', $teacher_id);
$teacherStmt->execute();
$teacher = $teacherStmt->get_result()->fetch_assoc();
$teacherStmt->close();
if (!$teacher) {
    echo '<div class="col-span-full text-center py-16">
        <div class="glass-card max-w-md mx-auto border border-red-500/30">
            <div class="text-4xl mb-4">❌</div>
            <h3 class="text-white text-xl font-semibold mb-2">Teacher Not Found</h3>
            <p class="text-green-200">The requested teacher could not be found.</p>
        </div>
    </div>';
    exit();
}

// Build query using bound parameters only.
if (!empty($strand)) {
    $stmt = $conn->prepare("SELECT id, title, strand, uploaded_at, abstract FROM researches WHERE user_id = ? AND strand = ? ORDER BY uploaded_at DESC");
    $stmt->bind_param('is', $teacher_id, $strand);
} else {
    $stmt = $conn->prepare("SELECT id, title, strand, uploaded_at, abstract FROM researches WHERE user_id = ? ORDER BY uploaded_at DESC");
    $stmt->bind_param('i', $teacher_id);
}
$stmt->execute();
$researches = $stmt->get_result();

if ($researches->num_rows > 0) {
    while ($r = $researches->fetch_assoc()) {
        $strand = trim($r['strand']);
        ?>
        <!-- Research Card -->
        <div class="glass-card research-card hover:transform hover:scale-105 transition-all duration-300 border border-green-500/30"
             data-strand="<?= htmlspecialchars($strand); ?>">
          <!-- Card Header -->
          <div class="mb-4">
            <h3 class="font-bold text-white text-lg mb-2 line-clamp-2"><?= htmlspecialchars($r['title']); ?></h3>
          </div>

          <!-- Card Info -->
          <div class="space-y-2 mb-4">
            <div class="flex justify-between text-xs">
              <span class="bg-red-600/50 text-white px-2 py-1 rounded-full">🎓 <?= htmlspecialchars($strand); ?></span>
              <span class="text-green-200"><?= date('M d, Y', strtotime($r['uploaded_at'])); ?></span>
            </div>
          </div>

          <!-- Abstract -->
          <p class="text-green-100 text-sm mb-4 line-clamp-3 leading-relaxed">
            <?= htmlspecialchars(substr($r['abstract'] ?? '', 0, 120)); ?>
            <?php if (strlen($r['abstract'] ?? '') > 120): ?>...<?php endif; ?>
          </p>

          <!-- Action Buttons -->
          <div class="flex gap-2 pt-4 border-t border-green-500/30">
            <a href="view_research.php?id=<?= (int)$r['id']; ?>" target="_blank"
               class="flex-1 text-center bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
              👁️ View
            </a>
            <?php if ($isAdminViewer): ?>
            <a href="download_pdf.php?id=<?= (int)$r['id']; ?>"
               class="flex-1 text-center bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
              📥 Admin Download
            </a>
            <?php endif; ?>
          </div>
        </div>
        <?php
    }
} else {
    echo '<div class="col-span-full text-center py-16">
        <div class="glass-card max-w-md mx-auto border border-green-500/30">
            <div class="text-6xl mb-4">👨‍🏫</div>
            <h3 class="text-white text-xl font-semibold mb-2">No Researches Found</h3>
            <p class="text-green-200 mb-4">';
    
    if (!empty($strand)) {
        echo "No research papers found for strand: " . htmlspecialchars($strand);
    } else {
        echo "No research papers uploaded yet.";
    }
    
    echo '</p>';
    
    if (!empty($strand)) {
        echo '<button onclick="clearTeacherFilter()" 
                class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors duration-200">
                View All Researches
              </button>';
    }
    
    echo '</div></div>';
}
?>