<?php
class RvUploadService
{
    private RvResearchRepository $researches;
    public function __construct(RvResearchRepository $researches) { $this->researches = $researches; }

    public function validateMetadata(array $input): array
    {
        $errors = [];
        $title = trim((string)($input['title'] ?? ''));
        $authors = trim((string)($input['authors'] ?? ''));
        $strand = trim((string)($input['strand'] ?? ''));
        $abstract = trim((string)($input['abstract'] ?? ''));
        $year = (int)($input['year'] ?? 0);
        if (strlen($title) < 3) $errors[] = 'Title must contain at least 3 characters.';
        if ($authors === '') $errors[] = 'Authors are required.';
        if ($strand === '') $errors[] = 'Strand is required.';
        if (strlen($abstract) < 20) $errors[] = 'Abstract must contain at least 20 characters.';
        if ($year < 2000 || $year > (int)date('Y')) $errors[] = 'Research year is invalid.';
        return $errors;
    }

    public function validatePdf(array $file): array
    {
        $errors = [];
        if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) return ['ok' => false, 'errors' => ['Choose a PDF file.'], 'hash' => null];
        if ((int)($file['size'] ?? 0) > 10 * 1024 * 1024) $errors[] = 'The PDF must be 10 MB or smaller.';
        if (strtolower(pathinfo((string)($file['name'] ?? ''), PATHINFO_EXTENSION)) !== 'pdf') $errors[] = 'Only PDF files are allowed.';
        $tmp = (string)($file['tmp_name'] ?? '');
        if ($tmp === '' || !is_file($tmp)) {
            $errors[] = 'The uploaded file could not be read.';
        } else {
            $finfo = new finfo(FILEINFO_MIME_TYPE);
            if ((string)$finfo->file($tmp) !== 'application/pdf') $errors[] = 'Only valid PDF files are allowed.';
            $handle = @fopen($tmp, 'rb');
            $signature = $handle ? fread($handle, 5) : '';
            if ($handle) fclose($handle);
            if ($signature !== '%PDF-') $errors[] = 'The file does not contain a valid PDF signature.';
        }
        $hash = !$errors ? hash_file('sha256', $tmp) : false;
        if (is_string($hash)) {
            $duplicate = $this->researches->findByFileHash($hash);
            if ($duplicate) $errors[] = 'Duplicate PDF detected. This file already exists as "' . (string)$duplicate['title'] . '".';
        }
        return ['ok' => !$errors, 'errors' => $errors, 'hash' => is_string($hash) ? $hash : null];
    }

    public function upload(array $input, array $file, int $userId, ?string $doi = null): array
    {
        $errors = $this->validateMetadata($input);
        $pdf = $this->validatePdf($file);
        $errors = array_merge($errors, $pdf['errors']);
        if ($errors) return $this->failure($errors, 422);

        $directory = dirname(__DIR__, 2) . '/uploads/researches';
        if (!is_dir($directory) && !mkdir($directory, 0755, true) && !is_dir($directory)) {
            return $this->failure(['Could not prepare the research upload directory.'], 500);
        }
        $filename = 'research_' . $userId . '_' . bin2hex(random_bytes(16)) . '.pdf';
        $absolutePath = $directory . '/' . $filename;
        $storedPath = 'uploads/researches/' . $filename;
        if (!move_uploaded_file((string)$file['tmp_name'], $absolutePath)) {
            return $this->failure(['Failed to store the PDF. Check directory permissions.'], 500);
        }

        try {
            $normalized = [
                'title' => trim((string)$input['title']),
                'authors' => trim((string)$input['authors']),
                'strand' => trim((string)$input['strand']),
                'year' => (int)$input['year'],
                'abstract' => trim((string)$input['abstract']),
            ];
            $researchId = $this->researches->create($normalized, $userId, $storedPath, (string)$pdf['hash'], $doi);
            return ['success' => true, 'message' => 'Research uploaded successfully!', 'errors' => [], 'status' => 201, 'data' => ['research_id' => $researchId, 'doi' => $doi]];
        } catch (mysqli_sql_exception $e) {
            if (is_file($absolutePath)) unlink($absolutePath);
            if ((int)$e->getCode() === 1062) return $this->failure(['Duplicate PDF detected. This exact file already exists in Research Vault.'], 409);
            error_log('Research upload database error: ' . $e->getMessage());
            if ((int)$e->getCode() === 1364 && stripos($e->getMessage(), "Field 'id'") !== false) {
                return $this->failure(['Research ID auto-numbering is disabled. Apply database/migrations/010_researches_id_auto_increment.sql.'], 500);
            }
            return $this->failure(['Database error while saving the research.'], 500);
        } catch (Throwable $e) {
            if (is_file($absolutePath)) unlink($absolutePath);
            error_log('Research upload failed: ' . $e->getMessage());
            return $this->failure(['Could not save the research.'], 500);
        }
    }

    private function failure(array $errors, int $status): array
    { return ['success' => false, 'message' => implode(', ', $errors), 'errors' => $errors, 'status' => $status, 'data' => []]; }
}
