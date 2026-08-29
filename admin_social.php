<?php
require_once 'includes/security.php';
rv_start_session();
require_once 'includes/db.php';
require_once 'includes/schema.php';

// Check if user is logged in and is admin
if (!isset($_SESSION['user_id']) || !isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    header('Location: login.php');
    exit();
}

$admin_id = $_SESSION['user_id'];
$message = "";
$error = "";

$socialSchemaReady = rv_schema_table_exists($conn, 'admin_social_links');
if ($socialSchemaReady) {
    foreach (['id', 'admin_id', 'platform', 'url', 'icon_class', 'display_text', 'display_order', 'is_active', 'created_at'] as $column) {
        if (!rv_schema_column_exists($conn, 'admin_social_links', $column)) {
            $socialSchemaReady = false;
            break;
        }
    }
}
if (!$socialSchemaReady) {
    rv_schema_report_missing('administrator social links', 'database/migrations/006_admin_social_links.sql');
}


// Handle form submission
if ($_SERVER["REQUEST_METHOD"] === "POST" && !$socialSchemaReady) {
    rv_require_csrf();
    $error = "Social-link storage is not initialized. Run database/migrations/006_admin_social_links.sql during deployment.";
} elseif ($_SERVER["REQUEST_METHOD"] === "POST") {
    rv_require_csrf();
    if (isset($_POST['add_social'])) {
        $platform = trim($_POST['platform'] ?? '');
        $url = trim($_POST['url'] ?? '');
        $icon_class = trim($_POST['icon_class'] ?? 'fas fa-link');
        $display_text = trim($_POST['display_text'] ?? '');
        $display_order = intval($_POST['display_order'] ?? 0);
        
        if (empty($platform) || empty($url) || empty($display_text)) {
            $error = "⚠️ Platform, URL, and Display Text are required.";
        } else {
            // Insert new social link
            $sql = "INSERT INTO admin_social_links (admin_id, platform, url, icon_class, display_text, display_order) 
                    VALUES (?, ?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("issssi", $admin_id, $platform, $url, $icon_class, $display_text, $display_order);
            
            if ($stmt->execute()) {
                $message = "✅ Social media link added successfully!";
            } else {
                $error = "❌ Failed to add social link: " . $stmt->error;
            }
            $stmt->close();
        }
    }
    elseif (isset($_POST['delete_social'])) {
        $social_id = intval($_POST['social_id'] ?? 0);
        
        if ($social_id > 0) {
            $sql = "DELETE FROM admin_social_links WHERE id = ? AND admin_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ii", $social_id, $admin_id);
            
            if ($stmt->execute()) {
                $message = "✅ Social link deleted successfully!";
            } else {
                $error = "❌ Failed to delete social link.";
            }
            $stmt->close();
        }
    }
    elseif (isset($_POST['toggle_social'])) {
        $social_id = intval($_POST['social_id'] ?? 0);
        
        if ($social_id > 0) {
            // Get current status
            $sql = "SELECT is_active FROM admin_social_links WHERE id = ? AND admin_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ii", $social_id, $admin_id);
            $stmt->execute();
            $result = $stmt->get_result();
            
            if ($result->num_rows > 0) {
                $row = $result->fetch_assoc();
                $new_status = $row['is_active'] ? 0 : 1;
                
                // Update status
                $update_sql = "UPDATE admin_social_links SET is_active = ? WHERE id = ? AND admin_id = ?";
                $update_stmt = $conn->prepare($update_sql);
                $update_stmt->bind_param("iii", $new_status, $social_id, $admin_id);
                
                if ($update_stmt->execute()) {
                    $message = "✅ Social link status updated!";
                } else {
                    $error = "❌ Failed to update status.";
                }
                $update_stmt->close();
            }
            $stmt->close();
        }
    }
    elseif (isset($_POST['edit_social'])) {
        $social_id = intval($_POST['social_id'] ?? 0);
        $platform = trim($_POST['platform'] ?? '');
        $url = trim($_POST['url'] ?? '');
        $icon_class = trim($_POST['icon_class'] ?? 'fas fa-link');
        $display_text = trim($_POST['display_text'] ?? '');
        $display_order = intval($_POST['display_order'] ?? 0);
        
        if ($social_id > 0 && !empty($platform) && !empty($url) && !empty($display_text)) {
            $sql = "UPDATE admin_social_links 
                    SET platform = ?, url = ?, icon_class = ?, display_text = ?, display_order = ?
                    WHERE id = ? AND admin_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ssssiii", $platform, $url, $icon_class, $display_text, $display_order, $social_id, $admin_id);
            
            if ($stmt->execute()) {
                $message = "✅ Social link updated successfully!";
            } else {
                $error = "❌ Failed to update social link.";
            }
            $stmt->close();
        }
    }
}

// Get existing social links
$social_links = [];
if ($socialSchemaReady) {
    $sql = "SELECT id, platform, url, icon_class, display_text, display_order, is_active FROM admin_social_links WHERE admin_id = ? ORDER BY display_order, platform";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $admin_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    while ($row = $result->fetch_assoc()) {
        $social_links[] = $row;
    }
    $stmt->close();
}
?>

<!DOCTYPE html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Social Links</title>
<script>
(function(){
    const saved = localStorage.getItem('theme');
    const preferred = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', saved || preferred);
})();
</script>
<link rel="stylesheet" href="assets/css/tailwind.css?v=7">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&amp;display=swap">
<style>
:root{
    --primary-purple:#7C3AED;--secondary-purple:#8B5CF6;--light-purple:#A78BFA;
    --accent-yellow:#FBBF24;--secondary-yellow:#F59E0B;
    --bg-color:#FAFAFA;--card-bg:#FFFFFF;--text-primary:#1F2937;--text-secondary:#6B7280;
    --border-color:#E5E7EB;--hover-color:#F3F4F6;--shadow-color:rgba(15,23,42,.08);
    --input-bg:#FFFFFF;--table-head:#F8FAFC;
}
[data-theme="dark"]{
    --bg-color:#0F172A;--card-bg:#1E293B;--text-primary:#F8FAFC;--text-secondary:#CBD5E1;
    --border-color:#374151;--hover-color:#334155;--shadow-color:rgba(0,0,0,.28);
    --input-bg:#172033;--table-head:#172033;
}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;font-family:'Inter',sans-serif;background:var(--bg-color);color:var(--text-primary)}body{overflow-x:hidden}.app-container{display:flex;min-height:100vh}.right-panel{flex:1;margin-left:18rem;padding:2rem;background:var(--bg-color);min-height:100vh;min-width:0}.page-shell{max-width:1280px;margin:0 auto}.eyebrow{font-size:.8rem;font-weight:700;color:var(--text-secondary);margin-bottom:.35rem}.main-heading{font-size:2rem;font-weight:800;margin:0;background:linear-gradient(135deg,var(--primary-purple),var(--accent-yellow));-webkit-background-clip:text;background-clip:text;color:transparent}.muted{color:var(--text-secondary)}
.glass-card{background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;box-shadow:0 4px 12px var(--shadow-color)}.section-card{padding:1.25rem 1.35rem}.card-title{font-size:1.02rem;font-weight:800;color:var(--text-primary);margin:0}.card-sub{font-size:.78rem;color:var(--text-secondary);margin-top:.2rem}.card-header{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1.15rem}
.analytics-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin:1.45rem 0}.analytics-card{background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:1.15rem;box-shadow:0 2px 8px var(--shadow-color);display:flex;align-items:center;gap:.9rem}.analytics-icon{width:2.8rem;height:2.8rem;border-radius:.8rem;display:flex;align-items:center;justify-content:center;font-size:1.25rem;background:linear-gradient(135deg,rgba(124,58,237,.16),rgba(251,191,36,.18));flex:0 0 auto}.analytics-value{font-size:1.45rem;font-weight:800;line-height:1}.analytics-label{font-size:.78rem;color:var(--text-secondary);margin-top:.28rem}
.template-grid{display:grid;grid-template-columns:1fr 1fr;gap:.65rem}.template-btn{justify-content:flex-start;width:100%;background:var(--hover-color)}.template-btn i{width:1rem;text-align:center;color:var(--primary-purple)}[data-theme="dark"] .template-btn i{color:#C4B5FD}
.alert{padding:.9rem 1rem;border-radius:.8rem;margin-bottom:1rem;border:1px solid;font-size:.86rem;font-weight:650}.alert-success{background:rgba(34,197,94,.1);border-color:rgba(34,197,94,.25);color:#15803D}.alert-error{background:rgba(239,68,68,.1);border-color:rgba(239,68,68,.25);color:#B91C1C}[data-theme="dark"] .alert-success{color:#86EFAC}[data-theme="dark"] .alert-error{color:#FCA5A5}
.table-card{overflow:hidden;margin-bottom:1.35rem}.table-heading{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1.15rem 1.25rem;border-bottom:1px solid var(--border-color)}.table-wrap{overflow-x:auto}.social-table{width:100%;border-collapse:collapse;min-width:900px;font-size:.82rem}.social-table th{padding:.82rem .9rem;text-align:left;background:var(--table-head);color:var(--text-secondary);font-size:.72rem;text-transform:uppercase;letter-spacing:.04em;border-bottom:1px solid var(--border-color);white-space:nowrap}.social-table td{padding:.82rem .9rem;border-bottom:1px solid var(--border-color);vertical-align:middle;color:var(--text-primary)}.social-table tbody tr:hover{background:var(--hover-color)}.social-table tbody tr:last-child td{border-bottom:0}.social-icon{width:2.3rem;height:2.3rem;border-radius:.7rem;background:linear-gradient(135deg,rgba(124,58,237,.14),rgba(251,191,36,.14));display:flex;align-items:center;justify-content:center;color:var(--primary-purple)}[data-theme="dark"] .social-icon{color:#C4B5FD}.url-link{color:var(--primary-purple);text-decoration:none;display:block;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}[data-theme="dark"] .url-link{color:#C4B5FD}.url-link:hover{text-decoration:underline}.status-badge{border:0;display:inline-flex;align-items:center;gap:.35rem;padding:.38rem .65rem;border-radius:999px;font-size:.72rem;font-weight:800;cursor:pointer}.status-active{background:rgba(34,197,94,.12);color:#15803D}.status-inactive{background:rgba(245,158,11,.13);color:#B45309}[data-theme="dark"] .status-active{color:#86EFAC}[data-theme="dark"] .status-inactive{color:#FCD34D}.empty-state{text-align:center;padding:3rem 1rem;color:var(--text-secondary)}.empty-icon{font-size:2.1rem;margin-bottom:.6rem}
.preview-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:.75rem}.preview-item{display:flex;align-items:center;gap:.75rem;padding:.8rem;background:var(--hover-color);border:1px solid var(--border-color);border-radius:.75rem}.preview-name{font-size:.83rem;font-weight:800}.preview-text{font-size:.72rem;color:var(--text-secondary);margin-top:.12rem}
.footer-note{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding-top:1rem;margin-top:1rem;border-top:1px solid var(--border-color);font-size:.76rem;color:var(--text-secondary)}
#themeToggle{position:fixed;right:1.25rem;bottom:1.25rem;z-index:1200;width:2.8rem;height:2.8rem;border:0;border-radius:999px;color:#fff;background:linear-gradient(135deg,var(--primary-purple),var(--accent-yellow));box-shadow:0 5px 18px rgba(124,58,237,.3);cursor:pointer;font-size:1.05rem}
@media(max-width:1050px){.grid-2{grid-template-columns:1fr}.right-panel{padding:1.25rem}.analytics-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:900px){.right-panel{margin-left:0;padding-top:4.5rem}}
@media(max-width:650px){.analytics-grid{grid-template-columns:1fr}.template-grid{grid-template-columns:1fr}.main-heading{font-size:1.65rem}.right-panel{padding-left:.85rem;padding-right:.85rem}.card-header,.footer-note{flex-direction:column;align-items:flex-start}}
</style>
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/js/rv-ux.js?v=2" defer></script></head>
<body>
<button id="themeToggle" type="button" aria-label="Toggle theme">🌙</button>
<div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel" id="main-content">
<div class="page-shell">
    <header class="mb-6">
        <p class="eyebrow">Administration</p>
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
                <h1 class="main-heading">🔗 Social Links</h1>
                <p class="muted mt-2 text-sm">Manage the contact links shown on the ResearchVault administrators page.</p>
            </div>
            <a href="contact_admin.php" class="btn btn-secondary"><i class="fas fa-eye"></i> View Contact Page</a>
        </div>
    </header>

    <?php $activeCount=0; foreach($social_links as $link){ if(!empty($link['is_active'])) $activeCount++; } $inactiveCount=count($social_links)-$activeCount; ?>
    <section class="analytics-grid">
        <div class="analytics-card"><div class="analytics-icon">🔗</div><div><div class="analytics-value"><?= count($social_links) ?></div><div class="analytics-label">Total links</div></div></div>
        <div class="analytics-card"><div class="analytics-icon">✅</div><div><div class="analytics-value"><?= $activeCount ?></div><div class="analytics-label">Active links</div></div></div>
        <div class="analytics-card"><div class="analytics-icon">⏸️</div><div><div class="analytics-value"><?= $inactiveCount ?></div><div class="analytics-label">Inactive links</div></div></div>
    </section>

    <?php if(!empty($message)): ?><div class="alert alert-success"><?= htmlspecialchars($message) ?></div><?php endif; ?>
    <?php if(!empty($error)): ?><div class="alert alert-error"><?= htmlspecialchars($error) ?></div><?php endif; ?>

    <section class="grid-2">
        <div class="glass-card section-card">
            <div class="card-header"><div><h2 class="card-title">➕ Add New Social Link</h2><p class="card-sub">Create a contact method that can appear on the public contact page.</p></div></div>
            <form method="POST">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>">
                <div class="form-group"><label class="form-label">Platform Name</label><input type="text" name="platform" class="form-input" placeholder="e.g., Facebook, Instagram" required></div>
                <div class="form-group"><label class="form-label">URL</label><input type="url" name="url" class="form-input" placeholder="https://..." required></div>
                <div class="form-group"><label class="form-label">Display Text</label><input type="text" name="display_text" class="form-input" placeholder="e.g., Follow on Facebook" required></div>
                <div class="form-group"><label class="form-label">Icon Class (FontAwesome)</label><input type="text" name="icon_class" class="form-input" placeholder="fab fa-facebook-f" value="fab fa-facebook-f"><small class="help-text">Examples: <code>fab fa-facebook-f</code>, <code>fab fa-instagram</code>, <code>fas fa-envelope</code></small></div>
                <div class="form-group"><label class="form-label">Display Order</label><input type="number" name="display_order" class="form-input" value="0" min="0"></div>
                <button type="submit" name="add_social" class="btn btn-primary btn-full"><i class="fas fa-plus"></i> Add Social Link</button>
            </form>
        </div>

        <div class="glass-card section-card">
            <div class="card-header"><div><h2 class="card-title">⚡ Quick Add Templates</h2><p class="card-sub">Start with a common platform and edit the details afterward if needed.</p></div></div>
            <div class="template-grid">
            <?php $templates=[
                ['platform'=>'Facebook','url'=>'https://facebook.com/','icon_class'=>'fab fa-facebook-f','display_text'=>'Follow on Facebook'],
                ['platform'=>'Twitter','url'=>'https://twitter.com/','icon_class'=>'fab fa-twitter','display_text'=>'Follow on Twitter'],
                ['platform'=>'Instagram','url'=>'https://instagram.com/','icon_class'=>'fab fa-instagram','display_text'=>'Follow on Instagram'],
                ['platform'=>'Email','url'=>'mailto:','icon_class'=>'fas fa-envelope','display_text'=>'Send Email'],
                ['platform'=>'Phone','url'=>'tel:','icon_class'=>'fas fa-phone','display_text'=>'Call Now'],
                ['platform'=>'WhatsApp','url'=>'https://wa.me/','icon_class'=>'fab fa-whatsapp','display_text'=>'Message on WhatsApp']
            ]; foreach($templates as $template): ?>
                <form method="POST">
                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>">
                    <input type="hidden" name="platform" value="<?= htmlspecialchars($template['platform']) ?>">
                    <input type="hidden" name="url" value="<?= htmlspecialchars($template['url']) ?>">
                    <input type="hidden" name="icon_class" value="<?= htmlspecialchars($template['icon_class']) ?>">
                    <input type="hidden" name="display_text" value="<?= htmlspecialchars($template['display_text']) ?>">
                    <button type="submit" name="add_social" class="btn btn-secondary template-btn"><i class="<?= htmlspecialchars($template['icon_class']) ?>"></i> Add <?= htmlspecialchars($template['platform']) ?></button>
                </form>
            <?php endforeach; ?>
            </div>
        </div>
    </section>

    <section class="glass-card table-card">
        <div class="table-heading"><div><h2 class="card-title">Current Social Links</h2><p class="card-sub"><?= count($social_links) ?> link<?= count($social_links)===1?'':'s' ?> configured</p></div></div>
        <?php if(empty($social_links)): ?>
            <div class="empty-state"><div class="empty-icon">✨</div><strong>No social links yet</strong><div class="mt-1">Add your first link using the form above.</div></div>
        <?php else: ?>
        <div class="table-wrap">
            <table class="social-table"><thead><tr><th>Platform</th><th>Icon</th><th>URL</th><th>Display Text</th><th>Order</th><th>Status</th><th>Actions</th></tr></thead><tbody>
            <?php foreach($social_links as $link): ?>
                <tr>
                    <td><strong><?= htmlspecialchars($link['platform']) ?></strong></td>
                    <td><div class="social-icon"><i class="<?= htmlspecialchars($link['icon_class']) ?>"></i></div></td>
                    <td><a href="<?= htmlspecialchars($link['url']) ?>" target="_blank" rel="noopener noreferrer" class="url-link" title="<?= htmlspecialchars($link['url']) ?>"><?= htmlspecialchars($link['url']) ?></a></td>
                    <td><?= htmlspecialchars($link['display_text']) ?></td><td><?= (int)$link['display_order'] ?></td>
                    <td><form method="POST"><input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>"><input type="hidden" name="social_id" value="<?= (int)$link['id'] ?>"><button type="submit" name="toggle_social" class="status-badge <?= $link['is_active']?'status-active':'status-inactive' ?>"><i class="fas fa-<?= $link['is_active']?'check':'pause' ?>-circle"></i><?= $link['is_active']?'Active':'Inactive' ?></button></form></td>
                    <td><form method="POST" data-rv-confirm="Delete this social link?" data-rv-confirm-title="Delete social link?" data-rv-confirm-ok="Delete link" data-rv-confirm-tone="danger"><input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>"><input type="hidden" name="social_id" value="<?= (int)$link['id'] ?>"><button type="submit" name="delete_social" class="btn btn-danger" aria-label="Delete social link"><i class="fas fa-trash"></i></button></form></td>
                </tr>
            <?php endforeach; ?>
            </tbody></table>
        </div>
        <?php endif; ?>
    </section>

    <section class="glass-card section-card">
        <div class="card-header"><div><h2 class="card-title">👁️ Contact Page Preview</h2><p class="card-sub">A quick preview of the active links visitors can use.</p></div></div>
        <div class="preview-grid">
            <?php $previewCount=0; foreach($social_links as $link): if(!empty($link['is_active'])): $previewCount++; ?>
                <div class="preview-item"><div class="social-icon"><i class="<?= htmlspecialchars($link['icon_class']) ?>"></i></div><div><div class="preview-name"><?= htmlspecialchars($link['platform']) ?></div><div class="preview-text"><?= htmlspecialchars($link['display_text']) ?></div></div></div>
            <?php endif; endforeach; ?>
            <?php if($previewCount===0): ?><div class="empty-state" style="grid-column:1/-1;padding:1.5rem">No active links to preview.</div><?php endif; ?>
        </div>
        <div class="footer-note"><a href="dashboard.php" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Dashboard</a><span><i class="fas fa-info-circle"></i> These links appear on the Contact Administrators page · Updated <?= date('M j, Y g:i A') ?></span></div>
    </section>
</div>
</main>
</div>
<script>
(function(){
    const btn=document.getElementById('themeToggle');
    function sync(){const theme=document.documentElement.getAttribute('data-theme')||'light';btn.textContent=theme==='dark'?'☀️':'🌙';}
    sync();
    btn.addEventListener('click',function(){const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',next);localStorage.setItem('theme',next);sync();});
})();
</script>
</body>
</html>
