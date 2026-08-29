<?php
class RvSubmissionRepository
{
    private mysqli $conn;
    public function __construct(mysqli $conn) { $this->conn = $conn; }

    public function findById(int $id): ?array
    {
        $stmt = $this->conn->prepare('SELECT * FROM research_submissions WHERE id = ? LIMIT 1');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function counts(int $userId, string $role): array
    {
        $out = ['pending' => 0, 'revision_required' => 0];
        if ($role === 'admin') {
            $result = $this->conn->query("SELECT COUNT(*) AS total FROM research_submissions WHERE status = 'pending'");
            $out['pending'] = $result ? (int)($result->fetch_assoc()['total'] ?? 0) : 0;
            return $out;
        }
        $stmt = $this->conn->prepare("SELECT COUNT(*) AS total FROM research_submissions WHERE student_id = ? AND status = 'revision_required'");
        $stmt->bind_param('i', $userId);
        $stmt->execute();
        $out['revision_required'] = (int)($stmt->get_result()->fetch_assoc()['total'] ?? 0);
        $stmt->close();
        return $out;
    }

    public function addEvent(int $submissionId, int $actorId, string $eventType, ?string $note = null): void
    {
        $stmt = $this->conn->prepare('INSERT INTO research_submission_events (submission_id, actor_id, event_type, note) VALUES (?, ?, ?, ?)');
        $stmt->bind_param('iiss', $submissionId, $actorId, $eventType, $note);
        $stmt->execute();
        $stmt->close();
    }

    public function nextVersion(int $submissionId): int
    {
        $stmt = $this->conn->prepare('SELECT COALESCE(MAX(version_number), 0) + 1 AS next_version FROM research_submission_versions WHERE submission_id = ?');
        $stmt->bind_param('i', $submissionId);
        $stmt->execute();
        $next = (int)($stmt->get_result()->fetch_assoc()['next_version'] ?? 1);
        $stmt->close();
        return max(1, $next);
    }

    public function addVersion(int $submissionId, int $userId, string $pdfPath, string $hash): int
    {
        $version = $this->nextVersion($submissionId);
        $stmt = $this->conn->prepare('INSERT INTO research_submission_versions (submission_id, version_number, pdf_path, file_hash, uploaded_by) VALUES (?, ?, ?, ?, ?)');
        $stmt->bind_param('iissi', $submissionId, $version, $pdfPath, $hash, $userId);
        $stmt->execute();
        $stmt->close();
        return $version;
    }

    public function findDuplicateByHash(string $hash, int $excludeSubmissionId = 0): ?array
    {
        if ($excludeSubmissionId > 0) {
            $stmt = $this->conn->prepare("SELECT id, title, status FROM research_submissions WHERE file_hash = ? AND id <> ? AND status <> 'rejected' LIMIT 1");
            $stmt->bind_param('si', $hash, $excludeSubmissionId);
        } else {
            $stmt = $this->conn->prepare("SELECT id, title, status FROM research_submissions WHERE file_hash = ? AND status <> 'rejected' LIMIT 1");
            $stmt->bind_param('s', $hash);
        }
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function versionPath(int $submissionId, int $versionNumber): ?string
    {
        $stmt = $this->conn->prepare('SELECT pdf_path FROM research_submission_versions WHERE submission_id = ? AND version_number = ? LIMIT 1');
        $stmt->bind_param('ii', $submissionId, $versionNumber);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ? (string)$row['pdf_path'] : null;
    }
}
