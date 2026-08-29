<?php
require_once 'includes/auth-check.php';
require_once 'includes/submissions.php';
require_once 'includes/research_dedup.php';
require_once 'includes/functions.php';
require_once 'includes/ai.php';

if($role!=='admin'){header('Location: dashboard.php');exit;}
if(!rv_ensure_submission_schema($conn)){http_response_code(500);exit('Run student_submissions.sql first.');}
$id=(int)($_GET['id']??0);if($id<=0){header('Location: admin_submission_reviews.php');exit;}
$errors=[];$flash=$_SESSION['submission_review_flash']??'';unset($_SESSION['submission_review_flash']);

function rv_load_submission_review(mysqli $conn,int $id): ?array {
    $stmt=$conn->prepare("SELECT s.*, CONCAT(COALESCE(u.first_name,''),' ',COALESCE(u.middle_name,''),' ',COALESCE(u.last_name,'')) student_name,u.email student_email FROM research_submissions s LEFT JOIN users u ON u.id=s.student_id WHERE s.id=? LIMIT 1");
    $stmt->bind_param('i',$id);$stmt->execute();$row=$stmt->get_result()->fetch_assoc();$stmt->close();return $row?:null;
}
$submission=rv_load_submission_review($conn,$id);if(!$submission){http_response_code(404);exit('Submission not found.');}

if($_SERVER['REQUEST_METHOD']==='POST'){
    rv_require_csrf();
    $action=(string)($_POST['review_action']??'');
    $note=trim((string)($_POST['review_notes']??''));
    $submission=rv_load_submission_review($conn,$id);
    if(!$submission){$errors[]='Submission no longer exists.';}
    elseif((string)$submission['status']!=='pending'){$errors[]='Only pending submissions can receive a new review decision.';}
    elseif(in_array($action,['revision','reject'],true) && strlen($note)<5){$errors[]='Please provide a short reviewer note explaining the requested change or rejection.';}
    elseif(!in_array($action,['approve','revision','reject'],true)){$errors[]='Invalid review action.';}

    if(empty($errors) && $action==='approve'){
        $source=rv_submission_pdf_absolute_path((string)$submission['pdf_path']);
        if(!$source){$errors[]='The submitted PDF could not be found.';}
        else{
            $actualHash=hash_file('sha256',$source);
            if(!is_string($actualHash) || !hash_equals((string)$submission['file_hash'],$actualHash)){$errors[]='The submitted PDF fingerprint no longer matches the reviewed file. Approval was stopped.';}
            elseif(!rv_ensure_research_hash_schema($conn)){$errors[]='Duplicate protection is unavailable.';}
            else{
                rv_backfill_missing_research_hashes($conn);
                $dup=rv_find_duplicate_research($conn,$actualHash);
                if($dup)$errors[]=rv_duplicate_research_message($dup);
            }
        }

        if(empty($errors)){
            $researchDir=__DIR__.'/uploads/researches';
            if(!is_dir($researchDir) && !mkdir($researchDir,0755,true) && !is_dir($researchDir)){$errors[]='Could not prepare the official research upload directory.';}
            else{
                $filename='research_'.(int)$submission['student_id'].'_'.time().'_'.bin2hex(random_bytes(8)).'.pdf';
                $publishedAbsolute=$researchDir.'/'.$filename;
                $publishedPath='uploads/researches/'.$filename;
                if(!copy($source,$publishedAbsolute)){$errors[]='Could not create the approved repository copy.';}
            }
        }

        if(empty($errors)){
            $doi=generateDOI($conn);
            $year=(int)$submission['year'];$studentId=(int)$submission['student_id'];$hash=(string)$submission['file_hash'];
            $title=(string)$submission['title'];$authors=(string)$submission['authors'];$strand=(string)$submission['strand'];$abstract=(string)$submission['abstract'];
            try{
                $conn->begin_transaction();
                $insert=$conn->prepare('INSERT INTO researches (user_id,title,authors,strand,year,abstract,pdf_path,file_hash,doi) VALUES (?,?,?,?,?,?,?,?,?)');
                $insert->bind_param('isssissss',$studentId,$title,$authors,$strand,$year,$abstract,$publishedPath,$hash,$doi);
                $insert->execute();$researchId=(int)$insert->insert_id;$insert->close();
                $update=$conn->prepare("UPDATE research_submissions SET status='approved',review_notes=?,reviewer_id=?,reviewed_at=NOW(),published_research_id=? WHERE id=? AND status='pending'");
                $update->bind_param('siii',$note,$user_id,$researchId,$id);$update->execute();
                if($update->affected_rows!==1)throw new RuntimeException('Submission status changed before approval completed.');$update->close();
                rv_submission_add_event($conn,$id,(int)$user_id,'approved',$note!==''?$note:'Approved for publication in Research Vault.');
                $conn->commit();

                $aiResult=rv_ai_index_research($conn,$researchId);
                $_SESSION['submission_review_flash']='✅ Approved and published as '.$doi.'.'.($aiResult['success']?' AI search index created automatically.':' Published successfully, but AI indexing needs attention in AI Research Index.');
                header('Location: submission_review.php?id='.$id);exit;
            }catch(Throwable $e){
                try{$conn->rollback();}catch(Throwable $_){}
                if(isset($publishedAbsolute)&&is_file($publishedAbsolute))@unlink($publishedAbsolute);
                error_log('ResearchVault submission approval error: '.$e->getMessage());
                if($e instanceof mysqli_sql_exception && (int)$e->getCode()===1062)$errors[]='Approval stopped because this exact PDF was published by another request first.';else $errors[]='The submission could not be published. No approval changes were saved.';
            }
        }
    }

    if(empty($errors) && $action==='revision'){
        $stmt=$conn->prepare("UPDATE research_submissions SET status='revision_required',review_notes=?,reviewer_id=?,reviewed_at=NOW() WHERE id=? AND status='pending'");$stmt->bind_param('sii',$note,$user_id,$id);$stmt->execute();$ok=$stmt->affected_rows===1;$stmt->close();
        if($ok){rv_submission_add_event($conn,$id,(int)$user_id,'revision_requested',$note);$_SESSION['submission_review_flash']='🔄 Revision requested. The student can now edit and resubmit the research.';header('Location: submission_review.php?id='.$id);exit;}else{$errors[]='The submission status changed before the review was saved.';}
    }
    if(empty($errors) && $action==='reject'){
        $stmt=$conn->prepare("UPDATE research_submissions SET status='rejected',review_notes=?,reviewer_id=?,reviewed_at=NOW() WHERE id=? AND status='pending'");$stmt->bind_param('sii',$note,$user_id,$id);$stmt->execute();$ok=$stmt->affected_rows===1;$stmt->close();
        if($ok){rv_submission_add_event($conn,$id,(int)$user_id,'rejected',$note);$_SESSION['submission_review_flash']='❌ Submission rejected. The reason is recorded for the student.';header('Location: submission_review.php?id='.$id);exit;}else{$errors[]='The submission status changed before the review was saved.';}
    }
    $submission=rv_load_submission_review($conn,$id);
}

$versions=[];$v=$conn->prepare('SELECT v.*, CONCAT(COALESCE(u.first_name,\'\'),\' \',COALESCE(u.last_name,\'\')) uploader_name FROM research_submission_versions v LEFT JOIN users u ON u.id=v.uploaded_by WHERE v.submission_id=? ORDER BY v.version_number DESC');$v->bind_param('i',$id);$v->execute();$versions=$v->get_result()->fetch_all(MYSQLI_ASSOC);$v->close();

$versionComparison = null;
if (($_GET['compare'] ?? '') === 'latest' && count($versions) >= 2) {
    $newer = $versions[0]; $older = $versions[1];
    $newPath = rv_submission_pdf_absolute_path((string)$newer['pdf_path']);
    $oldPath = rv_submission_pdf_absolute_path((string)$older['pdf_path']);
    $versionComparison = [
        'newer' => $newer, 'older' => $older,
        'new_size' => $newPath && is_file($newPath) ? filesize($newPath) : null,
        'old_size' => $oldPath && is_file($oldPath) ? filesize($oldPath) : null,
        'text_available' => false, 'old_words' => null, 'new_words' => null, 'similarity' => null,
    ];
    if ($newPath && $oldPath && rv_ai_find_pdftotext()) {
        $oldText = rv_ai_extract_pdf_text($oldPath); $newText = rv_ai_extract_pdf_text($newPath);
        if (is_string($oldText) && trim($oldText) !== '' && is_string($newText) && trim($newText) !== '') {
            $versionComparison['text_available'] = true;
            $versionComparison['old_words'] = str_word_count(strip_tags($oldText));
            $versionComparison['new_words'] = str_word_count(strip_tags($newText));
            $a = substr(preg_replace('/\s+/', ' ', $oldText), 0, 20000);
            $b = substr(preg_replace('/\s+/', ' ', $newText), 0, 20000);
            similar_text($a, $b, $pct); $versionComparison['similarity'] = round($pct, 1);
        }
    }
}
$events=[];$e=$conn->prepare('SELECT e.*, CONCAT(COALESCE(u.first_name,\'\'),\' \',COALESCE(u.last_name,\'\')) actor_name FROM research_submission_events e LEFT JOIN users u ON u.id=e.actor_id WHERE e.submission_id=? ORDER BY e.created_at DESC,e.id DESC');$e->bind_param('i',$id);$e->execute();$events=$e->get_result()->fetch_all(MYSQLI_ASSOC);$e->close();
?>
<!doctype html><html lang="en" data-theme="light"><head><script>/*rv-theme-prepaint*/try{document.documentElement.setAttribute('data-theme',localStorage.getItem('theme')||'light')}catch(e){}</script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>ResearchVault — Review Submission</title><link rel="stylesheet" href="assets/submission-workflow.css"><link rel="stylesheet" href="assets/css/rv-ux.css?v=2"><script src="assets/submission-workflow.js" defer></script><script src="assets/js/rv-ux.js?v=2" defer></script></head><body><div class="app-container"><?php include 'includes/sidebar.php'; ?><main class="right-panel"><div class="rv-page" id="rvReviewPage">
<header class="rv-header"><div><div class="rv-eyebrow">Review Queue · #<?= (int)$id ?></div><h1 class="rv-title">Review Submission</h1><p class="rv-subtitle">Verify the metadata and submitted PDF before publishing it to the official repository.</p></div><a class="rv-btn secondary" href="admin_submission_reviews.php">← Review Queue</a></header>
<?php if($flash):?><div class="rv-alert success"><?= htmlspecialchars($flash) ?></div><?php endif;?><?php foreach($errors as $er):?><div class="rv-alert error"><?= htmlspecialchars($er) ?></div><?php endforeach;?>
<div class="rv-review-layout"><section class="rv-card"><div class="rv-kicker"><div><h2 class="rv-section-title" style="margin:0"><?= htmlspecialchars((string)$submission['title']) ?></h2><div class="rv-mini" style="margin-top:.3rem">Submitted by <?= htmlspecialchars(trim((string)$submission['student_name']) ?: (string)$submission['student_email']) ?></div></div><span class="rv-status <?= htmlspecialchars((string)$submission['status']) ?>"><?= htmlspecialchars(rv_submission_status_label((string)$submission['status'])) ?></span></div>
<div class="rv-meta"><span>👥 <?= htmlspecialchars((string)$submission['authors']) ?></span><span>🎓 <?= htmlspecialchars((string)$submission['strand']) ?></span><span>📅 <?= htmlspecialchars((string)$submission['year']) ?></span></div><div class="rv-divider"></div><h3 class="rv-section-title">Abstract</h3><p style="line-height:1.7;color:var(--rv-muted);white-space:pre-wrap"><?= htmlspecialchars((string)$submission['abstract']) ?></p><div class="rv-divider"></div><div class="rv-actions"><?php if(!empty($submission['pdf_path'])):?><a class="rv-btn primary" target="_blank" rel="noopener" href="view_submission_pdf.php?id=<?= (int)$id ?>">👁️ Preview Submitted PDF</a><?php endif;?><?php if($submission['status']==='approved'&&!empty($submission['published_research_id'])):?><a class="rv-btn success" href="view_research.php?id=<?= (int)$submission['published_research_id'] ?>">📚 Open Published Research</a><?php endif;?></div></section>
<aside class="rv-card"><h2 class="rv-section-title">Review Decision</h2><?php if($submission['status']==='pending'):?><form method="post" data-rv-review-form><input type="hidden" name="csrf_token" value="<?= htmlspecialchars(rv_csrf_token(),ENT_QUOTES) ?>"><div class="rv-field"><label class="rv-label">Reviewer Note</label><textarea class="rv-textarea" name="review_notes" rows="7" placeholder="Optional for approval. Required when requesting a revision or rejecting."></textarea><span class="rv-help">The student will see this note.</span></div><div class="rv-actions rv-mobile-stack" style="margin-top:1rem"><button class="rv-btn success" name="review_action" value="approve">✅ Approve</button><button class="rv-btn warning" name="review_action" value="revision">🔄 Request Revision</button><button class="rv-btn danger" name="review_action" value="reject">❌ Reject</button></div></form><?php else:?><div class="rv-alert info">This submission already has a review decision. A student can only edit it again when its status is <strong>Revision Required</strong>.</div><?php if(!empty($submission['review_notes'])):?><div class="rv-note"><strong>Latest reviewer note</strong><br><?= nl2br(htmlspecialchars((string)$submission['review_notes'])) ?></div><?php endif;?><?php endif;?></aside></div>
<?php if(count($versions)>=2): ?>
<div class="rv-card" style="margin-top:1rem">
  <div class="rv-kicker"><div><h2 class="rv-section-title" style="margin:0">🔎 Version Comparison</h2><p class="rv-mini" style="margin:.3rem 0 0">Compare the two newest PDF versions before making a review decision.</p></div><a class="rv-btn secondary" href="submission_review.php?id=<?= (int)$id ?>&compare=latest#version-comparison" data-rv-compare>Compare Latest Versions</a></div>
  <?php if($versionComparison): $old=$versionComparison['older'];$new=$versionComparison['newer']; ?>
  <div id="version-comparison" class="rv-compare-grid">
    <div class="rv-version-box"><strong>Version <?= (int)$old['version_number'] ?></strong><div class="rv-mini" style="margin-top:.35rem"><?= htmlspecialchars(date('M j, Y g:i A',strtotime((string)$old['created_at']))) ?></div><div class="rv-code" style="margin-top:.55rem"><?= htmlspecialchars(substr((string)$old['file_hash'],0,18)) ?>…</div><?php if($versionComparison['old_size']!==null):?><div class="rv-mini" style="margin-top:.35rem"><?= number_format($versionComparison['old_size']/1024,1) ?> KB</div><?php endif;?></div>
    <div class="rv-compare-arrow">→</div>
    <div class="rv-version-box"><strong>Version <?= (int)$new['version_number'] ?></strong><div class="rv-mini" style="margin-top:.35rem"><?= htmlspecialchars(date('M j, Y g:i A',strtotime((string)$new['created_at']))) ?></div><div class="rv-code" style="margin-top:.55rem"><?= htmlspecialchars(substr((string)$new['file_hash'],0,18)) ?>…</div><?php if($versionComparison['new_size']!==null):?><div class="rv-mini" style="margin-top:.35rem"><?= number_format($versionComparison['new_size']/1024,1) ?> KB</div><?php endif;?></div>
  </div>
  <div class="rv-actions" style="margin-top:.8rem">
    <span class="rv-delta <?= $old['file_hash']!==$new['file_hash']?'good':'' ?>"><?= $old['file_hash']!==$new['file_hash']?'✓ PDF changed':'Same fingerprint' ?></span>
    <?php if($versionComparison['text_available']): ?><span class="rv-delta">Text similarity: <?= number_format((float)$versionComparison['similarity'],1) ?>%</span><span class="rv-delta">Words: <?= (int)$versionComparison['old_words'] ?> → <?= (int)$versionComparison['new_words'] ?></span><?php else: ?><span class="rv-mini">Install/enable <code>pdftotext</code> for text-level comparison; file fingerprints and sizes are still compared.</span><?php endif; ?>
  </div>
  <?php endif; ?>
</div>
<?php endif; ?>
<div class="rv-grid" style="margin-top:1rem"><section class="rv-card" style="grid-column:span 6"><h2 class="rv-section-title">PDF Versions</h2><?php if(!$versions):?><p class="rv-mini">No version history recorded.</p><?php else:?><div class="rv-list"><?php foreach($versions as $v):?><div class="rv-row"><div><strong>Version <?= (int)$v['version_number'] ?></strong><div class="rv-mini">Uploaded <?= htmlspecialchars(date('M j, Y g:i A',strtotime((string)$v['created_at']))) ?> · <?= htmlspecialchars(trim((string)$v['uploader_name'])) ?></div><div class="rv-code" style="margin-top:.3rem;color:var(--rv-muted)"><?= htmlspecialchars(substr((string)$v['file_hash'],0,18)) ?>…</div></div><a class="rv-btn secondary" target="_blank" rel="noopener" href="view_submission_pdf.php?id=<?= (int)$id ?>&version=<?= (int)$v['version_number'] ?>">Preview</a></div><?php endforeach;?></div><?php endif;?></section><section class="rv-card" style="grid-column:span 6"><h2 class="rv-section-title">Review Timeline</h2><?php if(!$events):?><p class="rv-mini">No workflow events yet.</p><?php else:?><div class="rv-timeline"><?php foreach($events as $event):?><div class="rv-event"><strong><?= htmlspecialchars(ucwords(str_replace('_',' ',(string)$event['event_type']))) ?></strong><p><?= htmlspecialchars(trim((string)$event['actor_name'])) ?> · <?= htmlspecialchars(date('M j, Y g:i A',strtotime((string)$event['created_at']))) ?><?php if(!empty($event['note'])):?><br><?= nl2br(htmlspecialchars((string)$event['note'])) ?><?php endif;?></p></div><?php endforeach;?></div><?php endif;?></section></div>
</div></main></div><button id="rv-theme-toggle" class="rv-theme-toggle" type="button">🌙</button><script id="rv-review-async-v1">
(function(){
  async function refreshFrom(result,toastFallback){
    const next=result.doc.querySelector('#rvReviewPage');const cur=document.getElementById('rvReviewPage');
    if(!next||!cur)throw new Error('Could not refresh the review panel.');
    const successEl=next.querySelector('.rv-alert.success');const success=successEl?.textContent.trim();if(successEl)successEl.remove();
    const error=next.querySelector('.rv-alert.error')?.textContent.trim();
    const y=window.scrollY;cur.replaceWith(next);window.scrollTo({top:y,behavior:'auto'});
    RVUX.toast(error||success||toastFallback,error?'error':'success');
  }
  document.addEventListener('submit',async function(e){
    const form=e.target.closest('form[data-rv-review-form]');if(!form)return;
    e.preventDefault();const submitter=e.submitter;if(!submitter||form.dataset.rvSubmitting==='1')return;
    const action=submitter.value;
    if(action==='approve'&&!await RVUX.confirm({title:'Approve and publish?',message:'This will publish the research to the repository.',confirmText:'Approve & publish'}))return;
    if(action==='reject'&&!await RVUX.confirm({title:'Reject submission?',message:'The student will see the recorded reviewer reason.',confirmText:'Reject submission',tone:'danger'}))return;
    const note=form.querySelector('[name="review_notes"]')?.value.trim()||'';
    if((action==='revision'||action==='reject')&&note.length<5){RVUX.toast('Add a short reviewer note first.','warning');form.querySelector('[name="review_notes"]')?.focus();return;}
    form.dataset.rvSubmitting='1';RVUX.setBusy(form,true,submitter);
    try{const fd=RVUX.formData(form,submitter);const result=await RVUX.fetchDocument(window.location.href,{method:'POST',body:fd});await refreshFrom(result,'Review saved.');}
    catch(err){console.error(err);RVUX.toast(err?.message||'Could not save the review decision.','error',5000);}
    finally{form.dataset.rvSubmitting='0';RVUX.setBusy(form,false,submitter);}
  });
  document.addEventListener('click',async function(e){
    const link=e.target.closest('a[data-rv-compare]');if(!link)return;e.preventDefault();
    try{const result=await RVUX.fetchDocument(link.href);await refreshFrom(result,'Version comparison ready.');document.getElementById('version-comparison')?.scrollIntoView({behavior:'smooth',block:'center'});}catch(err){RVUX.toast('Could not load the version comparison.','error');}
  });
})();
</script></body></html>
