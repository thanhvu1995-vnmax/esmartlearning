# Tài Liệu Triển Khai Production: `esmartlearning` (GitHub + AWS EC2 + Co-host với Pokermon)

Tài liệu này hướng dẫn từng bước đưa ứng dụng **ESmart-Learning** (`esmartlearning`) lên môi trường **Production** từ máy cá nhân (Windows) lên GitHub và triển khai trên **AWS EC2 Ubuntu** đang chạy sẵn ứng dụng **Pokermon** trên cổng **80** và **443** mà **không gây gián đoạn** hệ thống hiện tại.

---

## 0. Tổng quan Kiến trúc & Phân tích Hiện trạng EC2

### 0.1. Hiện trạng máy chủ EC2 (theo ảnh kiểm tra hệ thống)
- **Host**: Ubuntu EC2 (`ubuntu@ip-172-31-0-144`), ứng dụng hiện hữu tại `~/pokermon`.
- **Cổng 80 & 443**: Đang được `docker-proxy` giữ toàn bộ IPv4 (`0.0.0.0:80`, `0.0.0.0:443`) và IPv6 (`[::]:80`, `[::]:443`), trỏ vào container **`pokermon-nginx`** (`nginx:alpine`).
- **Backend Pokermon**: Container **`pokermon-app`** chạy nội bộ ở cổng `3000/tcp` (không publish trực tiếp ra ngoài).

### 0.2. Thiết kế chạy chung (`Pokermon` + `esmartlearning`) không xung đột
Vì `pokermon-nginx` đang độc quyền cổng `80` và `443` trên host EC2, ta **không** mở thêm Nginx khác chiếm cổng `80/443`, mà biến `pokermon-nginx` thành Reverse Proxy dùng chung qua một mạng Docker cầu nối (`shared-proxy-net`), phân luồng theo **tên miền (Virtual Host / Subdomain)**.

> **Tại sao bắt buộc dùng Subdomain (`esmartlearning.<your-domain>`) thay vì Subpath (`/esmartlearning`)?**
> - Toàn bộ giao diện frontend trong `public/` dùng đường dẫn gốc tuyệt đối (`/css/styles.css`, `/js/portal.js`, `/api/...`, `/teacher-login.html`, `/student-login.html`).
> - Cookie phiên đăng nhập (`esmart_teacher_token`, `esmart_student_token`) trong `server.js` đặt `Path=/`.
> - Dùng subdomain riêng giúp chạy nguyên bản 100% mã nguồn mà không phải sửa đường dẫn hay cookie, đồng thời tách biệt hoàn toàn session/cookie với Pokermon.

```mermaid
flowchart TD
    Internet["Internet Users (HTTP 80 / HTTPS 443)"] --> Nginx["pokermon-nginx (Ports 80 & 443)"]
    Nginx -->|"Domain Pokermon"| Pokermon["pokermon-app (Internal :3000)"]
    Nginx -->|"Subdomain esmartlearning.your-domain.com"| Net["Docker Network: shared-proxy-net"]
    Net --> ESmart["esmartlearning-app (Internal :3000 / Loopback 127.0.0.1:3001)"]
    ESmart -->|"Port 3306 + SSL"| DB["MySQL 8.0 (AWS RDS hoặc esmartlearning-mysql)"]
```

### 0.3. Bảng phân bổ tài nguyên & cổng trên EC2

| Thành phần | Thư mục / Container | Cổng Host EC2 | Cổng Container | Mạng Docker |
| :--- | :--- | :--- | :--- | :--- |
| **Reverse Proxy dùng chung** | `~/pokermon` / `pokermon-nginx` | `80`, `443` (Public) | `80`, `443` | Mạng của Pokermon + `shared-proxy-net` |
| **App Pokermon (hiện hữu)** | `~/pokermon` / `pokermon-app` | Không expose | `3000` | Mạng của Pokermon |
| **App ESmart-Learning (mới)** | `~/esmartlearning` / `esmartlearning-app` | `127.0.0.1:3001` (Chỉ loopback) | `3000` | `esmartlearning-internal`, `shared-proxy-net` |
| **MySQL 8.0 (Option A - RDS)** | AWS RDS `esmart-learning-db` | Không dùng trên EC2 | `3306` (Private VPC) | Kết nối qua VPC + SSL |
| **MySQL 8.0 (Option B - Docker)** | `~/esmartlearning` / `esmartlearning-mysql` | `127.0.0.1:3306` (Chỉ loopback) | `3306` | `esmartlearning-internal` |

---

## Phần 1 — Chuẩn bị Mã nguồn & Push Code lên GitHub

### 1.1. Xác định đúng thư mục gốc dự án trên Windows
Trong workspace hiện tại, thư mục mã nguồn thực tế nằm ở lớp thư mục bên trong nơi chứa `package.json`, `server.js`, `Dockerfile`:
`c:\Users\Avenger\IdeaProjects\EnglishStarter\igem-starter1-webapp\igem-starter1-webapp`

> **Lưu ý quan trọng:** Chỉ khởi tạo Git bên trong thư mục chứa `package.json` và `Dockerfile` này; **không** chạy `git init` ở thư mục cha chứa file `.zip` để tránh đẩy file nén hoặc lồng thư mục lên GitHub.

### 1.2. Checklist kiểm tra trước khi commit
Đảm bảo file `.gitignore` đã được tạo tại gốc dự án và loại trừ các thành phần nhạy cảm/tạm:
- `node_modules/`
- `.env`, `.env.local`, `.env.*.local` (chỉ giữ `.env.example`)
- `*.pem`, `*.key`, `*.zip`, `*.log`, `*.bak`
- `data/practice-store.json`, `data/teachers-fallback.json` (tránh lộ dữ liệu học sinh/giảng viên cục bộ)

### 1.3. Khởi tạo Git & Push lên GitHub (trên Windows PowerShell)

1. Mở PowerShell tại thư mục gốc dự án:
   ```powershell
   cd C:\Users\Avenger\IdeaProjects\EnglishStarter\igem-starter1-webapp\igem-starter1-webapp
   ```

2. Khởi tạo Git và kiểm tra danh sách file sẽ commit (xác nhận **không** có `node_modules` hay `.env`):
   ```powershell
   git init -b main
   git status
   ```

3. Commit lần đầu:
   ```powershell
   git add .
   git commit -m "chore: prepare esmartlearning production deployment and mysql migration"
   ```

4. Tạo một **Private Repository** mới trên GitHub (ví dụ tên repo: `esmartlearning`, **không** tích chọn tạo sẵn `README`, `.gitignore`, hay `License` để tránh xung đột lịch sử commit).

5. Gắn remote và đẩy code lên nhánh `main`:
   - **Cách A — Dùng HTTPS + Personal Access Token (PAT):**
     ```powershell
     git remote add origin https://github.com/<GITHUB_USERNAME>/esmartlearning.git
     git push -u origin main
     ```
     *(Khi Git hỏi mật khẩu, nhập GitHub Personal Access Token có quyền `repo` thay cho mật khẩu tài khoản).*
   - **Cách B — Dùng SSH (nếu máy Windows đã cấu hình SSH key trên GitHub):**
     ```powershell
     git remote add origin git@github.com:<GITHUB_USERNAME>/esmartlearning.git
     git push -u origin main
     ```

### 1.4. Tạo SSH Deploy Key riêng trên EC2 (Read-only, không đụng key của Pokermon)
Khi EC2 có nhiều repo GitHub private, nên tạo một cặp SSH key riêng cho `esmartlearning` để không ảnh hưởng key hiện có của `~/pokermon`:

1. SSH vào EC2 và tạo Deploy Key mới:
   ```bash
   ssh-keygen -t ed25519 -C "ec2-esmartlearning-deploy" -f ~/.ssh/id_ed25519_esmartlearning -N ""
   cat ~/.ssh/id_ed25519_esmartlearning.pub
   ```
2. Copy nội dung public key vừa in ra → vào GitHub repo **`esmartlearning` → Settings → Deploy keys → Add deploy key** → đặt tên `aws-ec2-esmartlearning` → **không** tích *Allow write access* (chỉ cần quyền đọc để `git pull`).
3. Thêm alias vào `~/.ssh/config` trên EC2:
   ```bash
   cat <<'EOF' >> ~/.ssh/config

   Host github-esmartlearning
     HostName github.com
     User git
     IdentityFile ~/.ssh/id_ed25519_esmartlearning
     IdentitiesOnly yes
   EOF
   chmod 600 ~/.ssh/config
   ```
   
   CHạy bash: printf '\nHost github-esmartlearning\n  HostName github.com\n  User git\n  IdentityFile ~/.ssh/id_ed25519_esmartlearning\n  IdentitiesOnly yes\n' >> ~/.ssh/config && chmod 600 ~/.ssh/config
   
4. Kiểm tra kết nối:
   ```bash
   ssh -T github-esmartlearning
   ```
   *(Kết quả hiển thị `Hi <user>/esmartlearning! You've successfully authenticated...` là thành công).*

---

## Phần 2 — Cấu hình & Triển khai `esmartlearning` trên AWS EC2

### Bước 1: Kiểm tra an toàn hệ thống & Backup Pokermon
Thực hiện các lệnh chỉ-đọc sau trên EC2 để nắm chính xác cấu hình `pokermon-nginx` trước khi chỉnh sửa:

```bash
# 1. Xem cấu hình mount volume, network và env của pokermon-nginx
docker inspect pokermon-nginx --format 'Networks: {{json .NetworkSettings.Networks}}{{"\n"}}Mounts: {{json .Mounts}}'

# 2. Xem file compose và thư mục cấu hình nginx của Pokermon
ls -la ~/pokermon
cat ~/pokermon/docker-compose.yml

# 3. Kiểm tra tài nguyên RAM và ổ đĩa còn trống
free -h
df -h
```

Kiểm tra **AWS Console → EC2 → Security Groups** gắn với instance hiện tại:
- Inbound Rules cần mở: `22` (SSH — giới hạn IP quản trị), `80` (HTTP — `0.0.0.0/0`), `443` (HTTPS — `0.0.0.0/0`).
- **Không** cần mở cổng `3001` hay `3306` ra `0.0.0.0/0`.

> **Khuyến nghị bộ nhớ (RAM):** Nếu EC2 đang dùng instance nhỏ (`t3.micro` 1GB hoặc `t3.small` 2GB RAM), hãy kiểm tra `swapon --show`. Nếu chưa có Swap, nên tạo 2GB Swap để tránh hết RAM khi `docker build`:
> ```bash
> sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
> echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
> ```

**Sao lưu cấu hình Pokermon trước khi thay đổi:**
```bash
mkdir -p ~/backups/pokermon-$(date +%F_%H%M%S)
cp ~/pokermon/docker-compose.yml ~/backups/pokermon-$(date +%F_%H%M%S)/
# Copy thêm thư mục nginx của pokermon (thay đường dẫn đúng theo kết quả docker inspect ở trên)
# Ví dụ: cp -r ~/pokermon/nginx ~/backups/pokermon-$(date +%F_%H%M%S)/
```

### Bước 2: Tạo mạng Docker dùng chung `shared-proxy-net`
Tạo mạng bridge bên ngoài để `pokermon-nginx` có thể gọi trực tiếp `http://esmartlearning-app:3000`:

```bash
docker network create shared-proxy-net
```

Kết nối `pokermon-nginx` vào mạng mới **ngay lập tức** (không làm restart container Pokermon):
```bash
docker network connect shared-proxy-net pokermon-nginx
```

Sau đó, khai báo thêm `shared-proxy-net` vào `~/pokermon/docker-compose.yml` để nếu sau này Pokermon chạy lại `docker compose up -d`, `pokermon-nginx` vẫn tự động nối vào mạng này:
```yaml
services:
  nginx: # (tên service tương ứng của pokermon-nginx trong ~/pokermon/docker-compose.yml)
    networks:
      - default
      - shared-proxy-net

networks:
  shared-proxy-net:
    external: true
```

### Bước 3: Clone mã nguồn & Cấu hình `.env` Production
```bash
cd ~
git clone git@github.com:thanhvu1995-vnmax/esmartlearning.git ~/esmartlearning

git clone git@github-esmartlearning:thanhvu1995-vnmax/esmartlearning.git ~/esmartlearning
cd ~/esmartlearning

cp .env.example .env
chmod 600 .env
nano .env
```

Điền cấu hình Production vào `~/esmartlearning/.env` (chọn **Option A** nếu dùng AWS RDS, hoặc **Option B** nếu dùng MySQL container trên EC2):

```env
PORT=3000
HOST_PORT=3001
NODE_ENV=production

ROOM_CODE=ESMART-S1
DEFAULT_TEACHER_USER=teacher
TEACHER_PIN=<THAY_BANG_MAT_KHAU_MANH_CUA_BAN>

# --- OPTION A: AWS RDS MySQL 8.0 (Khuyên dùng) ---
DB_HOST=<endpoint-rds>.rds.amazonaws.com
DB_PORT=3306
DB_NAME=esmart_learning
DB_USER=esmart_app
DB_PASSWORD=<STRONG_DB_PASSWORD>
DB_POOL_SIZE=10
DB_SSL=true
DB_SSL_CA=/app/certs/rds-global-bundle.pem
DB_SSL_REJECT_UNAUTHORIZED=true

# --- OPTION B: Nếu dùng Docker MySQL trên EC2 (bỏ comment bên dưới, comment Option A) ---
# DB_HOST=esmartlearning-mysql
# DB_PORT=3306
# DB_NAME=esmart_learning
# DB_USER=esmart_user
# DB_PASSWORD=<STRONG_DB_PASSWORD>
# MYSQL_ROOT_PASSWORD=<STRONG_ROOT_PASSWORD>
# DB_SSL=false

# Bắt buộc ở Production: từ chối chạy nếu mất kết nối MySQL
STRICT_DB=true
DB_FALLBACK_JSON=false
```

### Bước 4: Khởi tạo & Migrate Database MySQL
Thực hiện chi tiết theo tài liệu [MYSQL_MIGRATION_GUIDE.md](./MYSQL_MIGRATION_GUIDE.md). Tóm tắt nhanh:
- **Nếu dùng Option A (AWS RDS):** Đảm bảo Security Group của RDS cho phép cổng `3306` từ Security Group của EC2, sau đó chạy `db/migrations/001_initial_schema.sql` lên RDS.
- **Nếu dùng Option B (Docker MySQL trên EC2):** Khởi chạy container database trước:
  ```bash
  cd ~/esmartlearning
  docker compose -f docker-compose.prod.yml --profile local-mysql up -d esmartlearning-mysql
  docker logs -f esmartlearning-mysql
  ```
  *(Đợi log hiển thị `ready for connections` rồi bấm `Ctrl+C`)*.

### Bước 5: Build & Khởi chạy `esmartlearning-app`
```bash
cd ~/esmartlearning
docker compose -f docker-compose.prod.yml up -d --build
```

Kiểm tra container và sức khỏe ứng dụng:
```bash
docker ps
docker logs -f --tail 50 esmartlearning-app
curl -s http://127.0.0.1:3001/health
```

Kết quả chuẩn phải trả về HTTP 200 với nội dung:
```json
{
  "ok": true,
  "app": "ESmart-Learning",
  "roomCode": "ESMART-S1",
  "db": { "mode": "mysql", "connected": true }
}
```
Nếu có dữ liệu cũ cần đưa từ JSON fallback sang MySQL, chạy thêm bước migrate dữ liệu trong [MYSQL_MIGRATION_GUIDE.md](./MYSQL_MIGRATION_GUIDE.md).

### Bước 6: Cấu hình DNS, Nginx Virtual Host & SSL HTTPS

#### 6.1. Trỏ tên miền DNS
Tại nhà cung cấp DNS (Route 53, Cloudflare, Namecheap...):
- Tạo bản ghi **`A`**: Name = `esmartlearning` (tạo thành `esmartlearning.<your-domain>`) → Value = `<EC2_PUBLIC_IP>`.
- Kiểm tra DNS đã phân giải về đúng IP EC2:
  ```bash
  dig +short esmartlearning.<your-domain>
  ```

#### 6.2. Giai đoạn 1 — Cấu hình HTTP tạm để cấp chứng chỉ SSL (Certbot)
Xác định thư mục `conf.d` (hoặc `sites-enabled`) mà `pokermon-nginx` đang mount từ kết quả `docker inspect` ở Bước 1 (ví dụ `~/pokermon/nginx/conf.d/`).

1. Tạo file cấu hình tạm chỉ mở cổng 80 để Certbot xác thực tên miền:
   ```bash
   cat <<'EOF' > ~/pokermon/nginx/conf.d/esmartlearning.conf
   server {
       listen 80;
       listen [::]:80;
       server_name esmartlearning.<your-domain>;

       location /.well-known/acme-challenge/ {
           root /var/www/certbot;
       }

       location / {
           resolver 127.0.0.11 valid=30s ipv6=off;
           set $esmartlearning_upstream http://esmartlearning-app:3000;
           proxy_pass $esmartlearning_upstream;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       }
   }
   EOF
   ```
   *(Lưu ý: Kiểm tra trong `pokermon-nginx` xem thư mục webroot ACME và thư mục `/etc/letsencrypt` được mount từ đâu trên host EC2 để khớp đường dẫn).*

2. Kiểm tra cú pháp và reload `pokermon-nginx` (không làm rớt kết nối của Pokermon):
   ```bash
   docker exec pokermon-nginx nginx -t
   docker exec pokermon-nginx nginx -s reload
   ```

3. Xin chứng chỉ SSL Let's Encrypt bằng Certbot (theo đúng mount path của `pokermon-nginx`, ví dụ `~/pokermon/certbot/www` và `~/pokermon/certbot/conf`):
   ```bash
   sudo certbot certonly --webroot \
     -w ~/pokermon/certbot/www \
     --config-dir ~/pokermon/certbot/conf \
     -d esmartlearning.<your-domain> \
     --email <your-email> --agree-tos --no-eff-email
   ```
   *(Hoặc nếu dùng container certbot của Pokermon, chạy `docker compose run --rm certbot certonly ...` theo cấu hình sẵn có trong `~/pokermon/docker-compose.yml`).*

#### 6.3. Giai đoạn 2 — Kích hoạt cấu hình Production HTTPS đầy đủ (hỗ trợ SSE)
Copy file mẫu chuẩn từ repo `~/esmartlearning/nginx/esmartlearning.conf` sang thư mục `conf.d` của `pokermon-nginx` và thay tên miền thật:

```bash
sed 's/esmartlearning\.your-domain\.com/esmartlearning.<your-domain>/g' \
  ~/esmartlearning/nginx/esmartlearning.conf > ~/pokermon/nginx/conf.d/esmartlearning.conf

docker exec pokermon-nginx nginx -t
docker exec pokermon-nginx nginx -s reload
```

> **Ghi chú:** Nếu `docker exec pokermon-nginx nginx -t` báo lỗi `unknown directive "http2"` (do `pokermon-nginx` dùng image Nginx < 1.25.1), hãy xóa dòng `http2 on;` và sửa thành `listen 443 ssl http2;` và `listen [::]:443 ssl http2;`.

#### 6.4. Gia hạn SSL tự động
Đảm bảo cron hoặc systemd timer tự reload `pokermon-nginx` sau khi renew chứng chỉ:
```bash
sudo crontab -e
# Thêm dòng chạy 03:30 mỗi ngày:
30 3 * * * certbot renew --quiet --deploy-hook "docker exec pokermon-nginx nginx -s reload"
```

*(Phương án dự phòng trong tương lai: Nếu muốn tách hẳn Nginx khỏi `pokermon-nginx`, có thể cài Nginx trực tiếp trên Ubuntu host lắng nghe 80/443, đổi `pokermon-nginx` sang cổng nội bộ `127.0.0.1:8080`, và `esmartlearning-app` ở `127.0.0.1:3001`. Trong phạm vi hiện tại, dùng chung `pokermon-nginx` ít rủi ro và giữ nguyên kiến trúc Pokermon nhất).*

---

## Phần 3 — Kiểm thử Nghiệm thu (Verification Checklist)

Chạy đầy đủ các bài kiểm tra sau khi triển khai xong:

1. **Xác nhận Pokermon vẫn hoạt động bình thường:**
   ```bash
   docker ps
   curl -I https://<pokermon-domain>
   ```
2. **Xác nhận `esmartlearning` HTTPS & Database Health:**
   ```bash
   curl -s https://esmartlearning.<your-domain>/health
   ```
   Phải trả về `"ok": true` và `"mode": "mysql", "connected": true`.
3. **Kiểm tra luồng đăng nhập & lưu trữ MySQL:**
   - Truy cập `https://esmartlearning.<your-domain>/teacher-login` → đăng nhập với `DEFAULT_TEACHER_USER` / `TEACHER_PIN` đã đặt trong `.env`.
   - Truy cập `https://esmartlearning.<your-domain>/student-login` → tạo mới hoặc đăng nhập tài khoản học sinh, làm thử 1 từ vựng → khởi động lại container `docker restart esmartlearning-app` → tải lại trang kiểm tra lịch sử học và số sao vẫn còn nguyên trong MySQL.
4. **Kiểm tra đồng bộ Live Classroom (SSE):**
   - Mở 1 tab Giảng viên (`/teacher`) và 1 tab Học sinh (`/student`).
   - Kiểm tra DevTools Network trên `/api/events` phải có trạng thái `200`, giữ kết nối liên tục (`EventStream`), khi Giảng viên chuyển slide hoặc bấm *Freeze/Pause*, màn hình Học sinh cập nhật tức thì dưới 1 giây và không bị lỗi `504 Gateway Timeout` khi chờ lâu.

---

## Phần 4 — Vận hành, Cập nhật Code, Rollback & Bảo mật Production

### 4.1. Quy trình cập nhật code mới (Redeploy)
```bash
cd ~/esmartlearning
git log -n 3 --oneline          # Ghi lại commit hiện tại phòng khi cần rollback
git pull origin main
docker compose -f docker-compose.prod.yml up -d --build
curl -s http://127.0.0.1:3001/health
```

### 4.2. Quy trình Rollback khẩn cấp
- **Rollback ứng dụng:**
  ```bash
  cd ~/esmartlearning
  git checkout <COMMIT_HASH_ON_DINH_TRUOC_DO>
  docker compose -f docker-compose.prod.yml up -d --build
  ```
- **Rollback Nginx nếu cấu hình proxy gặp sự cố:**
  ```bash
  rm -f ~/pokermon/nginx/conf.d/esmartlearning.conf
  # Hoặc khôi phục từ ~/backups/pokermon-...
  docker exec pokermon-nginx nginx -t && docker exec pokermon-nginx nginx -s reload
  ```

### 4.3. Xem log & Dọn dẹp định kỳ
```bash
docker logs -f --tail 100 esmartlearning-app
docker image prune -f   # Xóa image dangling cũ sau nhiều lần build để tiết kiệm ổ đĩa
```

### 4.4. Checklist Bảo mật Production bắt buộc
1. **Đổi ngay `TEACHER_PIN` mặc định (`esmart2026`)** trong `.env` trước khi chạy thật.
   > **Cảnh báo mã nguồn quan trọng:** Trong `data/db-store.js` (hàm `registerTeacher` và `loginTeacher`), thông báo lỗi khi nhập sai mật khẩu hiện đang trả về gợi ý `(mặc định: ${defaultUser} / ${envPin})`. Trước khi mở public cho học sinh/phụ huynh bên ngoài, bạn **nên xóa phần gợi ý `envPin` trong chuỗi thông báo lỗi** của `data/db-store.js` để tránh lộ `TEACHER_PIN` ra client.
2. **Xử lý tài khoản học sinh mẫu `demo` (PIN `1234`):** Sau khi kiểm thử xong, nên xóa tài khoản `demo` trong bảng `students` (hoặc đổi `pin_salt`/`pin_hash`) nếu không muốn người lạ đăng nhập vào tài khoản mẫu.
3. **Bảo vệ cổng nội bộ:** Luôn giữ `127.0.0.1:3001:3000` và `127.0.0.1:3306:3306` trong `docker-compose.prod.yml`; mọi truy cập từ bên ngoài chỉ đi qua `pokermon-nginx` (443 HTTPS).
4. **Quyền file `.env`:** Luôn đặt `chmod 600 ~/esmartlearning/.env` và không bao giờ commit `.env` lên GitHub.
5. **Cookie `Secure` trên HTTPS:** Khi hệ thống đã chạy hoàn toàn qua HTTPS, có thể bổ sung cờ `; Secure` vào các header `Set-Cookie` trong `server.js` để cookie phiên chỉ truyền qua kênh mã hóa TLS.
