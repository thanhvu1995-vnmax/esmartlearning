# Triển Khai `esmartlearning` Lên AWS Cloud (EC2 Ubuntu + MySQL 8.0 + Docker)

> **Lưu ý kiến trúc Production:** Máy chủ EC2 hiện có ứng dụng **Pokermon** (`pokermon-nginx` giữ cổng `80`/`443` và `pokermon-app` ở cổng nội bộ `3000`). Ứng dụng mới **`esmartlearning`** chạy song song qua Docker Compose tách biệt (`esmartlearning-app` trên loopback `127.0.0.1:3001->3000`) và dùng chung `pokermon-nginx` theo **subdomain Virtual Host** qua mạng Docker `shared-proxy-net`.

## Tài Liệu & Cấu Hình Triển Khai Chính Thức

1. **[Hướng dẫn Triển khai Production (GitHub + AWS EC2 + Co-host Pokermon)](./docs/PRODUCTION_DEPLOYMENT_GUIDE.md)**
   - Hướng dẫn push mã nguồn lên GitHub, tạo SSH Deploy Key riêng cho EC2.
   - Kiểm tra an toàn & backup `~/pokermon`, tạo mạng `shared-proxy-net`, build & chạy `esmartlearning-app`.
   - Cấu hình DNS subdomain, Nginx Virtual Host (hỗ trợ SSE `/api/events`), SSL Let's Encrypt, kiểm thử và bảo mật.
2. **[Hướng dẫn Migrate Cơ sở dữ liệu MySQL 8.0](./docs/MYSQL_MIGRATION_GUIDE.md)**
   - Sơ đồ ERD 7 bảng + `schema_migrations`, cấu hình AWS RDS MySQL 8.0 (khuyên dùng) hoặc Docker MySQL (`--profile local-mysql`).
   - Chạy schema baseline (`db/migrations/001_initial_schema.sql`), migrate dữ liệu từ JSON sang MySQL (`npm run db:migrate:json`).
   - Backup tự động (`mysqldump`), khôi phục (rollback) và truy vấn SQL kiểm tra tính toàn vẹn.
3. **File cấu hình đi kèm:**
   - [docker-compose.prod.yml](./docker-compose.prod.yml) — Docker Compose chuẩn Production cho `esmartlearning-app` (và tùy chọn `esmartlearning-mysql`).
   - [nginx/esmartlearning.conf](./nginx/esmartlearning.conf) — Virtual Host mẫu cho `pokermon-nginx` với `resolver 127.0.0.11` và SSE proxy.
   - [.env.example](./.env.example) — Mẫu biến môi trường (bao gồm `HOST_PORT=3001` và cấu hình MySQL).

## Lệnh Kiểm Nhanh Cục Bộ / Trên EC2

```bash
# Kiểm tra script migrate JSON (chỉ đọc, không ghi DB)
node db/migrate-json-to-mysql.js --dry-run

# Chạy Production trên EC2 (kèm AWS RDS trong .env)
docker compose -f docker-compose.prod.yml up -d --build

# Hoặc chạy kèm MySQL 8.0 container trên EC2
docker compose -f docker-compose.prod.yml --profile local-mysql up -d --build

# Kiểm tra healthcheck
curl -s http://127.0.0.1:3001/health
```
