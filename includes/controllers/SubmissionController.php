<?php
class RvSubmissionController
{
    private RvSubmissionService $submissions;
    public function __construct(RvSubmissionService $submissions) { $this->submissions = $submissions; }
    public function show(int $id): ?array { return $this->submissions->find($id); }
    public function counts(int $userId, string $role): array { return $this->submissions->counts($userId, $role); }
}
