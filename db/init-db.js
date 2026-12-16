"use strict";

const { testConnection, getDbStatus, closePool } = require("./mysql");

async function main() {
  console.log("[ESmart-Learning] Đang kết nối MySQL và khởi tạo schema...");
  const res = await testConnection();
  const status = getDbStatus();
  if (!res.connected) {
    console.error("[ESmart-Learning] Kết nối MySQL thất bại:", res.error);
    console.error("Kiểm tra biến môi trường trong .env:", status);
    process.exit(1);
  }
  console.log("[ESmart-Learning] Khởi tạo MySQL schema & dữ liệu mẫu thành công:", status);
  await closePool();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
