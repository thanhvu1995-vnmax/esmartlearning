-- Migration 002: Add student_math_attempts and center_invite_codes tables
-- Compatible with MySQL 8.0 (AWS RDS MySQL & Local MySQL)

CREATE TABLE IF NOT EXISTS student_math_attempts (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  student_id INT NOT NULL,
  grade TINYINT NOT NULL,
  unit_id VARCHAR(32) NOT NULL,
  mode ENUM('mcq', 'formula', 'unit_test', 'grade_test') NOT NULL,
  score DECIMAL(4,1) NOT NULL DEFAULT 0.0,
  correct_count INT NOT NULL DEFAULT 0,
  total_count INT NOT NULL DEFAULT 0,
  stars_earned INT NOT NULL DEFAULT 0,
  duration_sec INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sma_student_time (student_id, created_at DESC),
  CONSTRAINT fk_sma_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS center_invite_codes (
  code VARCHAR(40) NOT NULL PRIMARY KEY,
  label VARCHAR(120) NOT NULL DEFAULT '',
  created_by_id INT NOT NULL,
  created_by_username VARCHAR(50) NOT NULL,
  max_uses INT NOT NULL DEFAULT 5,
  used_count INT NOT NULL DEFAULT 0,
  expires_at DATETIME NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_cic_active (is_active, expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO schema_migrations (version, description)
VALUES ('002', 'Add student_math_attempts and center_invite_codes tables');
