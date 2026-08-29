<?php
require_once 'includes/auth-check.php';
require_once 'includes/functions.php';

$errors = [];
$success = false;
$uploadsFsDir = __DIR__ . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR;
$uploadsWebDir = 'uploads/';

function rv_edit_profile_full_name(array $user): string {
    return trim(
        (string)($user['first_name'] ?? '') . ' ' .
        (!empty($user['middle_name']) ? (string)$user['middle_name'] . ' ' : '') .
        (string)($user['last_name'] ?? '')
    );
}

function rv_edit_profile_initials(array $user): string {
    $name = rv_edit_profile_full_name($user);
    $parts = preg_split('/\s+/', trim($name)) ?: [];
    $initials = '';
    foreach (array_slice($parts, 0, 2) as $part) {
        if ($part !== '') $initials .= mb_strtoupper(mb_substr($part, 0, 1));
    }
    return $initials !== '' ? $initials : 'RV';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    rv_require_csrf();

    $first_name = trim((string)($_POST['first_name'] ?? ''));
    $middle_name = trim((string)($_POST['middle_name'] ?? ''));
    $last_name = trim((string)($_POST['last_name'] ?? ''));
    $new_password = (string)($_POST['password'] ?? '');
    $current_password = (string)($_POST['current_password'] ?? '');
    $remove_pfp = !empty($_POST['remove_pfp']);

    if ($first_name === '') {
        $errors[] = 'First name is required.';
    } elseif (mb_strlen($first_name) < 2 || mb_strlen($first_name) > 100) {
        $errors[] = 'First name must be between 2 and 100 characters.';
    }

    if ($middle_name !== '' && mb_strlen($middle_name) > 100) {
        $errors[] = 'Middle name must be 100 characters or fewer.';
    }

    if ($last_name === '') {
        $errors[] = 'Last name is required.';
    } elseif (mb_strlen($last_name) < 2 || mb_strlen($last_name) > 100) {
        $errors[] = 'Last name must be between 2 and 100 characters.';
    }

    $hashed_password = (string)$user['password_hash'];
    if ($new_password !== '') {
        if ($current_password === '' || !password_verify($current_password, (string)$user['password_hash'])) {
            $errors[] = 'Enter your correct current password before setting a new one.';
        } elseif (strlen($new_password) < 8) {
            $errors[] = 'New password must be at least 8 characters.';
        } else {
            $newHash = password_hash($new_password, PASSWORD_DEFAULT);
            if (!is_string($newHash) || $newHash === '') {
                $errors[] = 'We could not secure the new password. Please try again.';
            } else {
                $hashed_password = $newHash;
            }
        }
    }

    $upload = $_FILES['profile_pic'] ?? null;
    $hasNewUpload = is_array($upload) && (($upload['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE);
    $safeExt = null;

    if ($hasNewUpload) {
        if (($upload['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
            $errors[] = 'The profile photo upload did not complete. Please choose the image again.';
        } else {
            $fileSize = (int)($upload['size'] ?? 0);
            $safeExt = rv_safe_image_extension((string)$upload['tmp_name']);
            if ($safeExt === null) {
                $errors[] = 'Profile photo must be a valid JPG, PNG, GIF, or WebP image.';
            } elseif ($fileSize <= 0 || $fileSize > 5 * 1024 * 1024) {
                $errors[] = 'Profile photo must be smaller than 5 MB.';
            }
        }
    }

    $oldProfilePic = (string)($user['profile_pic'] ?? 'default.png');
    $targetProfilePic = $remove_pfp ? 'default.png' : $oldProfilePic;
    $newUploadFsPath = null;

    if (empty($errors) && $hasNewUpload && $safeExt !== null) {
        if (!is_dir($uploadsFsDir) && !mkdir($uploadsFsDir, 0755, true)) {
            $errors[] = 'The uploads folder is unavailable.';
        } else {
            $newFilename = 'profile_' . $user_id . '_' . bin2hex(random_bytes(8)) . '.' . $safeExt;
            $newUploadFsPath = $uploadsFsDir . $newFilename;
            if (!move_uploaded_file((string)$upload['tmp_name'], $newUploadFsPath)) {
                $newUploadFsPath = null;
                $errors[] = 'We could not save the new profile photo. Check that uploads/ is writable.';
            } else {
                $targetProfilePic = $newFilename;
            }
        }
    }

    if (empty($errors)) {
        try {
            $stmt = $conn->prepare('UPDATE users SET first_name = ?, middle_name = ?, last_name = ?, password_hash = ?, profile_pic = ? WHERE id = ?');
            if (!$stmt) throw new RuntimeException('Profile update preparation failed: ' . $conn->error);
            if (!$stmt->bind_param('sssssi', $first_name, $middle_name, $last_name, $hashed_password, $targetProfilePic, $user_id)) {
                throw new RuntimeException('Profile update binding failed: ' . $stmt->error);
            }
            if (!$stmt->execute()) throw new RuntimeException('Profile update failed: ' . $stmt->error, (int)$stmt->errno);
            $stmt->close();

            if ($oldProfilePic !== '' && $oldProfilePic !== 'default.png' && $oldProfilePic !== $targetProfilePic) {
                $oldPath = $uploadsFsDir . basename($oldProfilePic);
                if (is_file($oldPath)) @unlink($oldPath);
            }

            $user['first_name'] = $first_name;
            $user['middle_name'] = $middle_name;
            $user['last_name'] = $last_name;
            $user['profile_pic'] = $targetProfilePic;
            $user['password_hash'] = $hashed_password;
            $_SESSION['name'] = rv_edit_profile_full_name($user);
            $_SESSION['profile_pic'] = $targetProfilePic;
            $success = true;
        } catch (Throwable $e) {
            if ($newUploadFsPath !== null && is_file($newUploadFsPath)) @unlink($newUploadFsPath);
            error_log('Edit profile failed for user #' . $user_id . ': ' . $e->getMessage());
            $errors[] = 'We could not save your profile right now. Please try again.';
        }
    } elseif ($newUploadFsPath !== null && is_file($newUploadFsPath)) {
        @unlink($newUploadFsPath);
    }
}

$fullName = rv_edit_profile_full_name($user);
if ($fullName === '') $fullName = (string)($user['email'] ?? 'ResearchVault user');
$initials = rv_edit_profile_initials($user);
$profileFilename = (string)($user['profile_pic'] ?? '');
$profileFsPath = $profileFilename !== '' ? $uploadsFsDir . basename($profileFilename) : '';
$hasProfileImage = $profileFilename !== '' && $profileFilename !== 'default.png' && is_file($profileFsPath);
$profileWebPath = $hasProfileImage ? $uploadsWebDir . rawurlencode(basename($profileFilename)) : '';
?>
<!doctype html>
<html lang="en">
<head>
<script>try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>ResearchVault — Edit Profile</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="assets/css/edit-profile-modern.css?v=1">
<link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
<script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
<?php include 'includes/sidebar.php'; ?>

<main class="right-panel ep-main" id="main-content">
    <div class="ep-shell">
        <header class="ep-topbar">
            <div>
                <p class="ep-kicker">Account settings</p>
                <h1>Edit profile</h1>
                <p>Keep your identity current without touching protected account information.</p>
            </div>
            <a class="ep-back" href="dashboard.php"><i class="fa-solid fa-arrow-left"></i> Dashboard</a>
        </header>

        <?php if ($success): ?>
            <div class="ep-alert ep-alert-success" id="profileSuccess" role="status" data-rv-toast="Profile updated. Your changes are live across ResearchVault." data-rv-toast-type="success">
                <span><i class="fa-solid fa-circle-check"></i></span>
                <div><strong>Profile updated.</strong><p>Your changes are live across ResearchVault.</p></div>
            </div>
        <?php endif; ?>

        <?php if (!empty($errors)): ?>
            <div class="ep-alert ep-alert-error" id="profileErrors" role="alert">
                <span><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div><strong>Check these details.</strong><ul><?php foreach ($errors as $error): ?><li><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></li><?php endforeach; ?></ul></div>
            </div>
        <?php endif; ?>

        <section class="ep-profile-hero">
            <div class="ep-avatar" id="profileAvatar" data-initials="<?= htmlspecialchars($initials, ENT_QUOTES, 'UTF-8') ?>">
                <?php if ($hasProfileImage): ?>
                    <img id="profileImage" src="<?= htmlspecialchars($profileWebPath, ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($fullName, ENT_QUOTES, 'UTF-8') ?>">
                <?php else: ?>
                    <span class="ep-avatar-fallback" id="profileFallback"><?= htmlspecialchars($initials, ENT_QUOTES, 'UTF-8') ?></span>
                    <img id="profileImage" src="" alt="" hidden>
                <?php endif; ?>
                <span class="ep-avatar-edit"><i class="fa-solid fa-camera"></i></span>
            </div>
            <div class="ep-profile-copy">
                <p class="ep-kicker">Your ResearchVault identity</p>
                <h2><?= htmlspecialchars($fullName, ENT_QUOTES, 'UTF-8') ?></h2>
                <p><?= htmlspecialchars((string)$user['email'], ENT_QUOTES, 'UTF-8') ?></p>
                <div class="ep-profile-chips">
                    <span><i class="fa-solid fa-shield-halved"></i> <?= htmlspecialchars(ucfirst((string)$role), ENT_QUOTES, 'UTF-8') ?></span>
                    <?php if (!empty($user['strand'])): ?><span><i class="fa-solid fa-graduation-cap"></i> <?= htmlspecialchars((string)$user['strand'], ENT_QUOTES, 'UTF-8') ?></span><?php endif; ?>
                    <?php if (!empty($user['verified'])): ?><span class="is-verified"><i class="fa-solid fa-check"></i> Verified</span><?php endif; ?>
                </div>
            </div>
            <div class="ep-hero-note"><i class="fa-solid fa-lock"></i><span>Email, LRN, role, and strand are protected account fields.</span></div>
        </section>

        <form method="POST" enctype="multipart/form-data" id="editProfileForm" class="ep-form" novalidate>
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES, 'UTF-8') ?>">

            <section class="ep-card">
                <div class="ep-card-heading">
                    <span class="ep-card-icon"><i class="fa-regular fa-id-card"></i></span>
                    <div><h2>Personal details</h2><p>The name shown on your profile and activity.</p></div>
                </div>
                <div class="ep-grid ep-grid-3">
                    <label class="ep-field"><span>First name <em>*</em></span><input type="text" name="first_name" value="<?= htmlspecialchars((string)($user['first_name'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" minlength="2" maxlength="100" autocomplete="given-name" required></label>
                    <label class="ep-field"><span>Middle name</span><input type="text" name="middle_name" value="<?= htmlspecialchars((string)($user['middle_name'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" maxlength="100" autocomplete="additional-name"></label>
                    <label class="ep-field"><span>Last name <em>*</em></span><input type="text" name="last_name" value="<?= htmlspecialchars((string)($user['last_name'] ?? ''), ENT_QUOTES, 'UTF-8') ?>" minlength="2" maxlength="100" autocomplete="family-name" required></label>
                </div>
            </section>

            <section class="ep-card">
                <div class="ep-card-heading">
                    <span class="ep-card-icon is-teal"><i class="fa-solid fa-fingerprint"></i></span>
                    <div><h2>Account identity</h2><p>These details are managed by the system or an administrator.</p></div>
                </div>
                <div class="ep-readonly-grid">
                    <div class="ep-readonly"><span>Email address</span><strong><?= htmlspecialchars((string)$user['email'], ENT_QUOTES, 'UTF-8') ?></strong><small><i class="fa-solid fa-lock"></i> Protected</small></div>
                    <div class="ep-readonly"><span>Role</span><strong><?= htmlspecialchars(ucfirst((string)$role), ENT_QUOTES, 'UTF-8') ?></strong><small><i class="fa-solid fa-lock"></i> Protected</small></div>
                    <?php if (!empty($user['lrn'])): ?><div class="ep-readonly"><span>LRN</span><strong><?= htmlspecialchars((string)$user['lrn'], ENT_QUOTES, 'UTF-8') ?></strong><small><i class="fa-solid fa-lock"></i> Protected</small></div><?php endif; ?>
                    <?php if (!empty($user['strand'])): ?><div class="ep-readonly"><span>Strand</span><strong><?= htmlspecialchars((string)$user['strand'], ENT_QUOTES, 'UTF-8') ?></strong><small><i class="fa-solid fa-lock"></i> Protected</small></div><?php endif; ?>
                </div>
            </section>

            <section class="ep-card">
                <div class="ep-card-heading">
                    <span class="ep-card-icon is-gold"><i class="fa-solid fa-key"></i></span>
                    <div><h2>Password &amp; security</h2><p>Leave both fields blank if you are not changing your password.</p></div>
                </div>
                <div class="ep-grid ep-grid-2">
                    <label class="ep-field"><span>Current password</span><div class="ep-password-wrap"><input type="password" id="currentPassword" name="current_password" autocomplete="current-password" placeholder="Required for password changes"><button type="button" class="ep-password-toggle" data-target="currentPassword" aria-label="Show current password"><i class="fa-regular fa-eye"></i></button></div></label>
                    <label class="ep-field"><span>New password</span><div class="ep-password-wrap"><input type="password" id="newPassword" name="password" minlength="8" autocomplete="new-password" placeholder="At least 8 characters"><button type="button" class="ep-password-toggle" data-target="newPassword" aria-label="Show new password"><i class="fa-regular fa-eye"></i></button></div><div class="ep-strength" id="passwordStrength" aria-live="polite"><span><i></i></span><small>Strength appears as you type</small></div></label>
                </div>
            </section>

            <section class="ep-card">
                <div class="ep-card-heading">
                    <span class="ep-card-icon is-blue"><i class="fa-regular fa-image"></i></span>
                    <div><h2>Profile photo</h2><p>JPG, PNG, GIF, or WebP. Maximum file size: 5 MB.</p></div>
                </div>
                <div class="ep-photo-layout">
                    <div class="ep-photo-preview" id="photoPreview" data-initials="<?= htmlspecialchars($initials, ENT_QUOTES, 'UTF-8') ?>">
                        <?php if ($hasProfileImage): ?><img id="photoPreviewImage" src="<?= htmlspecialchars($profileWebPath, ENT_QUOTES, 'UTF-8') ?>" alt="Current profile photo"><?php else: ?><span id="photoPreviewFallback"><?= htmlspecialchars($initials, ENT_QUOTES, 'UTF-8') ?></span><img id="photoPreviewImage" src="" alt="" hidden><?php endif; ?>
                    </div>
                    <div class="ep-photo-controls">
                        <label class="ep-upload-zone" id="uploadZone" for="profilePicInput">
                            <input type="file" name="profile_pic" id="profilePicInput" accept="image/jpeg,image/png,image/gif,image/webp" hidden>
                            <span class="ep-upload-icon"><i class="fa-solid fa-cloud-arrow-up"></i></span>
                            <strong>Choose a new photo</strong>
                            <small id="fileName">Click to browse or drop an image here</small>
                        </label>
                        <?php if ($hasProfileImage): ?>
                            <label class="ep-remove-photo"><input type="checkbox" name="remove_pfp" id="removePhoto" value="1"><span><i class="fa-regular fa-trash-can"></i> Remove current photo</span></label>
                        <?php endif; ?>
                    </div>
                </div>
            </section>

            <div class="ep-action-bar">
                <div class="ep-unsaved" id="unsavedState"><span></span> No unsaved changes</div>
                <div class="ep-actions">
                    <a href="dashboard.php" class="ep-btn ep-btn-secondary">Cancel</a>
                    <button type="submit" class="ep-btn ep-btn-primary" id="saveProfile"><i class="fa-solid fa-floppy-disk"></i><span>Save changes</span></button>
                </div>
            </div>
        </form>
    </div>
</main>

<button class="ep-theme-toggle" id="editThemeToggle" type="button" aria-label="Toggle color theme"><i class="fa-solid fa-moon"></i></button>
<script>window.RVEditProfile={success:<?= $success ? 'true' : 'false' ?>,hasErrors:<?= !empty($errors) ? 'true' : 'false' ?>,initials:<?= json_encode($initials) ?>};</script>
<script src="assets/js/edit-profile-modern.js?v=1" defer></script>
</body>
</html>
