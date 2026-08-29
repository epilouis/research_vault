<?php
class RvUploadController
{
    private RvUploadService $uploads;
    public function __construct(RvUploadService $uploads) { $this->uploads = $uploads; }
    public function validate(array $input, array $file): array
    {
        $errors = $this->uploads->validateMetadata($input);
        $pdf = $this->uploads->validatePdf($file);
        return ['success' => !$errors && $pdf['ok'], 'errors' => array_merge($errors, $pdf['errors']), 'hash' => $pdf['hash']];
    }
    public function store(array $input, array $file, int $userId, ?string $doi = null): array
    { return $this->uploads->upload($input, $file, $userId, $doi); }
}
