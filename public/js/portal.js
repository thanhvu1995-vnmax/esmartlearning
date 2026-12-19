(function () {
  "use strict";

  fetch("/api/info")
    .then((r) => r.json())
    .then((info) => {
      const chip = document.getElementById("portal-room-chip");
      if (chip) chip.textContent = `Mã phòng: ${info.roomCode || "ESMART-S1"}`;
      const lanEl = document.getElementById("lan-info-text");
      if (lanEl) {
        const dbStr = info.db?.connected ? "MySQL đã kết nối" : "Chế độ cục bộ";
        lanEl.textContent = `${info.totalLessons || 24} bài học (${info.defaultLessonMinutes || 60} phút/bài) · ${dbStr}`;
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
