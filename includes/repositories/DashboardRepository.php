<?php
class RvDashboardRepository
{
    private mysqli $conn;
    public function __construct(mysqli $conn) { $this->conn = $conn; }

    public function coreMetrics(): array
    {
        $row = $this->conn->query("SELECT
            (SELECT COUNT(*) FROM researches) AS researches,
            (SELECT COUNT(*) FROM users WHERE role='admin') AS admins,
            (SELECT COUNT(*) FROM researches WHERE YEAR(uploaded_at)=YEAR(CURDATE())) AS uploads_year,
            (SELECT COUNT(DISTINCT strand) FROM researches) AS strands")->fetch_assoc() ?: [];
        $row['award_winners'] = 0;
        $check = $this->conn->query("SHOW TABLES LIKE 'research_awards'");
        if ($check && $check->num_rows > 0) {
            $award = $this->conn->query("SELECT COUNT(DISTINCT research_id) AS total FROM research_awards WHERE LOWER(competition_name) = 'luisaliksik'");
            $row['award_winners'] = $award ? (int)($award->fetch_assoc()['total'] ?? 0) : 0;
        }
        return array_map('intval', $row);
    }

    public function submissionAttention(): array
    {
        $row = $this->conn->query("SELECT SUM(status='pending') AS pending, SUM(status='revision_required') AS revisions FROM research_submissions")->fetch_assoc() ?: [];
        return ['pending' => (int)($row['pending'] ?? 0), 'revisions' => (int)($row['revisions'] ?? 0)];
    }

    public function aiAttention(string $engine): array
    {
        $stmt = $this->conn->prepare("SELECT SUM(status='indexed' AND (embedding_model IS NULL OR embedding_model<>?)) AS upgrade_count, SUM(status='failed') AS failed_count FROM research_ai_index");
        $stmt->bind_param('s', $engine);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc() ?: [];
        $stmt->close();
        return ['upgrade' => (int)($row['upgrade_count'] ?? 0), 'failed' => (int)($row['failed_count'] ?? 0)];
    }

    public function uploadTrend(): array
    {
        $result = $this->conn->query('SELECT year, COUNT(*) AS total FROM researches GROUP BY year ORDER BY year');
        return $result ? $result->fetch_all(MYSQLI_ASSOC) : [];
    }

    public function teacherCount(): int
    {
        return (int)($this->conn->query("SELECT COUNT(*) AS total FROM users WHERE role='admin'")->fetch_assoc()['total'] ?? 0);
    }

    public function teachers(int $limit, int $offset): array
    {
        $limit = max(1, min(50, $limit));
        $offset = max(0, $offset);
        $sql = "SELECT u.id,
                       CONCAT(COALESCE(u.first_name,''),' ',COALESCE(u.middle_name,''),' ',COALESCE(u.last_name,'')) AS name,
                       u.profile_pic, COUNT(r.id) AS uploads
                FROM users u LEFT JOIN researches r ON u.id=r.user_id
                WHERE u.role='admin' GROUP BY u.id
                ORDER BY u.last_name ASC, u.first_name ASC
                LIMIT " . $limit . " OFFSET " . $offset;
        $result = $this->conn->query($sql);
        return $result ? $result->fetch_all(MYSQLI_ASSOC) : [];
    }

    public function topContributor(): ?array
    {
        $result = $this->conn->query("SELECT u.id,
                    CONCAT(COALESCE(u.first_name,''),' ',COALESCE(u.middle_name,''),' ',COALESCE(u.last_name,'')) AS name,
                    u.profile_pic, COUNT(r.id) AS uploads
                FROM users u LEFT JOIN researches r ON u.id=r.user_id
                WHERE u.role='admin' GROUP BY u.id ORDER BY uploads DESC LIMIT 1");
        $row = $result ? $result->fetch_assoc() : null;
        return $row ?: null;
    }
}
