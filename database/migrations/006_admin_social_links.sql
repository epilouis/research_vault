-- ResearchVault Phase 1: administrator contact links
CREATE TABLE IF NOT EXISTS admin_social_links (
    id INT PRIMARY KEY AUTO_INCREMENT,
    admin_id INT NOT NULL,
    platform VARCHAR(50) NOT NULL,
    url VARCHAR(255) NOT NULL,
    icon_class VARCHAR(100) DEFAULT 'fas fa-link',
    display_text VARCHAR(100) NOT NULL,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_admin_id (admin_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
