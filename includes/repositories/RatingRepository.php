<?php
class RvRatingRepository
{
    private mysqli $conn;
    public function __construct(mysqli $conn) { $this->conn = $conn; }

    public function summary(int $researchId): array
    {
        $stmt = $this->conn->prepare('SELECT AVG(rating) AS average_rating, COUNT(*) AS total FROM ratings WHERE research_id = ?');
        $stmt->bind_param('i', $researchId);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc() ?: [];
        $stmt->close();
        return [
            'average' => isset($row['average_rating']) ? round((float)$row['average_rating'], 1) : 0,
            'count' => (int)($row['total'] ?? 0),
        ];
    }

    public function userRating(int $userId, int $researchId): ?int
    {
        $stmt = $this->conn->prepare('SELECT rating FROM ratings WHERE user_id = ? AND research_id = ? LIMIT 1');
        $stmt->bind_param('ii', $userId, $researchId);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ? (int)$row['rating'] : null;
    }

    public function upsert(int $userId, int $researchId, int $rating): string
    {
        $existing = $this->userRating($userId, $researchId);
        if ($existing !== null) {
            $stmt = $this->conn->prepare('UPDATE ratings SET rating = ? WHERE user_id = ? AND research_id = ?');
            $stmt->bind_param('iii', $rating, $userId, $researchId);
            $action = 'updated';
        } else {
            $stmt = $this->conn->prepare('INSERT INTO ratings (user_id, research_id, rating) VALUES (?, ?, ?)');
            $stmt->bind_param('iii', $userId, $researchId, $rating);
            $action = 'created';
        }
        if (!$stmt->execute()) {
            $stmt->close();
            throw new RuntimeException('Could not save rating.');
        }
        $stmt->close();
        return $action;
    }
}
