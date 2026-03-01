<?php
session_start();
include 'includes/db.php';

if (!isset($_SESSION['user_id'])) {
    echo "Access denied";
    exit();
}

// Get teacher and filter values from GET
$teacher_id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$filter_strand = isset($_GET['strand']) ? trim($_GET['strand']) : '';
$filter_year = isset($_GET['year']) ? trim($_GET['year']) : '';

// Get teacher info
$teacher = $conn->query("SELECT id, name, profile_pic FROM users WHERE id=$teacher_id")->fetch_assoc();
if (!$teacher) {
    echo "<div class='text-red-500'>Teacher not found.</div>";
    exit();
}

// Build query
$sql = "SELECT * FROM researches WHERE user_id=$teacher_id";

if ($filter_strand !== '') {
    $filter_strand_safe = $conn->real_escape_string($filter_strand);
    $sql .= " AND strand='$filter_strand_safe'";
}

if ($filter_year !== '') {
    $filter_year_safe = (int)$filter_year;
    $sql .= " AND year=$filter_year_safe";
}

$sql .= " ORDER BY uploaded_at DESC";

$result = $conn->query($sql);
?>

<div class="glass-card p-4 mb-4 max-w-4xl mx-auto">
    <div class="flex items-center gap-4 mb-4">
        <img src="<?= htmlspecialchars($teacher['profile_pic'] ?: 'pfp.jpg') ?>" class="h-16 w-16 rounded-full border-2 border-red-700 object-cover">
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
            $strands = $conn->query("SELECT DISTINCT strand FROM researches WHERE user_id=$teacher_id ORDER BY strand ASC");
            while ($s = $strands->fetch_assoc()):
                $selected = ($filter_strand == $s['strand']) ? 'selected' : '';
            ?>
                <option value="<?= htmlspecialchars($s['strand']) ?>" <?= $selected ?>><?= htmlspecialchars($s['strand']) ?></option>
            <?php endwhile; ?>
        </select>

        <select name="year" class="border px-3 py-1 rounded">
            <option value="">All Years</option>
            <?php
            $years = $conn->query("SELECT DISTINCT year FROM researches WHERE user_id=$teacher_id ORDER BY year DESC");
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
                        <a href="<?= 'uploads/' . rawurlencode(basename($r['pdf_path'])) ?>" download class="bg-red-600 text-white px-3 py-1 rounded">Download</a>
                    </div>
                </div>
            <?php endwhile; ?>
        <?php else: ?>
            <p class="text-gray-500 col-span-full">No uploads found with these filters.</p>
        <?php endif; ?>
    </div>
</div>
