(function () {
  "use strict";

  fetch("/api/info")
    .then((r) => r.json())
    .then((info) => {
      const chip = document.getElementById("portal-room-chip");
      if (chip) chip.textContent = `Mã phòng: ${info.roomCode || "ESMART-S1"}`;
      const lanEl = document.getElementById("lan-info-text");
      if (lanEl) {
        const lanStr =
          info.lanUrls && info.lanUrls.length
            ? `Địa chỉ LAN cùng Wi-Fi: ${info.lanUrls.join(" · ")}`
            : "ESmart-Learning đang chạy cục bộ";
        const dbStr = info.db?.connected ? "MySQL đã kết nối" : "Chế độ cục bộ";
        lanEl.textContent = `${lanStr} · ${info.totalLessons} bài học (${info.defaultLessonMinutes} phút/bài) · ${dbStr}`;
      }
      const dlBtn = document.getElementById("portal-download-zip");
      if (dlBtn && !info.zipAvailable) {
        dlBtn.classList.add("hidden");
      }
    })
    .catch(() => {});

  fetch("/api/teacher/me")
    .then((r) => r.json())
    .then((res) => {
      if (res.authenticated) {
        const st = document.getElementById("portal-teacher-status");
        const btn = document.getElementById("btn-teacher-login-portal");
        if (st) st.textContent = `Đã đăng nhập: ${res.teacher?.displayName || res.teacher?.username || "Giảng viên"}`;
        if (btn) {
          btn.textContent = "Vào Bảng điều khiển Giảng viên ➔";
          btn.href = "/teacher";
        }
      }
    })
    .catch(() => {});

  fetch("/api/practice/auth/me")
    .then((r) => r.json())
    .then((res) => {
      if (res.authenticated && res.user) {
        const st = document.getElementById("portal-student-status");
        const btn = document.getElementById("btn-student-login-portal");
        if (st) st.textContent = `Đang đăng nhập: ${res.user.avatar || "🐯"} ${res.user.displayName}`;
        if (btn) btn.textContent = "Mở Cổng Học sinh (Lớp học & Bài tập) ➔";
      }
    })
    .catch(() => {});
})();
