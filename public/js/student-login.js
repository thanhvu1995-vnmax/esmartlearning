(function () {
  "use strict";

  const AUTH = window.IGEM_PRACTICE_AUTH;
  const AVATARS = ["🐯", "🐼", "🦊", "🐰", "🦁", "🐸", "🦄", "🐧"];
  const params = new URLSearchParams(window.location.search);
  const initialRoom = (params.get("room") || "ESMART-S1").toUpperCase();

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const state = {
    user: null,
    recentAccounts: [],
    authTab: "login",
    authAvatar: "🐼",
    authError: "",
    roomError: "",
    roomCode: initialRoom,
    backendMode: "server",
  };

  function render() {
    const root = document.getElementById("student-portal-root");
    if (!root) return;

    if (!state.user) {
      const isReg = state.authTab === "register";
      root.innerHTML = `
        <div class="auth-screen" style="min-height:calc(100vh - 64px);">
          <div class="auth-card">
            <div class="auth-header">
              <span class="role-badge practice">🎒 ESmart-Learning · HỌC SINH</span>
              <h1 class="auth-title">Đăng nhập Học sinh</h1>
              <p class="auth-sub">Đăng nhập 1 lần để <strong>Vào lớp học ngay</strong> cùng thầy/cô và làm <strong>Bài tập về nhà</strong> (1.000 từ vựng + biểu đồ hàng ngày).</p>
            </div>

            <div class="auth-mode-tabs" role="tablist">
              <button type="button" data-act="auth-tab" data-tab="login" class="auth-tab-btn ${!isReg ? "is-active" : ""}">Đăng nhập</button>
              <button type="button" data-act="auth-tab" data-tab="register" class="auth-tab-btn ${isReg ? "is-active" : ""}">Tạo tài khoản mới</button>
            </div>

            <form id="student-portal-auth-form" class="form-stack" style="border-top:none;padding-top:0;">
              <div>
                <label for="sp-username" class="field-label">Tên đăng nhập học sinh</label>
                <input id="sp-username" type="text" class="text-input" value="${!isReg ? "demo" : ""}" placeholder="Ví dụ: beminh" required minlength="3" maxlength="24" />
              </div>
              ${
                isReg
                  ? `<div>
                      <label for="sp-displayname" class="field-label">Tên hiển thị của em</label>
                      <input id="sp-displayname" type="text" class="text-input" placeholder="Ví dụ: Bé Minh" maxlength="40" required />
                    </div>
                    <div>
                      <span class="field-label">Chọn linh vật đại diện</span>
                      <div class="avatar-picker">
                        ${AVATARS.map((av) => `<button type="button" data-act="pick-avatar" data-av="${av}" class="avatar-opt ${state.authAvatar === av ? "is-picked" : ""}">${av}</button>`).join("")}
                      </div>
                    </div>`
                  : ""
              }
              <div>
                ${
                  isReg
                    ? `<label for="sp-pin" class="field-label">Mã PIN / Mật khẩu (tối thiểu 12 ký tự)</label>
                       <input id="sp-pin" type="password" class="text-input" value="" placeholder="Tối thiểu 12 ký tự (Chữ hoa, thường &amp; ký tự đặc biệt)..." required minlength="12" maxlength="128" />
                       <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Yêu cầu: tối thiểu 12 ký tự, gồm chữ hoa (A–Z), chữ thường (a–z) và ít nhất 1 ký tự đặc biệt (!@#$%^&amp;*...).</div>`
                    : `<label for="sp-pin" class="field-label">Mã PIN / Mật khẩu (Demo: <code>1234</code>)</label>
                       <input id="sp-pin" type="password" class="text-input" value="1234" placeholder="Nhập mã PIN / mật khẩu..." required maxlength="128" />`
                }
              </div>
              <div class="form-error" role="alert">${esc(state.authError)}</div>
              <button type="submit" class="btn btn-coral" style="min-height:44px;">${isReg ? "Đăng ký &amp; Mở Cổng Học sinh ➔" : "Đăng nhập Học sinh ➔"}</button>
              ${!isReg ? `<button type="button" data-act="quick-demo" class="btn btn-green" style="min-height:42px;">🚀 Dùng nhanh tài khoản mẫu (demo / 1234)</button>` : ""}
            </form>

            ${
              state.recentAccounts.length
                ? `<div class="recent-accounts-box">
                    <div style="font-size:12px;font-weight:700;color:var(--ink-muted);">Tài khoản đã tạo:</div>
                    <div class="recent-chips">
                      ${state.recentAccounts
                        .map((acc) => `<button type="button" data-act="fill-user" data-uname="${esc(acc.username)}" class="recent-chip">${esc(acc.avatar)} ${esc(acc.displayName)} (${esc(acc.username)})</button>`)
                        .join("")}
                    </div>
                  </div>`
                : ""
            }
          </div>
        </div>
      `;
      return;
    }

    // Logged-in: Merged Student Hub ("Vào lớp học ngay" + "Bài tập về nhà")
    const todayKey = AUTH.toDateKey();
    const today = state.user.daily?.[todayKey] || { learned: 0, reviewed: 0 };
    const totalLearned = state.user.stats?.totalLearned || 0;
    const totalStars = state.user.stats?.totalStars || 0;
    const dailyGoal = state.user.dailyGoal || 15;
    const todayTotal = (today.learned || 0) + (today.reviewed || 0);
    const goalPct = Math.min(100, Math.round((todayTotal / dailyGoal) * 100));

    root.innerHTML = `
      <div class="portal-wrap" style="max-width:1060px;">
        <header class="portal-header">
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            <div style="width:54px;height:54px;border-radius:14px;background:var(--sky-soft);border:2px solid var(--sky);display:flex;align-items:center;justify-content:center;font-size:30px;">
              ${esc(state.user.avatar || "🐯")}
            </div>
            <div>
              <span class="brand-eyebrow">ESmart-Learning · CỔNG HỌC SINH</span>
              <h1 class="portal-h1" style="font-size:clamp(20px,3vw,26px);">Xin chào, ${esc(state.user.displayName)}!</h1>
              <p class="portal-sub">Chọn <strong>Vào lớp học ngay</strong> để học trực tiếp với thầy/cô hoặc làm <strong>Bài tập về nhà</strong>.</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="meta-chip" style="background:var(--yellow-soft);border-color:var(--yellow);color:#854D0E;">⭐ ${totalStars} Sao</span>
            <span class="meta-chip">Hôm nay: ${today.learned || 0} mới · ${today.reviewed || 0} ôn</span>
            <button type="button" data-act="logout" class="btn btn-outline btn-sm">Đăng xuất / Đổi tài khoản</button>
          </div>
        </header>

        <section class="portal-roles-grid cols-3" aria-label="Menu chức năng Học sinh">
          <!-- Merged Menu 1: Vào lớp học ngay -->
          <article class="role-card">
            <div>
              <div class="role-card-head">
                <span class="role-badge student">LỚP HỌC TRỰC TUYẾN</span>
              </div>
              <h2 class="role-title">🏫 Vào Lớp Học Ngay</h2>
              <p class="role-desc">Kết nối trực tiếp tới màn hình trình chiếu của Giảng viên theo thời gian thực.</p>
              <ul class="role-features" style="margin-top:12px;">
                <li>Tự động sử dụng tên của em: <strong>${esc(state.user.displayName)}</strong></li>
                <li>Đồng bộ chính xác slide thầy/cô đang giảng</li>
                <li>Có nút <strong>Giơ tay ✋</strong> tương tác tức thời với lớp</li>
              </ul>
            </div>

            <form id="merged-join-class-form" class="form-stack">
              <div>
                <label for="merged-room-code" class="field-label">Mã phòng học (mặc định: <code>ESMART-S1</code>)</label>
                <input id="merged-room-code" type="text" class="text-input" value="${esc(state.roomCode)}" required />
              </div>
              <div class="form-error" role="alert">${esc(state.roomError)}</div>
              <button type="submit" class="btn btn-coral" style="min-height:44px;">Vào lớp học ngay ➔</button>
            </form>
          </article>

          <!-- Merged Menu 2: Bài Tập Tiếng Anh -->
          <article class="role-card">
            <div>
              <div class="role-card-head">
                <span class="role-badge practice">TỰ ÔN TẠI NHÀ · 2.000 TỪ VỰNG</span>
              </div>
              <h2 class="role-title">🇬🇧 Bài Tập Tiếng Anh</h2>
              <p class="role-desc">Kho 20 chủ đề từ vựng (Sức khỏe, Âm nhạc, Giáo dục, Văn hóa &amp; Xã hội, Địa lý, Sinh học, Công nghệ thông tin, Ẩm thực, Môi trường, Vũ trụ...).</p>
              <ul class="role-features" style="margin-top:12px;">
                <li>Đã học tích lũy: <strong>${totalLearned} / 2.000 từ</strong></li>
                <li>Mục tiêu hôm nay: <strong>${todayTotal} / ${dailyGoal} từ</strong> (${goalPct}%)</li>
                <li>Popup học tập tối giản cho điện thoại, Flashcard đố vui &amp; Điền từ</li>
              </ul>
              <div class="topic-progress-bar" style="margin-top:10px;">
                <div class="topic-progress-fill" style="width:${goalPct}%;background:var(--green);"></div>
              </div>
            </div>

            <div class="form-stack">
              <div class="topic-quick-chips">
                <a href="/practice.html" class="topic-quick-chip">📚 20 Chủ đề (2.000 từ)</a>
                <a href="/practice.html?tab=stats" class="topic-quick-chip">📊 Biểu đồ &amp; Lịch sử</a>
              </div>
              <a href="/practice.html" class="btn btn-green" style="min-height:44px;">Mở Bài Tập Tiếng Anh ➔</a>
            </div>
          </article>

          <!-- Merged Menu 3: Bài Tập Toán (Lớp 1–5) -->
          <article class="role-card">
            <div>
              <div class="role-card-head">
                <span class="role-badge teacher">TOÁN TIỂU HỌC · LỚP 1–5</span>
              </div>
              <h2 class="role-title">🔢 Bài Tập Toán (Lớp 1–5)</h2>
              <p class="role-desc">23 chặng · 776 câu hỏi Toán Tiểu học dành cho trẻ 6–12 tuổi: minh họa SVG trực quan &amp; tương tác vui.</p>
              <ul class="role-features" style="margin-top:12px;">
                <li><strong>🎯 Trắc nghiệm 4 đáp án</strong> có hình minh họa &amp; giải thích</li>
                <li><strong>🧩 Điền công thức toán học</strong> chạm thẻ số dễ thao tác</li>
                <li><strong>📝 Kiểm tra bấm giờ</strong> (Chặng 10 câu · Tổng hợp 15 câu)</li>
              </ul>
            </div>

            <div class="form-stack">
              <div class="topic-quick-chips">
                <a href="/math.html" class="topic-quick-chip">🗺️ Lộ trình Lớp 1–5</a>
                <a href="/math.html?tab=tests" class="topic-quick-chip">📝 Kiểm tra Toán</a>
              </div>
              <a href="/math.html" class="btn btn-primary" style="min-height:44px;">Mở Bài Tập Toán ➔</a>
            </div>
          </article>
        </section>
      </div>
    `;
  }

  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-act]");
    if (!t) return;
    const act = t.dataset.act;

    if (act === "auth-tab") {
      state.authTab = t.dataset.tab;
      state.authError = "";
      render();
    } else if (act === "pick-avatar") {
      state.authAvatar = t.dataset.av;
      render();
    } else if (act === "fill-user") {
      const u = document.getElementById("sp-username");
      const p = document.getElementById("sp-pin");
      if (u) u.value = t.dataset.uname || "";
      if (p) {
        p.value = t.dataset.uname === "demo" ? "1234" : "";
        p.focus();
      }
    } else if (act === "quick-demo") {
      const res = await AUTH.login({ username: "demo", pin: "1234" });
      if (res.ok) {
        state.user = res.user;
        state.authError = "";
      } else {
        state.authError = res.error;
      }
      render();
    } else if (act === "logout") {
      await AUTH.logout();
      state.user = null;
      const info = await AUTH.init();
      state.recentAccounts = info.accounts || [];
      render();
    }
  });

  document.addEventListener("submit", async (e) => {
    if (e.target.id === "student-portal-auth-form") {
      e.preventDefault();
      state.authError = "";
      const username = document.getElementById("sp-username").value.trim();
      const pin = document.getElementById("sp-pin").value.trim();
      if (state.authTab === "register") {
        const displayName = document.getElementById("sp-displayname").value.trim();
        const res = await AUTH.register({ username, pin, displayName, avatar: state.authAvatar });
        if (!res.ok) {
          state.authError = res.error;
          return render();
        }
        state.user = res.user;
      } else {
        const res = await AUTH.login({ username, pin });
        if (!res.ok) {
          state.authError = res.error;
          return render();
        }
        state.user = res.user;
      }
      render();
    } else if (e.target.id === "merged-join-class-form") {
      e.preventDefault();
      state.roomError = "";
      const roomCode = document.getElementById("merged-room-code").value.trim().toUpperCase();
      state.roomCode = roomCode;
      try {
        const res = await fetch("/api/student/join", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: state.user.displayName, roomCode }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          state.roomError = data.error || "Không thể vào phòng học";
          return render();
        }
        sessionStorage.setItem("esmart_student_id", data.clientId);
        sessionStorage.setItem("esmart_student_name", data.name);
        sessionStorage.setItem("esmart_student_room", data.roomCode);
        window.location.href = `/student?room=${encodeURIComponent(data.roomCode)}`;
      } catch {
        state.roomError = "Không kết nối được tới máy chủ lớp học.";
        render();
      }
    }
  });

  async function boot() {
    const info = await AUTH.init();
    state.backendMode = info.mode;
    state.recentAccounts = info.accounts || [];
    state.user = info.user || null;
    render();
  }

  boot();
})();
