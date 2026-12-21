-- ESmart-Learning · MySQL 8.0 Schema (Compatible with AWS RDS MySQL & Local MySQL)
CREATE TABLE IF NOT EXISTS teachers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  display_name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NULL,
  password_salt VARCHAR(64) NOT NULL,
  password_hash VARCHAR(128) NOT NULL,
  role VARCHAR(32) NOT NULL DEFAULT 'teacher',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  display_name VARCHAR(100) NOT NULL,
  avatar VARCHAR(16) NOT NULL DEFAULT '🐯',
  pin_salt VARCHAR(64) NOT NULL,
  pin_hash VARCHAR(128) NOT NULL,
  daily_goal INT NOT NULL DEFAULT 15,
  total_stars INT NOT NULL DEFAULT 0,
  current_streak INT NOT NULL DEFAULT 0,
  best_streak INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
  token VARCHAR(128) NOT NULL PRIMARY KEY,
  role ENUM('teacher', 'student') NOT NULL,
  user_id INT NOT NULL,
  username VARCHAR(50) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sessions_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS student_word_progress (
  student_id INT NOT NULL,
  word_id VARCHAR(120) NOT NULL,
  word VARCHAR(100) NOT NULL,
  topic VARCHAR(40) NOT NULL,
  status ENUM('mastered', 'review') NOT NULL DEFAULT 'mastered',
  first_learned_date DATE NULL,
  last_reviewed_date DATE NULL,
  review_count INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, word_id),
  CONSTRAINT fk_swp_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS student_daily_stats (
  student_id INT NOT NULL,
  stat_date DATE NOT NULL,
  learned_count INT NOT NULL DEFAULT 0,
  reviewed_count INT NOT NULL DEFAULT 0,
  stars_earned INT NOT NULL DEFAULT 0,
  exercises_count INT NOT NULL DEFAULT 0,
  learned_ids_json JSON NULL,
  reviewed_ids_json JSON NULL,
  PRIMARY KEY (student_id, stat_date),
  CONSTRAINT fk_sds_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS student_learning_history (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  student_id INT NOT NULL,
  word_id VARCHAR(120) NOT NULL,
  word VARCHAR(100) NOT NULL,
  topic VARCHAR(40) NOT NULL,
  mode VARCHAR(32) NOT NULL,
  event_type ENUM('learn', 'review', 'practice') NOT NULL DEFAULT 'practice',
  is_correct TINYINT(1) NOT NULL DEFAULT 1,
  stars_earned INT NOT NULL DEFAULT 0,
  stat_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_slh_student_time (student_id, created_at DESC),
  CONSTRAINT fk_slh_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS classroom_state (
  room_code VARCHAR(32) NOT NULL PRIMARY KEY,
  live_lesson_id INT NOT NULL DEFAULT 1,
  live_slide_idx INT NOT NULL DEFAULT 0,
  broadcast_mode VARCHAR(16) NOT NULL DEFAULT 'live',
  stars_tiger INT NOT NULL DEFAULT 0,
  stars_panda INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
