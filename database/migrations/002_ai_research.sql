-- ResearchVault Phase 1: local RAG index used with Hugging Face
CREATE TABLE IF NOT EXISTS research_ai_index (
    research_id INT NOT NULL PRIMARY KEY,
    status ENUM('not_indexed','indexing','indexed','failed') NOT NULL DEFAULT 'not_indexed',
    source_mode ENUM('abstract','full_text') NOT NULL DEFAULT 'abstract',
    chunk_count INT UNSIGNED NOT NULL DEFAULT 0,
    embedding_model VARCHAR(100) NULL,
    indexed_at DATETIME NULL,
    last_error VARCHAR(500) NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_ai_index_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS research_ai_chunks (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    research_id INT NOT NULL,
    chunk_index INT UNSIGNED NOT NULL,
    page_number INT NULL,
    content MEDIUMTEXT NOT NULL,
    embedding LONGTEXT NOT NULL,
    embedding_model VARCHAR(100) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_ai_research_chunk (research_id, chunk_index),
    INDEX idx_ai_chunks_research (research_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
