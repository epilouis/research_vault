<?php
class RvReportRepository
{
    private mysqli $conn;
    public function __construct(mysqli $conn) { $this->conn = $conn; }

    public function pendingCount(): int
    {
        $result = $this->conn->query("SELECT COUNT(*) AS total FROM comment_reports WHERE status = 'pending'");
        return $result ? (int)($result->fetch_assoc()['total'] ?? 0) : 0;
    }

    public function findById(int $id): ?array
    {
        $stmt = $this->conn->prepare('SELECT * FROM comment_reports WHERE id = ? LIMIT 1');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function resolve(int $id, int $reviewerId, string $status): bool
    {
        $stmt = $this->conn->prepare('UPDATE comment_reports SET status = ?, reviewed_by = ?, reviewed_at = NOW() WHERE id = ?');
        $stmt->bind_param('sii', $status, $reviewerId, $id);
        $ok = $stmt->execute();
        $stmt->close();
        return $ok;
    }

    public function create(int $commentId, int $reporterId, string $reason, string $details): bool
    {
        $stmt = $this->conn->prepare("INSERT INTO comment_reports (comment_id, reporter_id, reason, details) VALUES (?, ?, ?, NULLIF(?, ''))");
        $stmt->bind_param('iiss', $commentId, $reporterId, $reason, $details);
        $ok = $stmt->execute();
        $stmt->close();
        return $ok;
    }

    public function listByStatus(string $status): array
    {
        $where = $status === 'all' ? '' : ' WHERE cr.status = ?';
        $sql = "SELECT cr.*, c.comment, c.created_at AS comment_created_at,
                       CONCAT_WS(' ', reporter.first_name, NULLIF(reporter.middle_name,''), reporter.last_name) AS reporter_name,
                       reporter.email AS reporter_email,
                       CONCAT_WS(' ', author.first_name, NULLIF(author.middle_name,''), author.last_name) AS comment_author,
                       parent.comment AS parent_comment,
                       CONCAT_WS(' ', parent_author.first_name, NULLIF(parent_author.middle_name,''), parent_author.last_name) AS parent_author,
                       (SELECT COUNT(*) FROM comments child WHERE child.parent_id=c.id AND (child.is_deleted=FALSE OR child.is_deleted IS NULL)) AS reply_count,
                       (SELECT COUNT(*) FROM comment_reactions rr WHERE rr.comment_id=c.id AND rr.reaction_type='like') AS like_count,
                       (SELECT COUNT(*) FROM comment_reactions rr WHERE rr.comment_id=c.id AND rr.reaction_type='dislike') AS dislike_count,
                       r.title AS research_title, r.doi
                FROM comment_reports cr
                JOIN comments c ON c.id = cr.comment_id
                JOIN users reporter ON reporter.id = cr.reporter_id
                JOIN users author ON author.id = c.user_id
                LEFT JOIN comments parent ON parent.id=c.parent_id
                LEFT JOIN users parent_author ON parent_author.id=parent.user_id
                JOIN researches r ON r.id = c.research_id" . $where . "
                ORDER BY CASE cr.status WHEN 'pending' THEN 0 ELSE 1 END, cr.created_at DESC";
        $stmt = $this->conn->prepare($sql);
        if ($status !== 'all') $stmt->bind_param('s', $status);
        $stmt->execute();
        $rows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        $stmt->close();
        return $rows;
    }

    public function replyPreview(int $commentId, int $limit = 3): array
    {
        $limit = max(1, min(10, $limit));
        $stmt = $this->conn->prepare("SELECT c.comment,c.created_at,CONCAT_WS(' ',u.first_name,NULLIF(u.middle_name,''),u.last_name) author FROM comments c JOIN users u ON u.id=c.user_id WHERE c.parent_id=? AND (c.is_deleted=FALSE OR c.is_deleted IS NULL) ORDER BY c.created_at ASC LIMIT " . $limit);
        $stmt->bind_param('i', $commentId);
        $stmt->execute();
        $rows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        $stmt->close();
        return $rows;
    }

    public function statusCounts(): array
    {
        $result = $this->conn->query("SELECT SUM(status='resolved') AS resolved_count, SUM(status='dismissed') AS dismissed_count, COUNT(*) AS total_count FROM comment_reports");
        $row = $result ? $result->fetch_assoc() : [];
        return [
            'pending' => $this->pendingCount(),
            'resolved' => (int)($row['resolved_count'] ?? 0),
            'dismissed' => (int)($row['dismissed_count'] ?? 0),
            'total' => (int)($row['total_count'] ?? 0),
        ];
    }

    public function deleteCommentAndResolve(int $commentId, int $reviewerId): bool
    {
        $this->conn->begin_transaction();
        try {
            $delete = $this->conn->prepare('UPDATE comments SET is_deleted = TRUE, deleted_at = NOW() WHERE id = ?');
            $delete->bind_param('i', $commentId);
            $delete->execute();
            $delete->close();
            $resolve = $this->conn->prepare("UPDATE comment_reports SET status = 'resolved', reviewed_by = ?, reviewed_at = NOW() WHERE comment_id = ? AND status = 'pending'");
            $resolve->bind_param('ii', $reviewerId, $commentId);
            $resolve->execute();
            $resolve->close();
            $this->conn->commit();
            return true;
        } catch (Throwable $e) {
            $this->conn->rollback();
            throw $e;
        }
    }
}
