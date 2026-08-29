<?php
require_once 'includes/auth-check.php';
require_once 'includes/submissions.php';
if (!rv_ensure_submission_schema($conn)) { http_response_code(500); exit('Submission storage unavailable.'); }
$id=(int)($_GET['id']??0); $version=(int)($_GET['version']??0); if($id<=0){http_response_code(400);exit('Invalid submission.');}
$stmt=$conn->prepare('SELECT id,student_id,pdf_path,title FROM research_submissions WHERE id=? LIMIT 1');$stmt->bind_param('i',$id);$stmt->execute();$s=$stmt->get_result()->fetch_assoc();$stmt->close();
if(!$s){http_response_code(404);exit('Submission not found.');}
if($role!=='admin' && (int)$s['student_id']!==(int)$user_id){http_response_code(403);exit('You do not have permission to view this submission.');}
if($version>0){$vs=$conn->prepare('SELECT pdf_path FROM research_submission_versions WHERE submission_id=? AND version_number=? LIMIT 1');$vs->bind_param('ii',$id,$version);$vs->execute();$vr=$vs->get_result()->fetch_assoc();$vs->close();$storedPath=(string)($vr['pdf_path']??'');}else{$storedPath=(string)$s['pdf_path'];}
$path=rv_submission_pdf_absolute_path($storedPath); if(!$path){http_response_code(404);exit('Submission PDF not found.');}
header('Content-Type: application/pdf');header('Content-Disposition: inline; filename="submission-'.$id.'.pdf"');header('Content-Length: '.filesize($path));header('Cache-Control: no-store, no-cache, must-revalidate, private, max-age=0');header('Pragma: no-cache');header('Expires: 0');header('X-Content-Type-Options: nosniff');header('X-Frame-Options: SAMEORIGIN');readfile($path);exit;
