#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "[LỖI] Chưa cài đặt Node.js (>= 18). Vui lòng cài Node.js từ https://nodejs.org"
  exit 1
fi
echo "Đang khởi động ESmart-Learning Classroom Web App tại http://localhost:${PORT:-3000}..."
echo "Giảng viên mặc định: ${DEFAULT_TEACHER_USER:-teacher} / ${TEACHER_PIN:-esmart2026} | Mã phòng: ${ROOM_CODE:-ESMART-S1}"
node server.js
