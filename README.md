# ESmart-Learning · Starter 1 Classroom & Self-Practice Web App

Ứng dụng Web giảng dạy tương tác trọn bộ **24 buổi học (Lessons 1–24)** và kho **1.000 từ vựng tự ôn luyện (10 chủ đề × 100 từ)**, tích hợp cơ sở dữ liệu **MySQL**, đồng bộ trình chiếu thời gian thực (SSE) giữa **Giảng viên** và **Học sinh**, sẵn sàng đóng gói **Docker** triển khai trên **AWS Cloud (EC2 Linux + RDS MySQL)**.

---

## 1. Tài Khoản & Cổng Đăng Nhập Riêng Biệt

| Vai trò | Đường dẫn | Thông tin mặc định | Chức năng chính |
| :--- | :--- | :--- | :--- |
| **Trang chủ Portal** | `/` | — | Giới thiệu hệ thống & điều hướng tới 2 cổng đăng nhập riêng |
| **Đăng nhập Giảng viên** | `/teacher-login` (hoặc `/teacher-login.html`) | TK: **`teacher`**<br>Mật khẩu: **`esmart2026`** | • Bảng điều khiển 24 giáo án 60 phút, 215 slide tương tác.<br>• Trình chiếu đồng bộ LIVE / FREEZE / PAUSE, đồng hồ 60', bảng sao & nhận tín hiệu giơ tay. |
| **Đăng nhập Học sinh** | `/student-login` (hoặc `/student-login.html`) | TK mẫu: **`demo`**<br>PIN: **`1234`** | • Trang đăng nhập / tạo tài khoản riêng cho học sinh.<br>• **Gộp chung 2 menu:** **Vào lớp học ngay** (mã phòng `ESMART-S1`) & **Bài tập về nhà** (1.000 từ vựng, popup di động tối giản, biểu đồ thống kê từng ngày). |

---

## 2. Cấu Hình MySQL & Chạy Cục Bộ

1. Cài dependencies:
   ```bash
   npm install
   ```
2. Tạo file `.env` từ `.env.example` và điền thông tin MySQL (local hoặc AWS RDS).
3. Khởi tạo schema & dữ liệu mẫu (ứng dụng cũng tự khởi tạo khi chạy):
   ```bash
   npm run db:init
   npm start
   ```
4. Chạy bằng Docker Compose (kèm container MySQL 8.0 cục bộ):
   ```bash
   docker compose --profile local-db up --build
   ```

---

## 3. Triển Khai AWS Cloud (EC2 Linux + RDS MySQL)
Xem hướng dẫn chi tiết từng bước tại file [DEPLOY_AWS.md](./DEPLOY_AWS.md).
