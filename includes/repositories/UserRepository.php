<?php
class RvUserRepository
{
    private mysqli $conn;
    public function __construct(mysqli $conn) { $this->conn = $conn; }

    public function findById(int $id): ?array
    {
        $stmt = $this->conn->prepare('SELECT * FROM users WHERE id = ? LIMIT 1');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function roleById(int $id): ?string
    {
        $row = $this->findById($id);
        return $row ? (string)($row['role'] ?? 'student') : null;
    }
}
