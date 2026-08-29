<div id="allResearchesModal" class="modal">
    <div class="modal-content" style="max-width: 1200px; max-height: 90vh;">
        <button class="modal-close" onclick="closeModal('allResearchesModal')">×</button>
        <h3 class="modal-title">📚 Research Library</h3>
        <div class="modal-filter-section">
            <div class="flex flex-col md:flex-row gap-3">
                <select id="modalStrandFilter" class="form-input flex-1">
                    <option value="">🎓 All Strands</option>
                    <option value="STEM">🔬 STEM</option>
                    <option value="HUMSS">📚 HUMSS</option>
                    <option value="ABM">💼 ABM</option>
                    <option value="ICT">💻 ICT</option>
                    <option value="CSS">🛠️ CSS</option>
                    <option value="GAS">🎯 GAS</option>
                </select>
                <input type="text" id="modalSearchInput" placeholder="🔍 Search..." class="form-input flex-1">
            </div>
        </div>
        <div id="modalResearchList" class="modal-research-list space-y-4">
            <?php
            $all_researches = $conn->query("SELECT r.*, u.name as uploader FROM researches r JOIN users u ON r.user_id = u.id ORDER BY r.uploaded_at DESC");
            if ($all_researches && $all_researches->num_rows > 0):
                while($r = $all_researches->fetch_assoc()):
            ?>
            <div class="modal-research-item" data-strand="<?= htmlspecialchars($r['strand']); ?>" data-title="<?= htmlspecialchars($r['title']); ?>" data-authors="<?= htmlspecialchars($r['authors']); ?>">
                <h4><?= htmlspecialchars($r['title']); ?></h4>
                <div class="flex flex-wrap gap-2 mb-2">
                    <span class="badge badge-purple">🎓 <?= htmlspecialchars($r['strand']); ?></span>
                </div>
                <div class="flex gap-2 mt-2">
                    <?php if (!empty($r['pdf_path']) && file_exists($r['pdf_path'])): ?>
                        <a href="<?= htmlspecialchars($r['pdf_path']); ?>" download class="btn-action px-4 py-2 rounded-lg">📥 Download</a>
                    <?php endif; ?>
                </div>
            </div>
            <?php endwhile; endif; ?>
        </div>
    </div>
</div>

<div id="uploadModal" class="modal">
    <div class="modal-content">
        <button class="modal-close" onclick="closeModal('uploadModal')">×</button>
        <h3 class="modal-title">📤 Upload Research</h3>
        <form id="uploadForm" action="actions/upload_research.php" method="POST" enctype="multipart/form-data" class="space-y-4">
            <input type="text" name="title" class="form-input" placeholder="Title" required>
            <input type="text" name="authors" class="form-input" placeholder="Authors" required>
             <input type="file" name="pdf" id="pdfFile" class="form-input file-input" accept=".pdf" required>
            <button type="submit" class="submit-btn">🚀 Upload Research</button>
        </form>
    </div>
</div>

<?php if ($role === 'admin'): ?>
<div id="adminModal" class="modal">
    <div class="modal-content">
        <button class="modal-close" onclick="closeModal('adminModal')">×</button>
        <h3 class="modal-title">🛡️ Admin Panel</h3>
        <div class="table-container">
            <table class="w-full">
                <thead><tr><th>Title</th><th>Actions</th></tr></thead>
                <tbody>
                    <?php 
                    $admin_res = $conn->query("SELECT id, title FROM researches ORDER BY uploaded_at DESC");
                    while($row = $admin_res->fetch_assoc()): 
                    ?>
                    <tr>
                        <td><?= htmlspecialchars($row['title']); ?></td>
                        <td>
                            <a href="actions/delete_research.php?id=<?= $row['id']; ?>" data-rv-confirm="Delete this research permanently?" data-rv-confirm-title="Delete research?" data-rv-confirm-ok="Delete research" data-rv-confirm-tone="danger" class="text-red-500">🗑️ Delete</a>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>
    </div>
</div>

<div id="createAdminModal" class="modal">
    <div class="modal-content" style="max-width: 600px;">
        <button class="modal-close" onclick="closeModal('createAdminModal')">×</button>
        <h3 class="modal-title">👑 Create New Admin</h3>
        <form method="POST" action="actions/create_admin.php" class="space-y-4">
            <input type="text" name="name" class="form-input" placeholder="Full Name" required>
            <input type="email" name="email" class="form-input" placeholder="Email" required>
            <input type="password" name="password" class="form-input" placeholder="Password" required>
            <button type="submit" class="submit-btn">👑 Create Admin</button>
        </form>
    </div>
</div>
<?php endif; ?>