# Tài Liệu Migrate Cơ Sở Dữ Liệu MySQL 8.0 (`esmart_learning`)

Tài liệu này mô tả chi tiết cấu trúc cơ sở dữ liệu MySQL của **ESmart-Learning**, cách thiết lập MySQL 8.0 (AWS RDS hoặc Docker MySQL trên EC2), quy trình migrate lần đầu, migrate dữ liệu từ JSON fallback sang MySQL, migrate nâng cấp schema về sau, cũng như backup và khôi phục dữ liệu (rollback).

---

## 1. Tổng quan Schema MySQL `esmart_learning`

Ứng dụng sử dụng driver `mysql2/promise` (`db/mysql.js`), toàn bộ bảng dùng engine **InnoDB**, bộ mã **`utf8mb4`** (`utf8mb4_unicode_ci`) để hỗ trợ đầy đủ tiếng Việt có dấu và biểu tượng cảm xúc (emoji avatar của học sinh).

### 1.1. Sơ đồ quan hệ dữ liệu (ERD)

```mermaid
erDiagram
    students ||--o{ student_word_progress : "has progress"
    students ||--o{ student_daily_stats : "has daily stats"
    students ||--o{ student_learning_history : "has history"

    teachers {
        int id PK
        varchar username UK
        varchar display_name
        varchar email
        varchar password_salt
        varchar password_hash
        varchar role
        timestamp created_at
    }
    students {
        int id PK
        varchar username UK
        varchar display_name
        varchar avatar
        varchar pin_salt
        varchar pin_hash
        int daily_goal
        int total_stars
        int current_streak
        int best_streak
        timestamp created_at
    }
    sessions {
        varchar token PK
        enum role
        int user_id
        varchar username
        datetime expires_at
        timestamp created_at
    }
    student_word_progress {
        int student_id PK,FK
        varchar word_id PK
        varchar word
        varchar topic
        enum status
        date first_learned_date
        date last_reviewed_date
        int review_count
        timestamp updated_at
    }
    student_daily_stats {
        int student_id PK,FK
        date stat_date PK
        int learned_count
        int reviewed_count
        int stars_earned
        int exercises_count
        json learned_ids_json
        json reviewed_ids_json
    }
    student_learning_history {
        varchar id PK
        int student_id FK
        varchar word_id
        varchar word
        varchar topic
        varchar mode
        enum event_type
        tinyint is_correct
        int stars_earned
        date stat_date
        timestamp created_at
    }
    classroom_state {
        varchar room_code PK
        int live_lesson_id
        int live_slide_idx
        varchar broadcast_mode
        int stars_tiger
        int stars_panda
        timestamp updated_at
    }
    schema_migrations {
        varchar version PK
        varchar description
        timestamp applied_at
    }
```

### 1.2. Chi tiết 7 bảng nghiệp vụ + bảng theo dõi migration

| Tên bảng | Mục đích | Khóa chính & Ràng buộc |
| :--- | :--- | :--- |
| `teachers` | Tài khoản giảng viên (`scrypt` salt + hash) | `PK(id)`, `UNIQUE(username)` |
| `students` | Tài khoản học sinh, mục tiêu ngày, tổng sao, streak | `PK(id)`, `UNIQUE(username)` |
| `sessions` | Token phiên đăng nhập giảng viên & học sinh (hạn 30 ngày) | `PK(token)`, `INDEX idx_sessions_expires(expires_at)` |
| `student_word_progress` | Tiến độ từng từ vựng (`mastered` / `review`) theo học sinh | `PK(student_id, word_id)`, `FK -> students(id) ON DELETE CASCADE` |
| `student_daily_stats` | Thống kê học tập theo ngày + mảng JSON ID từ đã học/ôn | `PK(student_id, stat_date)`, `FK -> students(id) ON DELETE CASCADE` |
| `student_learning_history` | Nhật ký từng lượt luyện tập (`learn` / `review` / `practice`) | `PK(id)`, `INDEX idx_slh_student_time(student_id, created_at DESC)`, `FK -> students(id) ON DELETE CASCADE` |
| `classroom_state` | Trạng thái bài giảng/slide/sao đội Hổ & Gấu Trúc theo mã phòng | `PK(room_code)` |
| `schema_migrations` | Theo dõi phiên bản SQL migration đã chạy | `PK(version)` |

---

## 2. Lựa chọn & Thiết lập Hạ tầng MySQL 8.0

| Tiêu chí | Option A: AWS RDS MySQL 8.0 (Khuyên dùng) | Option B: Docker MySQL 8.0 trên EC2 (Tiết kiệm) |
| :--- | :--- | :--- |
| **Chi phí** | Tính phí theo giờ RDS (có gói Free Tier năm đầu) | 0đ thêm ngoài chi phí EC2 hiện tại |
| **Tài nguyên EC2** | Không tốn RAM/CPU trên EC2 đang chạy Pokermon | Tốn thêm ~400–700MB RAM trên EC2 |
| **Backup & HA** | Automated Backup, Point-in-Time Recovery tích hợp sẵn | Phải tự cấu hình `mysqldump` + cron trên EC2 |
| **Bảo mật mạng** | Private VPC + Security Group + SSL `rds-global-bundle.pem` | Bind `127.0.0.1:3306` + mạng Docker nội bộ |

### 2.1. Option A — Thiết lập AWS RDS MySQL 8.0
1. Vào **AWS Console → RDS → Create database**:
   - Creation method: **Standard create**, Engine: **MySQL 8.0.x**.
   - DB instance identifier: `esmart-learning-db`.
   - Master username: `admin`, Master password: `<MASTER_PASSWORD>`.
   - Connectivity: Đặt cùng **VPC** với EC2, Public access: **No**.
   - Additional configuration → Initial database name: `esmart_learning`.
   - Backup retention period: tối thiểu **7 days**.
2. Cấu hình **Security Group cho RDS**:
   - Inbound rule: Type `MySQL/Aurora (3306)`, Source = **Security Group của EC2** (không mở `0.0.0.0/0`).
3. Kiểm tra Parameter Group đảm bảo `character_set_server = utf8mb4` và `collation_server = utf8mb4_unicode_ci`.
4. **Chứng chỉ SSL:** `Dockerfile` đã tự động tải `/app/certs/rds-global-bundle.pem`. Trong `.env` đặt `DB_SSL=true`, `DB_SSL_CA=/app/certs/rds-global-bundle.pem`, `DB_SSL_REJECT_UNAUTHORIZED=true`.
5. **Tạo tài khoản ứng dụng riêng (Least Privilege) thay vì dùng user `admin`:**
   ```sql
   CREATE USER 'esmart_app'@'%' IDENTIFIED BY '<STRONG_APP_PASSWORD>';
   GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES
     ON esmart_learning.* TO 'esmart_app'@'%';
   FLUSH PRIVILEGES;
   ```
   *(Lưu ý: Quyền `CREATE, ALTER, INDEX` giúp `db/init-db.js` hoặc migration chạy được; nếu muốn siết chặt hơn nữa sau khi migrate xong, có thể thu hồi `CREATE, ALTER` trên user runtime).*

### 2.2. Option B — Thiết lập Docker MySQL 8.0 trên EC2
File `docker-compose.prod.yml` đã định nghĩa sẵn service `esmartlearning-mysql` với profile `local-mysql` (chỉ lắng nghe `127.0.0.1:3306` và mạng `esmartlearning-internal`, tự mount `./db/schema.sql` lần khởi tạo đầu tiên):

1. Điền biến môi trường trong `~/esmartlearning/.env`:
   ```env
   DB_HOST=esmartlearning-mysql
   DB_PORT=3306
   DB_NAME=esmart_learning
   DB_USER=esmart_user
   DB_PASSWORD=<STRONG_DB_PASSWORD>
   MYSQL_ROOT_PASSWORD=<STRONG_ROOT_PASSWORD>
   DB_SSL=false
   STRICT_DB=true
   DB_FALLBACK_JSON=false
   ```
2. Khởi chạy MySQL container:
   ```bash
   cd ~/esmartlearning
   docker compose -f docker-compose.prod.yml --profile local-mysql up -d esmartlearning-mysql
   docker ps --filter name=esmartlearning-mysql
   ```

---

## 3. Quy trình Migrate Schema Lần đầu (Fresh Migration)

Có 2 cách chạy schema lần đầu (đều an toàn và idempotent nhờ `CREATE TABLE IF NOT EXISTS`):

### Cách 1: Chạy trực tiếp file SQL baseline (Khuyên dùng cho Production)
File `db/migrations/001_initial_schema.sql` tạo cả bảng `schema_migrations`, 7 bảng nghiệp vụ, và ghi nhận phiên bản `001`.

- **Trên AWS RDS (từ EC2 có cài `mysql-client` hoặc chạy qua Docker client):**
  ```bash
  # Cài mysql-client trên Ubuntu nếu chưa có:
  sudo apt-get update && sudo apt-get install -y mysql-client

  # Chạy baseline migration lên RDS (kèm SSL):
  mysql -h <endpoint-rds>.rds.amazonaws.com -P 3306 -u admin -p \
    --ssl-mode=REQUIRED esmart_learning < ~/esmartlearning/db/migrations/001_initial_schema.sql
  ```
- **Trên Docker MySQL (`esmartlearning-mysql`):**
  ```bash
  docker exec -i esmartlearning-mysql mysql -u root -p"<MYSQL_ROOT_PASSWORD>" esmart_learning \
    < ~/esmartlearning/db/migrations/001_initial_schema.sql
  ```

### Cách 2: Khởi tạo Schema + Dữ liệu mẫu qua Node.js CLI
Lệnh `npm run db:init` (gọi `db/init-db.js` → `db/mysql.js`) sẽ tạo đủ 7 bảng, đồng thời tự seed tài khoản giảng viên mặc định (`DEFAULT_TEACHER_USER` / `TEACHER_PIN`), học sinh mẫu `demo` (PIN `1234`) và trạng thái phòng `ROOM_CODE`:

```bash
# Chạy bên trong container esmartlearning-app:
docker exec -it esmartlearning-app npm run db:init
```

> **Lưu ý:** Nếu chỉ muốn tạo bảng trống (không tạo học sinh mẫu `demo`), hãy chạy **Cách 1** và chủ động tạo tài khoản giảng viên thông qua trang `/teacher-login` (hoặc insert trực tiếp). Tuy nhiên lưu ý khi khởi động `server.js`, hàm `dbStore.init()` vẫn gọi `testConnection()` → `initSchema()` trong `db/mysql.js` (sẽ tự seed `teacher` và `demo` nếu chưa tồn tại).

---

## 4. Quy trình Migrate Dữ liệu từ JSON Fallback sang MySQL

Khi ứng dụng từng chạy ở chế độ fallback JSON (local hoặc dev), dữ liệu được lưu tại:
- `data/teachers-fallback.json` (tài khoản giảng viên)
- `data/practice-store.json` (tài khoản học sinh, tiến độ từ vựng, thống kê ngày, lịch sử luyện tập)

Script `db/migrate-json-to-mysql.js` thực hiện đọc 2 file này và đẩy vào MySQL **trong một Transaction** với cơ chế **idempotent upsert** (chạy lại nhiều lần không tạo bản ghi trùng lặp).

### Các bước thực hiện:

1. **Đưa 2 file JSON (nếu có dữ liệu thật cần giữ) lên EC2:**
   ```powershell
   # Chạy từ Windows PowerShell:
   scp -i C:\path\to\ec2-key.pem `
     .\data\teachers-fallback.json .\data\practice-store.json `
     ubuntu@<EC2_PUBLIC_IP>:~/esmartlearning/data/
   ```
   *(Nếu dùng container `esmartlearning-app`, copy thêm vào container hoặc mount tạm thư mục `./data` khi chạy migrate).*

2. **Chạy thử (`--dry-run`) để kiểm tra số lượng bản ghi trước khi ghi vào DB:**
   ```bash
   # Nếu chạy trực tiếp trên host (cần có Node + node_modules + .env trỏ đúng DB):
   node db/migrate-json-to-mysql.js --dry-run

   # Hoặc copy file vào container đang chạy rồi dry-run:
   docker cp ~/esmartlearning/data/teachers-fallback.json esmartlearning-app:/app/data/
   docker cp ~/esmartlearning/data/practice-store.json esmartlearning-app:/app/data/
   docker exec -it esmartlearning-app node db/migrate-json-to-mysql.js --dry-run
   ```

3. **Chạy Migrate chính thức vào MySQL:**
   ```bash
   docker exec -it esmartlearning-app npm run db:migrate:json
   ```
   Kết quả mẫu thành công:
   ```text
   [ESmart-Learning] Migrate JSON -> MySQL hoàn tất: { teachers: 1, students: 1, wordProgress: 24, dailyStats: 7, history: 44 }
   ```

4. **Khóa chế độ MySQL Production & dọn file JSON tạm:**
   - Kiểm tra `.env` trên EC2 đã đặt:
     ```env
     STRICT_DB=true
     DB_FALLBACK_JSON=false
     ```
   - Khởi động lại container để áp dụng cấu hình:
     ```bash
     docker compose -f docker-compose.prod.yml up -d --force-recreate esmartlearning-app
     ```
   - Di chuyển 2 file JSON ra khỏi thư mục chạy (`~/backups/`) sau khi đã kiểm chứng dữ liệu trong MySQL.

---

## 5. Quy trình Migrate Schema cho các Phiên bản sau

Khi phát triển tính năng mới cần thay đổi bảng/cột trên Production, tuân thủ quy trình 5 bước sau:

1. **Đánh số file migration tăng dần:** `db/migrations/002_<mo_ta_ngan>.sql`, `003_...`.
   - Cuối mỗi file luôn ghi nhận vào bảng `schema_migrations`:
     ```sql
     INSERT INTO schema_migrations (version, description)
     VALUES ('002', 'Add example column to students');
     ```
2. **Áp dụng mô hình Expand-and-Contract (hạn chế downtime):**
   - Thêm cột mới dưới dạng `NULL` hoặc có `DEFAULT` trước khi deploy code đọc/ghi cột mới.
   - Không chạy `DROP COLUMN` hoặc `RENAME` ngay khi container code cũ vẫn đang phục vụ request.
3. **Kiểm thử trên local/staging Docker trước** bằng bản dump ẩn danh từ production.
4. **Bắt buộc backup DB** trước khi chạy migration trên Production (xem Mục 6).
5. **Chạy file SQL migration + xác nhận trong `schema_migrations`**, sau đó mới deploy code app mới.

---

## 6. Backup Tự động, Restore, Rollback & Kiểm tra sau Migrate

### 6.1. Lệnh Backup thủ công (trước mỗi lần deploy/migrate)

- **Backup AWS RDS MySQL:**
  ```bash
  mkdir -p ~/backups/mysql
  mysqldump -h <endpoint-rds>.rds.amazonaws.com -P 3306 -u admin -p \
    --ssl-mode=REQUIRED \
    --single-transaction --routines --triggers --set-gtid-purged=OFF \
    esmart_learning | gzip > ~/backups/mysql/esmart_learning_$(date +%F_%H%M%S).sql.gz
  ```

- **Backup Docker MySQL (`esmartlearning-mysql`):**
  ```bash
  mkdir -p ~/backups/mysql
  docker exec esmartlearning-mysql mysqldump -u root -p"<MYSQL_ROOT_PASSWORD>" \
    --single-transaction --routines --triggers --set-gtid-purged=OFF \
    esmart_learning | gzip > ~/backups/mysql/esmart_learning_$(date +%F_%H%M%S).sql.gz
  ```

### 6.2. Thiết lập Backup tự động hàng ngày trên EC2 (Cronjob 02:00 sáng, giữ 14 ngày)
*(Dành cho Option B Docker MySQL, hoặc dùng thêm để lưu bản dump RDS ra S3/EC2).*

1. Tạo file thông số đăng nhập riêng cho backup (tránh lộ mật khẩu trên dòng lệnh `ps`):
   ```bash
   cat <<'EOF' > ~/.my-esmart-backup.cnf
   [client]
   user=root
   password=<MYSQL_ROOT_PASSWORD>
   EOF
   chmod 600 ~/.my-esmart-backup.cnf
   ```

2. Tạo script `/usr/local/bin/backup-esmartlearning-db.sh`:
   ```bash
   sudo tee /usr/local/bin/backup-esmartlearning-db.sh >/dev/null <<'EOF'
   #!/usr/bin/env bash
   set -euo pipefail
   BACKUP_DIR="/home/ubuntu/backups/mysql"
   mkdir -p "$BACKUP_DIR"
   OUT_FILE="$BACKUP_DIR/esmart_learning_$(date +%F_%H%M%S).sql.gz"

   docker cp /home/ubuntu/.my-esmart-backup.cnf esmartlearning-mysql:/tmp/.my.cnf
   docker exec esmartlearning-mysql mysqldump --defaults-extra-file=/tmp/.my.cnf \
     --single-transaction --routines --triggers --set-gtid-purged=OFF \
     esmart_learning | gzip > "$OUT_FILE"
   docker exec esmartlearning-mysql rm -f /tmp/.my.cnf

   # Giữ bản backup trong 14 ngày gần nhất
   find "$BACKUP_DIR" -name "esmart_learning_*.sql.gz" -mtime +14 -delete

   # (Tuỳ chọn) Đẩy lên AWS S3 nếu EC2 có IAM Role quyền s3:PutObject:
   # aws s3 cp "$OUT_FILE" s3://<your-backup-bucket>/esmartlearning/mysql/
   EOF
   sudo chmod +x /usr/local/bin/backup-esmartlearning-db.sh
   ```

3. Cài đặt crontab chạy lúc `02:00` mỗi ngày:
   ```bash
   crontab -e
   # Thêm dòng:
   0 2 * * * /usr/local/bin/backup-esmartlearning-db.sh >> /home/ubuntu/backups/mysql/backup.log 2>&1
   ```

### 6.3. Restore / Rollback Database khi gặp sự cố
1. Tạm dừng `esmartlearning-app` để tránh ghi đè dữ liệu trong lúc restore:
   ```bash
   cd ~/esmartlearning
   docker compose -f docker-compose.prod.yml stop esmartlearning-app
   ```
2. Khôi phục từ file `.sql.gz` trước thời điểm lỗi:
   - **Với AWS RDS:**
     ```bash
     gunzip -c ~/backups/mysql/<TEN_FILE_BACKUP>.sql.gz | \
       mysql -h <endpoint-rds>.rds.amazonaws.com -P 3306 -u admin -p --ssl-mode=REQUIRED esmart_learning
     ```
   - **Với Docker MySQL:**
     ```bash
     gunzip -c ~/backups/mysql/<TEN_FILE_BACKUP>.sql.gz | \
       docker exec -i esmartlearning-mysql mysql -u root -p"<MYSQL_ROOT_PASSWORD>" esmart_learning
     ```
3. Khởi động lại `esmartlearning-app` và kiểm tra `/health`:
   ```bash
   docker compose -f docker-compose.prod.yml start esmartlearning-app
   curl -s http://127.0.0.1:3001/health
   ```

### 6.4. Truy vấn SQL kiểm tra tính toàn vẹn sau Migration
Chạy các câu lệnh SQL sau để xác nhận toàn bộ bảng, bảng mã, số dòng và khóa ngoại đều hợp lệ:

```sql
USE esmart_learning;

-- 1. Kiểm tra danh sách bảng & bộ mã utf8mb4_unicode_ci
SELECT TABLE_NAME, ENGINE, TABLE_COLLATION, TABLE_ROWS
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'esmart_learning'
ORDER BY TABLE_NAME;

-- 2. Kiểm tra lịch sử migration
SELECT * FROM schema_migrations ORDER BY applied_at DESC;

-- 3. Kiểm tra chính xác số bản ghi từng bảng
SELECT 'teachers' AS tbl, COUNT(*) AS total FROM teachers
UNION ALL SELECT 'students', COUNT(*) FROM students
UNION ALL SELECT 'sessions', COUNT(*) FROM sessions
UNION ALL SELECT 'student_word_progress', COUNT(*) FROM student_word_progress
UNION ALL SELECT 'student_daily_stats', COUNT(*) FROM student_daily_stats
UNION ALL SELECT 'student_learning_history', COUNT(*) FROM student_learning_history
UNION ALL SELECT 'classroom_state', COUNT(*) FROM classroom_state;

-- 4. Kiểm tra không có dữ liệu mồ côi (orphan rows) trên các bảng con
SELECT COUNT(*) AS orphan_words
FROM student_word_progress p LEFT JOIN students s ON p.student_id = s.id WHERE s.id IS NULL;
SELECT COUNT(*) AS orphan_daily
FROM student_daily_stats d LEFT JOIN students s ON d.student_id = s.id WHERE s.id IS NULL;
SELECT COUNT(*) AS orphan_history
FROM student_learning_history h LEFT JOIN students s ON h.student_id = s.id WHERE s.id IS NULL;
```
