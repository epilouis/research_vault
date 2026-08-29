<?php
class RvResearchRepository
{
    private mysqli $conn;

    public function __construct(mysqli $conn) { $this->conn = $conn; }

    public function findIdByDoi(string $doi): ?int
    {
        $stmt = $this->conn->prepare('SELECT id FROM researches WHERE doi = ? LIMIT 1');
        $stmt->bind_param('s', $doi);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ? (int)$row['id'] : null;
    }

    public function findByDoiWithUploader(string $doi): ?array
    {
        $stmt = $this->conn->prepare(
            "SELECT r.*,
                    CONCAT(u.first_name, ' ',
                        CASE WHEN u.middle_name IS NOT NULL AND u.middle_name <> ''
                             THEN CONCAT(u.middle_name, ' ') ELSE '' END,
                        u.last_name) AS uploader
             FROM researches r
             JOIN users u ON u.id = r.user_id
             WHERE r.doi = ? LIMIT 1"
        );
        $stmt->bind_param('s', $doi);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function findById(int $id): ?array
    {
        $stmt = $this->conn->prepare('SELECT * FROM researches WHERE id = ? LIMIT 1');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function exists(int $id): bool { return $this->findById($id) !== null; }

    public function ownerId(int $id): ?int
    {
        $row = $this->findById($id);
        return $row ? (int)$row['user_id'] : null;
    }

    public function doiExists(string $doi): bool { return $this->findIdByDoi($doi) !== null; }

    public function findByFileHash(string $hash): ?array
    {
        $stmt = $this->conn->prepare('SELECT id, title, doi FROM researches WHERE file_hash = ? LIMIT 1');
        $stmt->bind_param('s', $hash);
        $stmt->execute();
        $row = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        return $row ?: null;
    }

    public function rowsMissingFileHash(): array
    {
        $result = $this->conn->query("SELECT id, pdf_path FROM researches WHERE file_hash IS NULL OR file_hash = ''");
        return $result ? $result->fetch_all(MYSQLI_ASSOC) : [];
    }

    public function updateFileHashIfMissing(int $researchId, string $hash): void
    {
        $stmt = $this->conn->prepare("UPDATE researches SET file_hash = ? WHERE id = ? AND (file_hash IS NULL OR file_hash = '')");
        $stmt->bind_param('si', $hash, $researchId);
        $stmt->execute();
        $stmt->close();
    }

    public function create(array $data, int $userId, string $pdfPath, string $fileHash, ?string $doi = null): int
    {
        $title = (string)$data['title'];
        $authors = (string)$data['authors'];
        $strand = (string)$data['strand'];
        $year = (int)$data['year'];
        $abstract = (string)$data['abstract'];
        if ($doi !== null && $doi !== '') {
            $stmt = $this->conn->prepare('INSERT INTO researches (user_id, title, authors, strand, year, abstract, pdf_path, file_hash, doi) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->bind_param('isssissss', $userId, $title, $authors, $strand, $year, $abstract, $pdfPath, $fileHash, $doi);
        } else {
            $stmt = $this->conn->prepare('INSERT INTO researches (user_id, title, authors, strand, year, abstract, pdf_path, file_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
            $stmt->bind_param('isssisss', $userId, $title, $authors, $strand, $year, $abstract, $pdfPath, $fileHash);
        }
        if (!$stmt->execute()) {
            $message = $stmt->error;
            $stmt->close();
            throw new RuntimeException($message ?: 'Could not save research.');
        }
        $id = (int)$stmt->insert_id;
        $stmt->close();
        return $id;
    }
}
