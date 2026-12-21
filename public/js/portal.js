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

  // Interactive Games Dropdown Menu
  const gamesBtn = document.getElementById("lp-games-menu-btn");
  const gamesPanel = document.getElementById("lp-games-menu-panel");
  const gamesWrap = gamesBtn ? gamesBtn.closest(".lp-games-dropdown") : null;

  if (gamesBtn && gamesPanel && gamesWrap) {
    const closeGamesMenu = () => {
      gamesPanel.classList.add("hidden");
      gamesBtn.setAttribute("aria-expanded", "false");
    };

    gamesBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = gamesPanel.classList.contains("hidden");
      if (willOpen) {
        gamesPanel.classList.remove("hidden");
        gamesBtn.setAttribute("aria-expanded", "true");
      } else {
        closeGamesMenu();
      }
    });

    document.addEventListener("click", (e) => {
      if (!gamesWrap.contains(e.target)) {
        closeGamesMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !gamesPanel.classList.contains("hidden")) {
        closeGamesMenu();
        gamesBtn.focus();
      }
    });
  }
})();
