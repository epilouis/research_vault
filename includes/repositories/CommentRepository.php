<?php
class RvCommentRepository
{
    private mysqli $conn;
    public function __construct(mysqli $conn) { $this->conn = $conn; }

    public function activeForResearch(int $researchId): array
    {
        $stmt = $this->conn->prepare(
            "SELECT c.*,
                    CONCAT(u.first_name, ' ',
                        CASE WHEN u.middle_name IS NOT NULL AND u.middle_name <> ''
                             THEN CONCAT(u.middle_name, ' ') ELSE '' END,
                        u.last_name) AS commenter_name,
                    u.profile_pic, u.id AS commenter_id
             FROM comments c
             JOIN users u ON u.id = c.user_id
             WHERE c.research_id = ? AND (c.is_deleted = FALSE OR c.is_deleted IS NULL)
             ORDER BY COALESCE(c.parent_id, c.id), c.created_at"
        );
        $stmt->bind_param('i', $researchId);
        $stmt->execute();
        $rows = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        $stmt->close();
        return $rows;
    }

    public function activeById(int $commentId): ?array
    {
        $stmt = $this->conn->prepare('SELECT * FROM comments WHERE id = ? AND (is_deleted = FALSE OR is_deleted IS NULL) LIMIT 1');
        $stmt->bind_param('i', $commentId);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function withUserById(int $commentId): ?array
    {
        $stmt = $this->conn->prepare(
            "SELECT c.*,
                    CONCAT(u.first_name, ' ',
                        CASE WHEN u.middle_name IS NOT NULL AND u.middle_name <> ''
                             THEN CONCAT(u.middle_name, ' ') ELSE '' END,
                        u.last_name) AS commenter_name,
                    u.profile_pic, u.id AS commenter_id
             FROM comments c JOIN users u ON u.id=c.user_id
             WHERE c.id=? LIMIT 1"
        );
        $stmt->bind_param('i', $commentId);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function activeParentExists(int $commentId, int $researchId): bool
    {
        $stmt = $this->conn->prepare('SELECT id FROM comments WHERE id = ? AND research_id = ? AND (is_deleted = FALSE OR is_deleted IS NULL) LIMIT 1');
        $stmt->bind_param('ii', $commentId, $researchId);
        $stmt->execute();
        $exists = $stmt->get_result()->num_rows > 0;
        $stmt->close();
        return $exists;
    }

    public function reactionCountsForResearch(int $researchId): array
    {
        $stmt = $this->conn->prepare(
            "SELECT cr.comment_id,
                    SUM(cr.reaction_type = 'like') AS likes,
                    SUM(cr.reaction_type = 'dislike') AS dislikes
             FROM comment_reactions cr
             JOIN comments c ON c.id = cr.comment_id
             WHERE c.research_id = ?
             GROUP BY cr.comment_id"
        );
        $stmt->bind_param('i', $researchId);
        $stmt->execute();
        $out = [];
        $result = $stmt->get_result();
        while ($row = $result->fetch_assoc()) {
            $out[(int)$row['comment_id']] = ['likes' => (int)$row['likes'], 'dislikes' => (int)$row['dislikes']];
        }
        $stmt->close();
        return $out;
    }

    public function userReactionsForResearch(int $userId, int $researchId): array
    {
        $stmt = $this->conn->prepare(
            'SELECT cr.comment_id, cr.reaction_type FROM comment_reactions cr '
            . 'JOIN comments c ON c.id = cr.comment_id WHERE cr.user_id = ? AND c.research_id = ?'
        );
        $stmt->bind_param('ii', $userId, $researchId);
        $stmt->execute();
        $out = [];
        $result = $stmt->get_result();
        while ($row = $result->fetch_assoc()) $out[(int)$row['comment_id']] = (string)$row['reaction_type'];
        $stmt->close();
        return $out;
    }

    public function reactionCounts(int $commentId): array
    {
        $stmt = $this->conn->prepare(
            "SELECT SUM(reaction_type = 'like') AS likes, SUM(reaction_type = 'dislike') AS dislikes
             FROM comment_reactions WHERE comment_id = ?"
        );
        $stmt->bind_param('i', $commentId);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc() ?: [];
        $stmt->close();
        return ['likes' => (int)($row['likes'] ?? 0), 'dislikes' => (int)($row['dislikes'] ?? 0)];
    }

    public function userReaction(int $userId, int $commentId): ?string
    {
        $stmt = $this->conn->prepare('SELECT reaction_type FROM comment_reactions WHERE user_id = ? AND comment_id = ? LIMIT 1');
        $stmt->bind_param('ii', $userId, $commentId);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ? (string)$row['reaction_type'] : null;
    }

    public function create(int $userId, int $researchId, string $text, int $parentId = 0): int
    {
        if ($parentId > 0) {
            $stmt = $this->conn->prepare('INSERT INTO comments (user_id, research_id, comment, parent_id) VALUES (?, ?, ?, ?)');
            $stmt->bind_param('iisi', $userId, $researchId, $text, $parentId);
        } else {
            $stmt = $this->conn->prepare('INSERT INTO comments (user_id, research_id, comment) VALUES (?, ?, ?)');
            $stmt->bind_param('iis', $userId, $researchId, $text);
        }
        if (!$stmt->execute()) {
            $stmt->close();
            throw new RuntimeException('Could not post comment.');
        }
        $id = (int)$stmt->insert_id;
        $stmt->close();
        return $id;
    }

    public function softDelete(int $commentId): bool
    {
        $stmt = $this->conn->prepare('UPDATE comments SET is_deleted = TRUE, deleted_at = NOW() WHERE id = ?');
        $stmt->bind_param('i', $commentId);
        $ok = $stmt->execute();
        $stmt->close();
        return $ok;
    }

    public function toggleReaction(int $userId, int $commentId, string $reaction): string
    {
        $existing = $this->userReaction($userId, $commentId);
        if ($existing === $reaction) {
            $stmt = $this->conn->prepare('DELETE FROM comment_reactions WHERE user_id = ? AND comment_id = ?');
            $stmt->bind_param('ii', $userId, $commentId);
            $action = 'removed';
        } elseif ($existing !== null) {
            $stmt = $this->conn->prepare('UPDATE comment_reactions SET reaction_type = ? WHERE user_id = ? AND comment_id = ?');
            $stmt->bind_param('sii', $reaction, $userId, $commentId);
            $action = 'updated';
        } else {
            $stmt = $this->conn->prepare('INSERT INTO comment_reactions (user_id, comment_id, reaction_type) VALUES (?, ?, ?)');
            $stmt->bind_param('iis', $userId, $commentId, $reaction);
            $action = 'added';
        }
        if (!$stmt->execute()) {
            $stmt->close();
            throw new RuntimeException('Could not update reaction.');
        }
        $stmt->close();
        return $action;
    }
}
