<?php
class RvSubmissionService
{
    private RvSubmissionRepository $submissions;
    public function __construct(RvSubmissionRepository $submissions) { $this->submissions = $submissions; }
    public function find(int $id): ?array { return $this->submissions->findById($id); }
    public function counts(int $userId, string $role): array { return $this->submissions->counts($userId, $role); }
    public function addEvent(int $submissionId, int $actorId, string $type, ?string $note = null): void
    { $this->submissions->addEvent($submissionId, $actorId, $type, $note); }
    public function nextVersion(int $submissionId): int
    { return $this->submissions->nextVersion($submissionId); }
    public function addVersion(int $submissionId, int $userId, string $path, string $hash): int
    { return $this->submissions->addVersion($submissionId, $userId, $path, $hash); }
    public function findDuplicate(string $hash, int $excludeSubmissionId = 0): ?array
    { return $this->submissions->findDuplicateByHash($hash, $excludeSubmissionId); }
    public function versionPath(int $submissionId, int $versionId): ?string
    { return $this->submissions->versionPath($submissionId, $versionId); }
}
