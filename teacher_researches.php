<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';

if (!isset($_SESSION['user_id'])) {
    echo "Access denied";
    exit();
}

$isAdminViewer = (($_SESSION['role'] ?? '') === 'admin');

// Get teacher and filter values from GET
$teacher_id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$filter_strand = isset($_GET['strand']) ? trim($_GET['strand']) : '';
$filter_year = isset($_GET['year']) ? trim($_GET['year']) : '';

// Get teacher info
$teacherStmt = $conn->prepare("SELECT id, name, profile_pic FROM users WHERE id = ? LIMIT 1");
$teacherStmt->bind_param('i', $teacher_id);
$teacherStmt->execute();
$teacher = $teacherStmt->get_result()->fetch_assoc();
$teacherStmt->close();
if (!$teacher) {
    echo "<div class='text-red-500'>Teacher not found.</div>";
    exit();
}
$teacherProfilePic = !empty($teacher['profile_pic']) && file_exists(__DIR__ . '/uploads/' . $teacher['profile_pic'])
    ? 'uploads/' . $teacher['profile_pic']
    : 'pfp.jpg';

// Build query using prepared statements only.
$filter_year_int = (int)$filter_year;
if ($filter_strand !== '' && $filter_year !== '') {
    $stmt = $conn->prepare("SELECT id, title, year, abstract FROM researches WHERE user_id = ? AND strand = ? AND year = ? ORDER BY uploaded_at DESC");
    $stmt->bind_param('isi', $teacher_id, $filter_strand, $filter_year_int);
} elseif ($filter_strand !== '') {
    $stmt = $conn->prepare("SELECT id, title, year, abstract FROM researches WHERE user_id = ? AND strand = ? ORDER BY uploaded_at DESC");
    $stmt->bind_param('is', $teacher_id, $filter_strand);
} elseif ($filter_year !== '') {
    $stmt = $conn->prepare("SELECT id, title, year, abstract FROM researches WHERE user_id = ? AND year = ? ORDER BY uploaded_at DESC");
    $stmt->bind_param('ii', $teacher_id, $filter_year_int);
} else {
    $stmt = $conn->prepare("SELECT id, title, year, abstract FROM researches WHERE user_id = ? ORDER BY uploaded_at DESC");
    $stmt->bind_param('i', $teacher_id);
}
$stmt->execute();
$result = $stmt->get_result();
?>

<div class="glass-card p-4 mb-4 max-w-4xl mx-auto">
    <div class="flex items-center gap-4 mb-4">
        <img src="<?= htmlspecialchars($teacherProfilePic) ?>" alt="<?= htmlspecialchars($teacher['name']) ?>" class="h-16 w-16 rounded-full border-2 border-red-700 object-cover teacher-avatar-img" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='pfp.jpg'">
        <div>
            <h2 class="text-xl font-semibold text-red-400"><?= htmlspecialchars($teacher['name']) ?></h2>
            <p class="text-sm text-gray-300">Uploads by this teacher</p>
        </div>
    </div>

    <form method="GET" class="flex gap-3 mb-4 flex-wrap">
        <input type="hidden" name="id" value="<?= $teacher_id ?>">
        <select name="strand" class="border px-3 py-1 rounded">
            <option value="">All Strands</option>
            <?php
            $strandStmt = $conn->prepare("SELECT DISTINCT strand FROM researches WHERE user_id = ? ORDER BY strand ASC");
            $strandStmt->bind_param('i', $teacher_id);
            $strandStmt->execute();
            $strands = $strandStmt->get_result();
            while ($s = $strands->fetch_assoc()):
                $selected = ($filter_strand == $s['strand']) ? 'selected' : '';
            ?>
                <option value="<?= htmlspecialchars($s['strand']) ?>" <?= $selected ?>><?= htmlspecialchars($s['strand']) ?></option>
            <?php endwhile; ?>
        </select>

        <select name="year" class="border px-3 py-1 rounded">
            <option value="">All Years</option>
            <?php
            $yearStmt = $conn->prepare("SELECT DISTINCT year FROM researches WHERE user_id = ? ORDER BY year DESC");
            $yearStmt->bind_param('i', $teacher_id);
            $yearStmt->execute();
            $years = $yearStmt->get_result();
            while ($y = $years->fetch_assoc()):
                $selected = ($filter_year == $y['year']) ? 'selected' : '';
            ?>
                <option value="<?= $y['year'] ?>" <?= $selected ?>><?= $y['year'] ?></option>
            <?php endwhile; ?>
        </select>

        <button type="submit" class="bg-green-700 text-white px-4 py-1 rounded hover:bg-green-800">Filter</button>
    </form>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <?php if ($result->num_rows > 0): ?>
            <?php while ($r = $result->fetch_assoc()): ?>
                <div class="glass-card p-3 mb-3 border-l-4 border-green-700 hover:scale-105 transition-transform duration-200">
                    <h3 class="font-semibold text-green-800"><?= htmlspecialchars($r['title']) ?></h3>
                    <p class="text-xs text-gray-500">Year: <?= htmlspecialchars($r['year']) ?></p>
                    <p class="text-sm text-gray-700 mt-2"><?= htmlspecialchars(substr($r['abstract'] ?? '', 0, 150)) ?>...</p>
                    <div class="mt-2 flex gap-2">
                        <a href="view_research.php?id=<?= $r['id'] ?>" target="_blank" class="text-green-700 hover:underline">View</a>
                        <?php if ($isAdminViewer): ?><a href="download_pdf.php?id=<?= (int)$r['id'] ?>" class="bg-red-600 text-white px-3 py-1 rounded">Admin Download</a><?php endif; ?>
                    </div>
                </div>
            <?php endwhile; ?>
        <?php else: ?>
            <p class="text-gray-500 col-span-full">No uploads found with these filters.</p>
        <?php endif; ?>
    </div>
</div>
