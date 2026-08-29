<?php
require_once 'includes/auth-check.php';
require_once 'includes/submissions.php';
require_once 'includes/research_dedup.php';
require_once 'includes/ux.php';

if ($role !== 'student') {
    header('Location: upload_research.php');
    exit;
}
if (!rv_ensure_submission_schema($conn)) {
    http_response_code(500);
    exit('Student submission tables are not available. Run student_submissions.sql in phpMyAdmin.');
}

$pageTitle = 'Submit Research';
$errors = [];
$successMessage = '';
$studentId = (int)$user_id;
$editId = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$submission = null;

if ($editId > 0) {
    $stmt = $conn->prepare('SELECT id, title, authors, strand, year, abstract, pdf_path, file_hash, status, review_notes, published_research_id FROM research_submissions WHERE id = ? AND student_id = ? LIMIT 1');
    $stmt->bind_param('ii', $editId, $studentId);
    $stmt->execute();
    $submission = $stmt->get_result()->fetch_assoc();
    $stmt->close();
    if (!$submission) {
        http_response_code(404);
        exit('Submission not found.');
    }
    if (!rv_submission_can_edit((string)$submission['status'])) {
        header('Location: my_submissions.php?locked=1');
        exit;
    }
}

$defaultAuthor = trim(($user['first_name'] ?? '') . ' ' . ($user['middle_name'] ?? '') . ' ' . ($user['last_name'] ?? ''));
$values = [
    'title' => (string)($submission['title'] ?? ''),
    'authors' => (string)($submission['authors'] ?? ($defaultAuthor !== '' ? $defaultAuthor : ($user['email'] ?? ''))),
    'strand' => (string)($submission['strand'] ?? ''),
    'year' => (string)($submission['year'] ?? date('Y')),
    'abstract' => (string)($submission['abstract'] ?? ''),
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!rv_verify_csrf($_POST['csrf_token'] ?? null)) {
        $errors[] = 'Your session token expired. Refresh the page and try again.';
    }

    $action = ($_POST['action'] ?? '') === 'submit' ? 'submit' : 'save_draft';
    $values['title'] = trim((string)($_POST['title'] ?? ''));
    $values['authors'] = trim((string)($_POST['authors'] ?? ''));
    $values['strand'] = trim((string)($_POST['strand'] ?? ''));
    $values['year'] = trim((string)($_POST['year'] ?? date('Y')));
    $values['abstract'] = trim((string)($_POST['abstract'] ?? ''));
    $year = (int)$values['year'];

    if ($values['title'] === '' || strlen($values['title']) < 3) $errors[] = 'Please enter a research title of at least 3 characters.';

    if ($action === 'submit') {
        if ($values['authors'] === '') $errors[] = 'Authors are required before submitting.';
        if ($values['strand'] === '') $errors[] = 'Strand is required before submitting.';
        if ($year < 2000 || $year > (int)date('Y')) $errors[] = 'Please enter a valid research year.';
        if (strlen($values['abstract']) < 20) $errors[] = 'The abstract must contain at least 20 characters before submitting.';
    } elseif ($values['year'] !== '' && ($year < 2000 || $year > (int)date('Y'))) {
        $errors[] = 'Please enter a valid research year.';
    }

    $newPdfPath = null;
    $newHash = null;
    $uploadedNewPdf = isset($_FILES['pdf']) && (int)($_FILES['pdf']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;

    if ($uploadedNewPdf && empty($errors)) {
        $check = rv_validate_submission_pdf($_FILES['pdf']);
        if (!$check['ok']) {
            foreach ($check['errors'] as $message) $errors[] = $message;
        } else {
            $newHash = $check['hash'];
            if (!rv_ensure_research_hash_schema($conn)) {
                $errors[] = 'Duplicate protection is unavailable. Run anti_duplicate_researches.sql first.';
            } else {
                rv_backfill_missing_research_hashes($conn);
                $publishedDuplicate = rv_find_duplicate_research($conn, (string)$newHash);
                if ($publishedDuplicate) {
                    $errors[] = rv_duplicate_research_message($publishedDuplicate);
                }
                $submissionDuplicate = rv_find_duplicate_submission($conn, (string)$newHash, $submission ? (int)$submission['id'] : 0);
                if ($submissionDuplicate) {
                    $errors[] = 'This exact PDF already exists in another student submission: "' . (string)$submissionDuplicate['title'] . '" (' . rv_submission_status_label((string)$submissionDuplicate['status']) . ').';
                }
            }
        }
    }

    $currentPdfPath = (string)($submission['pdf_path'] ?? '');
    $currentHash = (string)($submission['file_hash'] ?? '');
    if ($action === 'submit' && !$uploadedNewPdf && $currentPdfPath === '') {
        $errors[] = 'A PDF is required before the research can be submitted for review.';
    }

    if ($action === 'submit' && empty($errors)) {
        $hourly = rv_rate_limit_consume($conn, 'student_research_submit_hour_v1', 'user:' . $studentId, 10, 3600);
        if (!$hourly['allowed']) {
            $errors[] = 'Too many submissions were sent recently. Please wait before submitting again.';
        }
    }

    if (empty($errors) && $uploadedNewPdf) {
        $newPdfPath = rv_store_submission_pdf($_FILES['pdf'], $studentId, $submission ? (int)$submission['id'] : 0);
        if ($newPdfPath === null) $errors[] = 'Could not store the uploaded PDF. Check the submissions upload directory permissions.';
    }

    if (empty($errors)) {
        $pdfPath = $newPdfPath !== null ? $newPdfPath : ($currentPdfPath !== '' ? $currentPdfPath : null);
        $fileHash = $newHash !== null ? $newHash : ($currentHash !== '' ? $currentHash : null);
        $previousStatus = (string)($submission['status'] ?? '');
        $newStatus = $action === 'submit' ? 'pending' : ($previousStatus === 'revision_required' ? 'revision_required' : 'draft');
        $submittedAtNow = $action === 'submit';

        try {
            $conn->begin_transaction();
            if ($submission) {
                $id = (int)$submission['id'];
                if ($submittedAtNow) {
                    $stmt = $conn->prepare("UPDATE research_submissions SET title=?, authors=?, strand=?, year=?, abstract=?, pdf_path=?, file_hash=?, status='pending', submitted_at=NOW(), reviewer_id=NULL, reviewed_at=NULL WHERE id=? AND student_id=?");
                    $stmt->bind_param('sssisssii', $values['title'], $values['authors'], $values['strand'], $year, $values['abstract'], $pdfPath, $fileHash, $id, $studentId);
                } else {
                    $stmt = $conn->prepare('UPDATE research_submissions SET title=?, authors=?, strand=?, year=?, abstract=?, pdf_path=?, file_hash=? WHERE id=? AND student_id=?');
                    $stmt->bind_param('sssisssii', $values['title'], $values['authors'], $values['strand'], $year, $values['abstract'], $pdfPath, $fileHash, $id, $studentId);
                }
                $stmt->execute();
                $stmt->close();
                $submissionId = $id;
            } else {
                $status = $newStatus;
                if ($submittedAtNow) {
                    $stmt = $conn->prepare('INSERT INTO research_submissions (student_id,title,authors,strand,year,abstract,pdf_path,file_hash,status,submitted_at) VALUES (?,?,?,?,?,?,?,?,?,NOW())');
                } else {
                    $stmt = $conn->prepare('INSERT INTO research_submissions (student_id,title,authors,strand,year,abstract,pdf_path,file_hash,status) VALUES (?,?,?,?,?,?,?,?,?)');
                }
                $stmt->bind_param('isssissss', $studentId, $values['title'], $values['authors'], $values['strand'], $year, $values['abstract'], $pdfPath, $fileHash, $status);
                $stmt->execute();
                $submissionId = (int)$stmt->insert_id;
                $stmt->close();
            }

            if ($newPdfPath !== null && $newHash !== null) {
                $version = rv_submission_add_version($conn, $submissionId, $studentId, $newPdfPath, $newHash);
                rv_submission_add_event($conn, $submissionId, $studentId, 'file_uploaded', 'Uploaded PDF version ' . $version . '.');
            }

            if ($action === 'submit') {
                $event = $previousStatus === 'revision_required' ? 'resubmitted' : 'submitted';
                rv_submission_add_event($conn, $submissionId, $studentId, $event, $previousStatus === 'revision_required' ? 'Student submitted a revised research version for review.' : 'Student submitted the research for administrator review.');
            } else {
                if (!$submission) rv_submission_add_event($conn, $submissionId, $studentId, 'draft_created', 'Draft created.');
            }
            $conn->commit();
            if (rv_is_ajax_request()) {
                rv_json_response([
                    'success' => true,
                    'action' => $action,
                    'submission_id' => $submissionId,
                    'status' => $newStatus,
                    'message' => $action === 'submit'
                        ? 'Research submitted for administrator review.'
                        : 'Draft saved. You can keep editing without leaving this page.',
                    'url' => $action === 'submit'
                        ? 'student_submit_research.php?id=' . $submissionId
                        : 'student_submit_research.php?id=' . $submissionId,
                    'my_submissions_url' => 'my_submissions.php'
                ]);
            }
            if ($action === 'submit') {
                header('Location: my_submissions.php?submitted=1');
            } else {
                header('Location: student_submit_research.php?id=' . $submissionId . '&saved=1');
            }
            exit;
        } catch (Throwable $e) {
            try { $conn->rollback(); } catch (Throwable $_) {}
            error_log('ResearchVault student submission save error: ' . $e->getMessage());
            if ($newPdfPath !== null) {
                $absolute = __DIR__ . '/' . $newPdfPath;
                if (is_file($absolute)) @unlink($absolute);
            }
            $errors[] = 'The submission could not be saved. Please try again.';
        }
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && rv_is_ajax_request() && !empty($errors)) {
    rv_json_response(['success'=>false,'errors'=>array_values($errors),'message'=>(string)$errors[0]], 422);
}

if (isset($_GET['saved'])) $successMessage = 'Draft saved. You can continue editing it anytime before submission.';
$currentStatus = (string)($submission['status'] ?? 'draft');
$hasAttachedPdf = !empty($submission['pdf_path']);
$readiness = [
    'title' => strlen(trim($values['title'])) >= 3,
    'authors' => trim($values['authors']) !== '',
    'strand' => trim($values['strand']) !== '',
    'year' => ((int)$values['year'] >= 2000 && (int)$values['year'] <= (int)date('Y')),
    'abstract' => strlen(trim($values['abstract'])) >= 20,
    'pdf' => $hasAttachedPdf,
];
?>
<!doctype html>
<html lang="en" data-theme="light">
<head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark">
<title>ResearchVault — <?= htmlspecialchars($pageTitle) ?></title>
<link rel="stylesheet" href="assets/submission-workflow.css"><link rel="stylesheet" href="assets/css/rv-ux.css?v=2">
<script src="assets/submission-workflow.js" defer></script><script src="assets/js/rv-ux.js?v=2" defer></script>
</head>
<body>
<div class="app-container">
<?php include 'includes/sidebar.php'; ?>
<main class="right-panel"><div class="rv-page" id="rvStudentSubmissionPage">
    <header class="rv-header">
        <div><div class="rv-eyebrow">Student Submission</div><h1 class="rv-title"><?= $submission ? 'Edit Research Submission' : 'Submit Your Research' ?></h1><p class="rv-subtitle">Prepare the research yourself, then send it to an administrator for review. Nothing is published until it is approved.</p></div>
        <a class="rv-btn secondary" href="my_submissions.php">📂 My Submissions</a>
    </header>

    <?php if ($successMessage): ?><div class="rv-alert success"><?= htmlspecialchars($successMessage) ?></div><?php endif; ?>
    <?php foreach ($errors as $error): ?><div class="rv-alert error"><?= htmlspecialchars($error) ?></div><?php endforeach; ?>
    <?php if ($currentStatus === 'revision_required' && !empty($submission['review_notes'])): ?>
        <div class="rv-alert info"><strong>🔄 Revision requested by reviewer</strong><div style="margin-top:.35rem"><?= nl2br(htmlspecialchars((string)$submission['review_notes'])) ?></div></div>
    <?php endif; ?>

    <section class="rv-card rv-readiness" id="submissionReadiness" data-has-pdf="<?= $hasAttachedPdf ? '1' : '0' ?>">
        <div class="rv-kicker"><div><h2 class="rv-section-title" style="margin:0">✅ Submission Readiness</h2><p class="rv-mini" style="margin:.35rem 0 0">Complete the required items before sending the paper to your teacher for review.</p></div><div class="rv-readiness-score"><strong id="readinessScore">0/6</strong><span>ready</span></div></div>
        <div class="rv-check-grid">
            <?php foreach ([
                'title'=>['Research title','At least 3 characters'],
                'authors'=>['Authors','List all authors'],
                'strand'=>['Strand','Choose the academic strand'],
                'year'=>['Research year','Valid year from 2000 to current year'],
                'abstract'=>['Abstract','At least 20 characters'],
                'pdf'=>['Research PDF','Valid PDF, maximum 10 MB'],
            ] as $key=>$item): ?>
            <div class="rv-check-item <?= !empty($readiness[$key]) ? 'done' : '' ?>" data-check="<?= $key ?>"><span class="rv-check-icon"><?= !empty($readiness[$key]) ? '✓' : '○' ?></span><div><strong><?= htmlspecialchars($item[0]) ?></strong><small><?= htmlspecialchars($item[1]) ?></small></div></div>
            <?php endforeach; ?>
        </div>
        <div class="rv-readiness-note">🧬 Exact duplicate detection and PDF safety validation run again on the server when you submit.</div>
    </section>

    <form method="post" enctype="multipart/form-data" class="rv-card" id="researchSubmissionForm" style="margin-top:1rem">
        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(), ENT_QUOTES) ?>">
        <div class="rv-kicker"><h2 class="rv-section-title" style="margin:0">Research Information</h2><span class="rv-status <?= htmlspecialchars($currentStatus) ?>"><?= htmlspecialchars(rv_submission_status_label($currentStatus)) ?></span></div>
        <div class="rv-form-grid">
            <div class="rv-field full"><label class="rv-label">Research Title *</label><input class="rv-input" type="text" id="submissionTitle" name="title" maxlength="255" required value="<?= htmlspecialchars($values['title']) ?>" placeholder="Enter the complete research title"></div>
            <div class="rv-field full"><label class="rv-label">Authors *</label><input class="rv-input" type="text" id="submissionAuthors" name="authors" value="<?= htmlspecialchars($values['authors']) ?>" placeholder="Juan Dela Cruz, Maria Santos"><span class="rv-help">List all authors exactly as they should appear in the repository and citation.</span></div>
            <div class="rv-field"><label class="rv-label">Strand *</label><select class="rv-select" id="submissionStrand" name="strand"><option value="">Select strand</option><?php foreach (['STEM','HUMSS','ABM','ICT','CSS','GAS','INDUSTRIAL ARTS','HE'] as $strand): ?><option value="<?= htmlspecialchars($strand) ?>" <?= $values['strand']===$strand?'selected':'' ?>><?= htmlspecialchars($strand) ?></option><?php endforeach; ?></select></div>
            <div class="rv-field"><label class="rv-label">Year *</label><input class="rv-input" type="number" id="submissionYear" name="year" min="2000" max="<?= date('Y') ?>" value="<?= htmlspecialchars($values['year']) ?>"></div>
            <div class="rv-field full"><label class="rv-label" for="submissionAbstract">Abstract *</label><textarea class="rv-textarea" id="submissionAbstract" name="abstract" rows="7" aria-describedby="abstractHelp abstractCount" placeholder="Paste the research abstract here..."><?= htmlspecialchars($values['abstract']) ?></textarea><div class="rv-help-row"><span class="rv-help" id="abstractHelp">At least 20 characters. Used by search and AI indexing after approval.</span><span class="rv-help rv-character-count" id="abstractCount" aria-live="polite">0 characters</span></div></div>
            <div class="rv-field full"><label class="rv-label" for="submissionPdf">Research PDF <?= empty($submission['pdf_path']) ? '*' : '' ?></label><input class="rv-input" type="file" id="submissionPdf" name="pdf" accept="application/pdf,.pdf" aria-describedby="pdfHelp pdfName"><span class="rv-help" id="pdfHelp">PDF only, maximum 10 MB. Exact duplicates are checked before review. <?= !empty($submission['pdf_path']) ? 'A PDF is already attached; choose a new one only when uploading a revised version.' : '' ?></span><span class="rv-help rv-file-name" id="pdfName" aria-live="polite"></span></div>
        </div>
        <div class="rv-divider"></div>
        <div class="rv-actions rv-mobile-stack">
            <button class="rv-btn secondary" type="submit" name="action" value="save_draft">💾 Save Draft</button>
            <button class="rv-btn primary" id="submitForReviewBtn" type="submit" name="action" value="submit">📤 Submit for Review</button>
        </div>
    </form>
</div></main></div>
<button id="rv-theme-toggle" class="rv-theme-toggle" type="button" aria-label="Toggle theme">🌙</button>
<script id="rv-student-submit-async-v1">
(function(){
 const form=document.getElementById('researchSubmissionForm');if(!form||!window.fetch)return;
 const page=document.getElementById('rvStudentSubmissionPage');
 function showErrors(errors){page?.querySelectorAll('.rv-ajax-error').forEach(x=>x.remove());if(!errors?.length)return;const box=document.createElement('div');box.className='rv-alert error rv-ajax-error';box.innerHTML=errors.map(e=>'<div></div>').map((_,i)=>'').join('');box.textContent=errors.join(' • ');form.before(box);}
 function lockPending(){
   form.querySelectorAll('input,select,textarea,button').forEach(el=>el.disabled=true);
   const pill=form.querySelector('.rv-status');if(pill){pill.className='rv-status pending';pill.textContent='Pending Review';}
   let done=document.getElementById('rvSubmittedInPlace');if(!done){done=document.createElement('div');done.id='rvSubmittedInPlace';done.className='rv-alert success';done.innerHTML='<strong>📤 Submitted for review.</strong><div style="margin-top:.35rem">Your teacher/admin can now review the paper. You cannot edit it again unless a revision is requested.</div><a class="rv-btn secondary" style="margin-top:.75rem" href="my_submissions.php">Open My Submissions</a>';form.before(done);}
 }
 form.addEventListener('submit',async function(e){
   e.preventDefault();const submitter=e.submitter;if(!submitter||form.dataset.rvSubmitting==='1')return;
   const action=submitter.value||'save_draft';if(action==='submit'&&!await RVUX.confirm({title:'Submit for review?',message:'Your paper will be locked while it is under review. You can edit it again only if a revision is requested.',confirmText:'Submit research'}))return;
   form.dataset.rvSubmitting='1';showErrors([]);RVUX.setBusy(form,true,submitter);
   try{
     const fd=RVUX.formData(form,submitter);fd.set('rv_ajax','1');
     RVUX.progress(true);const res=await fetch(window.location.href,{method:'POST',body:fd,credentials:'same-origin',headers:{'X-ResearchVault-Ajax':'1'}});RVUX.progress(false);
     let data={};try{data=await res.json()}catch(_){throw new Error('The submission server returned an unexpected response.');}
     if(!res.ok||!data.success){const errors=data.errors||[data.message||'Could not save the submission.'];showErrors(errors);RVUX.toast(errors[0],'error',5000);return;}
     if(data.url){history.replaceState({},'',data.url);form.action=data.url;}
     if(form.querySelector('#submissionPdf')?.files?.length){const readiness=document.getElementById('submissionReadiness');if(readiness){readiness.dataset.hasPdf='1';readiness.dispatchEvent(new CustomEvent('rv:submission-saved'));}form.querySelector('#submissionPdf').value='';}
     RVUX.toast(data.message||'Submission saved.','success');
     if(action==='submit')lockPending();
   }catch(err){console.error(err);RVUX.progress(false);RVUX.toast(err?.message||'Could not save the submission.','error',5000);}
   finally{form.dataset.rvSubmitting='0';if(action!=='submit')RVUX.setBusy(form,false,submitter);}
 });
})();
</script></body></html>
