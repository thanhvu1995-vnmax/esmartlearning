(function () {
  "use strict";

  const esc = window.IGEM_ESC || ((s) => String(s || ""));

  const state = {
    teacher: null,
    inviteCodes: [],
    lastCreatedCode: "",
    inviteMsg: "",
    inviteError: "",
    curriculum: null, // { courseMeta, outcomes, colFSteps, commonEnglishMap, rubric, syllabus, lessons, roomState }
    activeTab: "slides",
    viewLessonId: 1,
    viewSlideIdx: 0,
    viewSlideState: {},
    liveLessonId: 1,
    liveSlideIdx: 0,
    liveSlideState: {},
    broadcastMode: "live", // live | frozen | paused
    timer: { durationSec: 3600, remainingSec: 3600, running: false, syncedAt: Date.now() },
    showTimerToStudents: true,
    stars: { tiger: 0, panda: 0 },
    showStarsToStudents: true,
    students: [],
    rosterOpen: false,
    notesOpen: true,
    wsShowKeys: false,
    wsUnitFilter: "all",
    sse: null,
  };

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function currentEffectiveTimer() {
    const t = state.timer;
    if (!t.running || !t.syncedAt) return t.remainingSec;
    const elapsed = Math.floor((Date.now() - t.syncedAt) / 1000);
    return Math.max(0, t.remainingSec - elapsed);
  }

  function getLesson(id) {
    return (state.curriculum?.lessons || []).find((l) => l.id === Number(id)) || state.curriculum?.lessons?.[0];
  }

  // ============================================================================
  // INIT & AUTH
  // ============================================================================
  async function init() {
    const meRes = await fetch("/api/teacher/me");
    const me = await meRes.json();
    if (!me.authenticated) {
      document.getElementById("teacher-auth-gate").classList.remove("hidden");
      document.getElementById("teacher-app").classList.add("hidden");
      return;
    }
    document.getElementById("teacher-auth-gate").classList.add("hidden");
    document.getElementById("teacher-app").classList.remove("hidden");
    state.teacher = me.teacher || null;
    const isCenterAdmin = Boolean(state.teacher?.canManageInviteCodes || state.teacher?.role === "center_admin");
    const tName = document.getElementById("t-teacher-name-chip");
    if (tName && me.teacher) {
      tName.textContent = `${isCenterAdmin ? "👑" : "👩‍🏫"} ${me.teacher.displayName || me.teacher.username}`;
    }
    const invTabBtn = document.getElementById("tab-btn-invite-codes");
    if (invTabBtn) invTabBtn.classList.toggle("hidden", !isCenterAdmin);
    const rPill = document.getElementById("t-room-pill");
    if (rPill && me.roomCode) rPill.textContent = me.roomCode;
    await loadCurriculum();
    connectTeacherSSE();
  }

  async function loadCurriculum() {
    const res = await fetch("/api/teacher/curriculum");
    if (res.status === 401) {
      window.location.reload();
      return;
    }
    const data = await res.json();
    state.curriculum = data;
    applyServerSync(data.roomState, true);
    renderAll();
  }

  function applyServerSync(rs, isInitial = false) {
    if (!rs) return;
    state.broadcastMode = rs.broadcastMode || "live";
    state.liveLessonId = rs.liveLessonId || 1;
    state.liveSlideIdx = rs.liveSlideIdx || 0;
    state.liveSlideState = rs.liveSlideState || {};
    state.timer = {
      durationSec: rs.timer?.durationSec || 3600,
      remainingSec: rs.timer?.remainingSec ?? 3600,
      running: Boolean(rs.timer?.running),
      syncedAt: Date.now(),
    };
    state.showTimerToStudents = Boolean(rs.showTimerToStudents);
    state.stars = rs.stars || { tiger: 0, panda: 0 };
    state.showStarsToStudents = Boolean(rs.showStarsToStudents);
    state.students = rs.students || [];

    if (isInitial || state.broadcastMode === "live") {
      state.viewLessonId = state.liveLessonId;
      state.viewSlideIdx = state.liveSlideIdx;
      state.viewSlideState = JSON.parse(JSON.stringify(state.liveSlideState));
    }
  }

  function connectTeacherSSE() {
    if (state.sse) state.sse.close();
    const es = new EventSource("/api/events?role=teacher");
    es.addEventListener("teacher_update", (ev) => {
      try {
        const rs = JSON.parse(ev.data);
        applyServerSync(rs, false);
        updateTopbarUI();
        if (state.rosterOpen) renderRoster();
        if (state.activeTab === "slides" && state.broadcastMode === "live") {
          renderMain();
          renderSidebar();
        }
      } catch {}
    });
    state.sse = es;
  }

  async function sendBroadcast(patch) {
    try {
      const res = await fetch("/api/teacher/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        const data = await res.json();
        applyServerSync(data.state, false);
        updateTopbarUI();
      }
    } catch {}
  }

  // ============================================================================
  // TOPBAR & ROSTER
  // ============================================================================
  function updateTopbarUI() {
    const liveBtn = document.getElementById("bc-live");
    const frzBtn = document.getElementById("bc-frozen");
    const pauBtn = document.getElementById("bc-paused");
    liveBtn.className = `bc-btn ${state.broadcastMode === "live" ? "is-live" : ""}`;
    frzBtn.className = `bc-btn ${state.broadcastMode === "frozen" ? "is-frozen" : ""}`;
    pauBtn.className = `bc-btn ${state.broadcastMode === "paused" ? "is-paused" : ""}`;

    document.getElementById("t-timer-display").textContent = fmtSec(currentEffectiveTimer());
    document.getElementById("t-timer-toggle").textContent = state.timer.running ? "Tạm dừng" : "Bắt đầu";
    document.getElementById("t-show-timer-hs").checked = state.showTimerToStudents;

    document.getElementById("star-tiger").textContent = state.stars.tiger;
    document.getElementById("star-panda").textContent = state.stars.panda;

    const totalStudents = state.students.length;
    const hands = state.students.filter((s) => s.handRaised).length;
    document.getElementById("roster-count").textContent = totalStudents;
    const hb = document.getElementById("roster-hand-badge");
    if (hands > 0) {
      hb.textContent = `✋ ${hands}`;
      hb.classList.remove("hidden");
    } else {
      hb.classList.add("hidden");
    }
  }

  function renderRoster() {
    document.getElementById("roster-drawer-count").textContent = state.students.length;
    const list = document.getElementById("roster-list");
    if (!state.students.length) {
      list.innerHTML = `<div style="font-size:13px;color:var(--ink-muted);">Chưa có học sinh nào vào phòng. Hãy nhấn "Sao chép link HS" hoặc chia sẻ địa chỉ LAN cho lớp nhé!</div>`;
      return;
    }
    list.innerHTML = state.students
      .map(
        (s) => `
      <div class="student-pill ${s.handRaised ? "has-hand" : ""}">
        <span>${s.handRaised ? "✋" : "🟢"} ${esc(s.name)}</span>
        ${s.handRaised ? `<button type="button" class="btn btn-coral btn-sm" data-ack-hand="${esc(s.clientId)}">Đã gọi ✓</button>` : ""}
      </div>`
      )
      .join("");

    list.querySelectorAll("[data-ack-hand]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await fetch("/api/teacher/ack-hand", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ clientId: btn.dataset.ackHand }),
        });
      });
    });
  }

  // ============================================================================
  // SIDEBAR (24 Lessons grouped by Unit)
  // ============================================================================
  function renderSidebar() {
    const sb = document.getElementById("lesson-sidebar");
    const shell = document.getElementById("teacher-shell");
    if (state.activeTab !== "slides" && state.activeTab !== "plans") {
      sb.classList.add("hidden");
      shell.classList.add("no-sidebar");
      return;
    }
    sb.classList.remove("hidden");
    shell.classList.remove("no-sidebar");

    const lessons = state.curriculum?.lessons || [];
    const groups = [];
    const map = new Map();
    for (const l of lessons) {
      if (!map.has(l.unitGroup)) {
        const g = { name: l.unitGroup, items: [] };
        map.set(l.unitGroup, g);
        groups.push(g);
      }
      map.get(l.unitGroup).items.push(l);
    }

    sb.innerHTML = groups
      .map(
        (g) => `
      <div class="sidebar-unit-group">
        <div class="sidebar-unit-title">${esc(g.name)}</div>
        ${g.items
          .map((l) => {
            const viewing = l.id === state.viewLessonId;
            const isLive = l.id === state.liveLessonId;
            return `
              <button type="button" class="sidebar-lesson-btn ${viewing ? "is-viewing" : ""}" data-select-lesson="${l.id}">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong>${esc(l.code)}</strong> · ${esc(l.title.replace(/^Lesson \d+:\s*(Unit \d+\s*[–-]\s*)?/i, "").slice(0, 26))}</span>
                ${isLive ? `<span class="live-dot-pill">LIVE</span>` : ""}
              </button>`;
          })
          .join("")}
      </div>`
      )
      .join("");

    sb.querySelectorAll("[data-select-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = Number(btn.dataset.selectLesson);
        state.viewLessonId = nextId;
        state.viewSlideIdx = 0;
        state.viewSlideState = {};
        if (state.broadcastMode === "live") {
          sendBroadcast({ liveLessonId: nextId, liveSlideIdx: 0, liveSlideState: {} });
        }
        renderSidebar();
        renderMain();
      });
    });
  }

  // ============================================================================
  // MAIN WORKSPACE TABS
  // ============================================================================
  function renderMain() {
    const main = document.getElementById("teacher-main");
    if (!state.curriculum) return;

    if (state.activeTab === "slides") renderSlidesTab(main);
    else if (state.activeTab === "plans") renderPlansTab(main);
    else if (state.activeTab === "syllabus") renderSyllabusTab(main);
    else if (state.activeTab === "invite-codes") renderInviteCodesTab(main);
    else renderWorksheetsTab(main);
  }

  async function loadInviteCodes() {
    try {
      const res = await fetch("/api/teacher/invite-codes");
      const data = await res.json();
      if (!res.ok || !data.ok) {
        state.inviteError = data.error || "Không tải được danh sách mã xác thực.";
        return;
      }
      state.inviteCodes = data.codes || [];
      state.inviteError = "";
    } catch {
      state.inviteError = "Lỗi kết nối máy chủ khi tải mã xác thực.";
    }
  }

  function inviteStatusBadge(status) {
    if (status === "active") return `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;background:var(--green-soft);color:#166534;border:1px solid var(--green);">Đang hoạt động</span>`;
    if (status === "exhausted") return `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;background:var(--yellow-soft);color:#854D0E;border:1px solid var(--yellow);">Đã hết lượt</span>`;
    if (status === "expired") return `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;background:var(--coral-soft);color:#9A3412;border:1px solid var(--coral);">Đã hết hạn</span>`;
    return `<span style="padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;background:var(--red-soft);color:var(--red);border:1px solid var(--red);">Đã thu hồi</span>`;
  }

  function renderInviteCodesTab(main) {
    const canManage = Boolean(state.teacher?.canManageInviteCodes || state.teacher?.role === "center_admin");
    if (!canManage) {
      main.innerHTML = `<section class="plan-card"><h2 style="margin:0;color:var(--navy);">Không có quyền truy cập</h2><p style="margin:8px 0 0;color:var(--ink-muted);">Chỉ tài khoản Quản trị Giảng viên trung tâm mới có quyền tạo và quản lý mã xác thực.</p></section>`;
      return;
    }

    const fmtDate = (iso) => {
      if (!iso) return "Không giới hạn";
      try {
        return new Date(iso).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
      } catch {
        return iso;
      }
    };

    const rowsHtml = state.inviteCodes.length
      ? `<div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <thead>
              <tr style="text-align:left;border-bottom:2px solid var(--border);color:var(--ink-muted);">
                <th style="padding:10px 8px;">Mã xác thực</th>
                <th style="padding:10px 8px;">Ghi chú / Đợt cấp</th>
                <th style="padding:10px 8px;">Lượt dùng</th>
                <th style="padding:10px 8px;">Hết hạn</th>
                <th style="padding:10px 8px;">Trạng thái</th>
                <th style="padding:10px 8px;text-align:right;">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${state.inviteCodes
                .map(
                  (c) => `
                  <tr style="border-bottom:1px solid var(--border-soft);">
                    <td style="padding:10px 8px;font-family:var(--font-mono);font-weight:800;color:var(--navy);">${esc(c.code)}</td>
                    <td style="padding:10px 8px;">${esc(c.label || "—")}</td>
                    <td style="padding:10px 8px;font-weight:700;">${c.usedCount} / ${c.maxUses}</td>
                    <td style="padding:10px 8px;color:var(--ink-muted);">${esc(fmtDate(c.expiresAt))}</td>
                    <td style="padding:10px 8px;">${inviteStatusBadge(c.status)}</td>
                    <td style="padding:10px 8px;text-align:right;white-space:nowrap;">
                      <button type="button" class="btn btn-outline btn-sm" data-copy-code="${esc(c.code)}">Sao chép</button>
                      ${
                        c.status === "active"
                          ? `<button type="button" class="btn btn-outline btn-sm" style="border-color:var(--red);color:var(--red);margin-left:4px;" data-revoke-code="${esc(c.code)}">Thu hồi</button>`
                          : ""
                      }
                    </td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`
      : `<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:14px;">Chưa có mã xác thực trung tâm nào. Hãy tạo mã mới ở biểu mẫu bên trên.</div>`;

    main.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:1080px;margin:0 auto;">
        <section class="plan-card" style="padding:18px 20px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
            <div>
              <h2 style="margin:0;color:var(--navy);font-size:20px;">🔐 Quản lý Mã xác thực trung tâm</h2>
              <p style="margin:4px 0 0;color:var(--ink-muted);font-size:13px;">Tạo mã mời để giảng viên mới đăng ký tại <code>/teacher-login.html</code>. Không còn sử dụng tài khoản demo mặc định.</p>
            </div>
            <button type="button" id="btn-refresh-invites" class="btn btn-outline btn-sm">↻ Tải lại danh sách</button>
          </div>

          <form id="create-invite-form" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;align-items:end;background:var(--bg-subtle);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px;">
            <div>
              <label for="inv-label" class="field-label">Ghi chú / Đợt cấp</label>
              <input id="inv-label" type="text" class="text-input" placeholder="VD: Giảng viên cơ sở 1" maxlength="120" />
            </div>
            <div>
              <label for="inv-max-uses" class="field-label">Số lượt sử dụng tối đa</label>
              <input id="inv-max-uses" type="number" class="text-input" min="1" max="100" value="5" required />
            </div>
            <div>
              <label for="inv-days" class="field-label">Hạn sử dụng (ngày, 0 = vô hạn)</label>
              <input id="inv-days" type="number" class="text-input" min="0" max="365" value="30" required />
            </div>
            <div>
              <label for="inv-custom" class="field-label">Mã tùy chỉnh (để trống tự sinh)</label>
              <input id="inv-custom" type="text" class="text-input" placeholder="VD: ZEN-CS1-2026" maxlength="32" />
            </div>
            <button type="submit" class="btn btn-coral" style="min-height:42px;">+ Tạo mã xác thực</button>
          </form>

          ${
            state.lastCreatedCode
              ? `<div style="margin-top:12px;padding:12px 14px;border-radius:10px;background:var(--green-soft);border:1px solid var(--green);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                  <div style="font-size:13px;font-weight:700;color:#166534;">
                    ✅ Đã tạo mã mới: <code style="font-size:15px;font-weight:800;background:#FFFFFF;padding:2px 8px;border-radius:6px;border:1px solid var(--green);">${esc(state.lastCreatedCode)}</code>
                  </div>
                  <button type="button" class="btn btn-green btn-sm" data-copy-code="${esc(state.lastCreatedCode)}">Sao chép mã</button>
                </div>`
              : ""
          }
          ${state.inviteMsg ? `<div style="margin-top:10px;font-size:13px;font-weight:700;color:#166534;">${esc(state.inviteMsg)}</div>` : ""}
          ${state.inviteError ? `<div class="form-error" style="margin-top:10px;">${esc(state.inviteError)}</div>` : ""}
        </section>

        <section class="plan-card" style="padding:18px 20px;">
          <h3 style="margin:0 0 12px;color:var(--navy);font-size:16px;">Danh sách mã đã phát hành (${state.inviteCodes.length})</h3>
          ${rowsHtml}
        </section>
      </div>
    `;

    document.getElementById("btn-refresh-invites")?.addEventListener("click", async () => {
      state.inviteMsg = "";
      await loadInviteCodes();
      renderInviteCodesTab(main);
    });

    document.getElementById("create-invite-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      state.inviteError = "";
      state.inviteMsg = "";
      const payload = {
        label: document.getElementById("inv-label").value.trim(),
        maxUses: Number(document.getElementById("inv-max-uses").value || 5),
        expiresInDays: Number(document.getElementById("inv-days").value),
        customCode: document.getElementById("inv-custom").value.trim(),
      };
      try {
        const res = await fetch("/api/teacher/invite-codes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          state.inviteError = data.error || "Không tạo được mã xác thực.";
        } else {
          state.lastCreatedCode = data.inviteCode?.code || "";
          await loadInviteCodes();
        }
      } catch {
        state.inviteError = "Lỗi kết nối khi tạo mã xác thực.";
      }
      renderInviteCodesTab(main);
    });

    main.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.dataset.copyCode || "";
        try {
          await navigator.clipboard.writeText(code);
        } catch {}
        state.inviteMsg = `Đã sao chép mã: ${code}`;
        renderInviteCodesTab(main);
      });
    });

    main.querySelectorAll("[data-revoke-code]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.dataset.revokeCode || "";
        state.inviteError = "";
        state.inviteMsg = "";
        try {
          const res = await fetch("/api/teacher/invite-codes/revoke", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            state.inviteError = data.error || "Không thu hồi được mã.";
          } else {
            state.inviteMsg = `Đã thu hồi mã ${code}.`;
            if (state.lastCreatedCode === code) state.lastCreatedCode = "";
            await loadInviteCodes();
          }
        } catch {
          state.inviteError = "Lỗi kết nối khi thu hồi mã.";
        }
        renderInviteCodesTab(main);
      });
    });
  }

  function renderSlidesTab(main) {
    const lesson = getLesson(state.viewLessonId);
    const slides = lesson.slides;
    const idx = Math.max(0, Math.min(state.viewSlideIdx, slides.length - 1));
    const slide = slides[idx];
    const liveLesson = getLesson(state.liveLessonId);

    const outOfSync =
      state.broadcastMode === "frozen" &&
      (state.viewLessonId !== state.liveLessonId || idx !== state.liveSlideIdx);

    const meta = {
      lessonCode: lesson.code,
      lessonUnit: lesson.unit,
      totalSlides: slides.length,
    };

    main.innerHTML = `
      ${
        state.broadcastMode === "frozen"
          ? `<div class="freeze-alert">
              <span>❄️ Chế độ FREEZE: Màn hình Học sinh đang giữ ở <strong>${esc(liveLesson.code)} · Slide ${state.liveSlideIdx + 1}</strong>.${outOfSync ? " (Bạn đang xem trước slide khác)" : ""}</span>
              <button type="button" id="btn-push-this-slide" class="btn btn-coral btn-sm">Chiếu Slide này cho Học sinh ➔</button>
            </div>`
          : state.broadcastMode === "paused"
          ? `<div class="freeze-alert" style="background:var(--red-soft);border-color:var(--red);">
              <span>⏸ Chế độ PAUSE: Màn hình Học sinh đang tạm ẩn để tập trung nghe thầy/cô.</span>
              <button type="button" id="btn-resume-live" class="btn btn-green btn-sm">Tiếp tục chiếu LIVE ➔</button>
            </div>`
          : ""
      }

      <div id="teacher-stage-wrap">
        ${window.IGEM_RENDER_SLIDE(meta, slide, state.viewSlideState, "teacher")}
      </div>

      <div class="slide-controls-bar">
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" id="btn-prev-slide" class="btn btn-outline btn-sm" ${idx === 0 ? "disabled" : ""}>← Slide trước</button>
          <span style="font-family:var(--font-mono);font-size:13px;font-weight:800;">${idx + 1} / ${slides.length}</span>
          <button type="button" id="btn-next-slide" class="btn btn-primary btn-sm" ${idx === slides.length - 1 ? "disabled" : ""}>Slide tiếp →</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="btn-fullscreen-slide" class="btn btn-outline btn-sm">⛶ Toàn màn hình</button>
          <button type="button" id="btn-toggle-notes" class="btn btn-outline btn-sm">${state.notesOpen ? "Ẩn ghi chú GV" : "Hiện ghi chú GV"}</button>
        </div>
      </div>

      <div class="thumb-strip">
        ${slides
          .map(
            (sl, i) => `
          <button type="button" class="thumb-btn ${i === idx ? "active" : ""}" data-thumb-idx="${i}">
            S${sl.num}: ${esc(sl.title.slice(0, 22))}${sl.title.length > 22 ? "…" : ""}
          </button>`
          )
          .join("")}
      </div>

      ${
        state.notesOpen
          ? `<section class="speaker-notes-card">
              <div class="notes-header">
                <span class="notes-badge">🔒 Ghi chú Giảng viên (Chỉ thầy/cô nhìn thấy) · ${esc(lesson.code)} Slide ${slide.num} (${esc(slide.tag)})</span>
              </div>
              <p class="notes-body">${esc(slide.notes)}</p>
            </section>`
          : ""
      }`;

    attachSlidesTabEvents(slides.length);
  }

  function attachSlidesTabEvents(totalSlides) {
    const pushLiveBtn = document.getElementById("btn-push-this-slide");
    if (pushLiveBtn) {
      pushLiveBtn.onclick = () => {
        sendBroadcast({
          broadcastMode: "live",
          liveLessonId: state.viewLessonId,
          liveSlideIdx: state.viewSlideIdx,
          liveSlideState: state.viewSlideState,
        });
      };
    }
    const resumeBtn = document.getElementById("btn-resume-live");
    if (resumeBtn) {
      resumeBtn.onclick = () => {
        sendBroadcast({
          broadcastMode: "live",
          liveLessonId: state.viewLessonId,
          liveSlideIdx: state.viewSlideIdx,
          liveSlideState: state.viewSlideState,
        });
      };
    }

    document.getElementById("btn-prev-slide").onclick = () => goSlide(state.viewSlideIdx - 1);
    document.getElementById("btn-next-slide").onclick = () => goSlide(state.viewSlideIdx + 1, totalSlides);
    document.getElementById("btn-toggle-notes").onclick = () => {
      state.notesOpen = !state.notesOpen;
      renderMain();
    };
    document.getElementById("btn-fullscreen-slide").onclick = () => {
      const stage = document.getElementById("teacher-stage-wrap");
      if (stage && stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
    };

    document.querySelectorAll("[data-thumb-idx]").forEach((btn) => {
      btn.onclick = () => goSlide(Number(btn.dataset.thumbIdx), totalSlides);
    });

    // Interactive slide actions inside Teacher stage
    document.querySelectorAll("[data-slide-act]").forEach((el) => {
      el.addEventListener("click", () => handleSlideInteraction(el));
    });

    document.querySelectorAll("[data-slide-input]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.viewSlideState[inp.dataset.slideInput] = inp.value;
        const preview = inp.closest(".frame-builder")?.querySelector(".fb-preview");
        if (preview) {
          const v = state.viewSlideState;
          const lesson = getLesson(state.viewLessonId);
          const def = lesson.slides[state.viewSlideIdx]?.defaultVars || {};
          preview.innerHTML = `“Hello everyone! My name is <strong>${esc(v.speechName ?? def.name)}</strong>. I’m <strong>${esc(v.speechAge ?? def.age)}</strong> years old. Today I want to talk about <strong>${esc(v.speechItem1 ?? def.item1)}</strong> and <strong>${esc(v.speechItem2 ?? def.item2)}</strong>! Thank you for listening!”`;
        }
        if (state.broadcastMode === "live") {
          sendBroadcast({ liveSlideState: state.viewSlideState });
        }
      });
    });
  }

  function handleSlideInteraction(el) {
    const act = el.dataset.slideAct;
    const st = state.viewSlideState;

    if (act === "sel-col") {
      st.selectedCol = Number(el.dataset.idx);
    } else if (act === "flip-card") {
      st.flipped = st.flipped || {};
      st.flipped[el.dataset.word] = !st.flipped[el.dataset.word];
    } else if (act === "flip-all") {
      st.flipAll = !st.flipAll;
    } else if (act === "builder-step") {
      st.builderStep = Number(el.dataset.val);
    } else if (act === "quiz-pick") {
      st.quizPicks = st.quizPicks || {};
      st.quizPicks[Number(el.dataset.idx)] = el.dataset.val;
    } else if (act === "quiz-reveal-all") {
      st.quizRevealedAll = !st.quizRevealedAll;
    } else if (act === "quiz-reset") {
      st.quizPicks = {};
      st.quizRevealedAll = false;
    } else if (act === "doc-fix") {
      st.doctorFixed = st.doctorFixed || {};
      const i = Number(el.dataset.idx);
      st.doctorFixed[i] = !st.doctorFixed[i];
    } else if (act === "toggle-riddles") {
      st.riddlesRevealed = !st.riddlesRevealed;
    } else if (act === "toggle-listen") {
      st.listenRevealed = !st.listenRevealed;
    } else if (act === "yn-pick") {
      st.yesNoPicks = st.yesNoPicks || {};
      st.yesNoPicks[Number(el.dataset.idx)] = el.dataset.val;
    } else if (act === "yn-reset") {
      st.yesNoPicks = {};
    } else if (act === "toggle-unscram") {
      st.unscrambleRevealed = !st.unscrambleRevealed;
    } else if (act === "toggle-count") {
      st.countRevealed = !st.countRevealed;
    } else if (act === "rubric-pick") {
      const lesson = getLesson(state.viewLessonId);
      const slide = lesson.slides[state.viewSlideIdx];
      const base = st.rubricScores || [3, 3, 3, 3];
      base[Number(el.dataset.ri)] = Number(el.dataset.sc);
      st.rubricScores = base;
    }

    if (state.broadcastMode === "live") {
      sendBroadcast({ liveSlideState: st });
    }
    renderMain();
  }

  function goSlide(targetIdx, totalSlides) {
    const lesson = getLesson(state.viewLessonId);
    const max = (totalSlides || lesson.slides.length) - 1;
    const next = Math.max(0, Math.min(targetIdx, max));
    if (next === state.viewSlideIdx) return;
    state.viewSlideIdx = next;
    state.viewSlideState = {};
    if (state.broadcastMode === "live") {
      sendBroadcast({ liveLessonId: state.viewLessonId, liveSlideIdx: next, liveSlideState: {} });
    }
    renderMain();
  }

  // ============================================================================
  // TAB 2: 60-MINUTE LESSON PLANS
  // ============================================================================
  function renderPlansTab(main) {
    const l = getLesson(state.viewLessonId);
    const totalM = l.stages.reduce((acc, s) => acc + s.minutes, 0);

    main.innerHTML = `
      <section class="plan-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:12px;font-weight:800;color:var(--coral);">${esc(l.ageLevel)} · ${esc(l.unit)}</div>
            <h2 style="margin:4px 0 2px;font-size:20px;color:var(--navy);">${esc(l.title)}</h2>
            <p style="margin:0;font-size:13px;color:var(--ink-muted);">${esc(l.subtitle)} | Bổ trợ: ${esc(l.supplementary)}</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;" class="no-print">
            <span class="meta-chip" style="background:var(--green-soft);color:var(--green);border-color:var(--green);">Tổng: ${totalM} phút</span>
            <button type="button" id="btn-print-plan" class="btn btn-primary btn-sm">🖨 In Giáo án 60'</button>
          </div>
        </div>

        <!-- 60-min Proportional Timeline Bar -->
        <div class="timeline-bar">
          ${l.stages
            .map(
              (st) => `
            <div class="timeline-seg" style="width:${((st.minutes / 60) * 100).toFixed(2)}%;background:${esc(st.color)}" title="${esc(st.stage)}: ${st.minutes} phút">
              ${st.minutes}'
            </div>`
            )
            .join("")}
        </div>
        <div class="timeline-legend">
          ${l.stages
            .map(
              (st) => `
            <span><span class="legend-dot" style="background:${esc(st.color)}"></span>${esc(st.stage)} (${st.minutes}')</span>`
            )
            .join("")}
        </div>
      </section>

      <!-- Objectives & Materials -->
      <div class="grid-2-info">
        <section class="plan-card">
          <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">I. Mục tiêu bài học (Objectives)</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div><strong>• Kiến thức:</strong> ${l.objectives.knowledge.map(esc).join(" ")}</div>
            <div><strong>• Kỹ năng:</strong> ${l.objectives.skills.map(esc).join(" ")}</div>
            <div><strong>• Thái độ:</strong> ${esc(l.objectives.attitude)}</div>
          </div>
        </section>
        <section class="plan-card">
          <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">II. Học liệu &amp; Thiết bị</h3>
          <ul style="margin:0;padding-left:18px;font-size:13px;display:flex;flex-direction:column;gap:4px;">
            ${l.materials.map((m) => `<li>${esc(m)}</li>`).join("")}
          </ul>
        </section>
      </div>

      <!-- 60-min Procedure Table -->
      <section class="plan-card">
        <h3 style="margin:0 0 10px;font-size:15px;color:var(--navy);">III. Tiến trình lên lớp chi tiết (60 phút)</h3>
        <div class="table-scroll">
          <table class="plan-table">
            <thead>
              <tr>
                <th style="width:85px;">Thời gian</th>
                <th style="width:185px;">Giai đoạn / Slide</th>
                <th>Hoạt động Giáo viên &amp; Teacher Talk</th>
                <th>Hoạt động Học sinh</th>
                <th style="width:210px;">ICQs / CCQs &amp; Lưu ý</th>
              </tr>
            </thead>
            <tbody>
              ${l.stages
                .map(
                  (st) => `
                <tr>
                  <td><strong>${st.minutes} phút</strong></td>
                  <td><strong>${esc(st.stage)}</strong><div style="font-size:12px;color:var(--ink-muted);">Slides ${esc(st.slides)}</div></td>
                  <td>${esc(st.teacherActivity)}</td>
                  <td>${esc(st.studentActivity)}</td>
                  <td style="color:var(--ink-muted);">${esc(st.notes)}</td>
                </tr>`
                )
                .join("")}
              <tr class="plan-total-row">
                <td>${totalM} PHÚT</td>
                <td>TỔNG THỜI LƯỢNG</td>
                <td colspan="3">Hoàn thành trọn vẹn mục tiêu bài học ${esc(l.code)} đúng chuẩn 60 phút.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Board Plan, Anticipated Problems, Homework -->
      <div class="grid-2-info">
        <section class="plan-card">
          <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">IV. Trình bày bảng (Board Plan)</h3>
          <ul style="margin:0;padding-left:18px;font-size:13px;display:flex;flex-direction:column;gap:6px;">
            ${l.boardPlan.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </section>
        <section class="plan-card">
          <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">V. Dự đoán khó khăn &amp; Bài tập về nhà</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            ${l.anticipatedProblems.map((p) => `<div>• <strong>${esc(p.problem)}:</strong> ${esc(p.solution)}</div>`).join("")}
            <div style="margin-top:6px;padding:10px;border-radius:8px;background:var(--green-soft);border:1px solid var(--green);color:var(--navy);">
              <strong>📚 Bài tập về nhà:</strong> ${esc(l.homework)}
            </div>
          </div>
        </section>
      </div>`;

    const printBtn = document.getElementById("btn-print-plan");
    if (printBtn) printBtn.onclick = () => window.print();
  }

  // ============================================================================
  // TAB 3: FULL 24-LESSON SYLLABUS
  // ============================================================================
  function renderSyllabusTab(main) {
    const { courseMeta, outcomes, colFSteps, commonEnglishMap, syllabus } = state.curriculum;

    main.innerHTML = `
      <section class="plan-card">
        <h2 style="margin:0 0 8px;font-size:18px;color:var(--navy);">Khung Giáo Trình Toàn Khóa: ${esc(courseMeta.program)}</h2>
        <p style="margin:4px 0;font-size:13px;"><strong>• Đối tượng &amp; Chuẩn đầu ra:</strong> ${esc(courseMeta.ageGroup)} | ${esc(courseMeta.cambridgeTarget)} | CEFR ${esc(courseMeta.cefrLevel)} (${esc(courseMeta.vnFramework)})</p>
        <p style="margin:4px 0;font-size:13px;"><strong>• Giáo trình chính &amp; Đề thi:</strong> ${esc(courseMeta.mainTextbook)} | <a href="${esc(courseMeta.flipbuilderUrl)}" target="_blank" rel="noopener" style="text-decoration:underline;">Bộ đề Flipbuilder (rubf) ↗</a></p>
        <p style="margin:8px 0 0;padding:10px;border-radius:8px;background:var(--sky-soft);font-size:13px;color:var(--navy);"><strong>ℹ️ Cấu trúc 60 phút:</strong> ${esc(courseMeta.durationNote)}</p>
      </section>

      <div class="grid-2-info">
        <section class="plan-card">
          <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">Chuẩn đầu ra Term 1 (IGEM GRS Map)</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div><strong>Từ vựng:</strong> ${esc(outcomes.vocabTarget)}</div>
            <div><strong>Ngữ pháp:</strong> ${esc(outcomes.grammarTarget)}</div>
            <div><strong>Speaking:</strong> ${outcomes.speaking.map(esc).join(" · ")}</div>
            <div><strong>Listening:</strong> ${outcomes.listening.map(esc).join(" · ")}</div>
            <div><strong>Reading &amp; Writing:</strong> ${outcomes.reading.slice(0, 2).map(esc).join(" · ")}</div>
          </div>
        </section>
        <section class="plan-card">
          <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">Phương pháp 4 bước Cột F &amp; Sách Common English</h3>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            ${colFSteps.map((s) => `<div><strong>${esc(s.step)}:</strong> ${esc(s.detailVi)}</div>`).join("")}
            <hr style="border:none;border-top:1px solid var(--border-soft);margin:4px 0;" />
            ${commonEnglishMap.map((c) => `<div>• <strong>${esc(c.unit)} (${esc(c.pages)}):</strong> ${esc(c.topic)}</div>`).join("")}
          </div>
        </section>
      </div>

      <section class="plan-card">
        <h3 style="margin:0 0 10px;font-size:15px;color:var(--navy);">Phân phối Chương trình Đầy đủ 24 Buổi (Bấm vào dòng để mở Slide / Giáo án)</h3>
        <div class="table-scroll">
          <table class="plan-table">
            <thead>
              <tr>
                <th>Buổi học</th>
                <th>Unit</th>
                <th>Nội dung trọng tâm</th>
                <th>Bổ trợ / Nguồn thi</th>
                <th class="no-print">Mở nhanh</th>
              </tr>
            </thead>
            <tbody>
              ${syllabus
                .map(
                  (r) => `
                <tr>
                  <td><strong>${esc(r.lesson)}</strong></td>
                  <td>${esc(r.unit)}</td>
                  <td>${esc(r.topic)}</td>
                  <td style="color:var(--ink-muted);">${esc(r.supp)}</td>
                  <td class="no-print" style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm" data-jump-slide="${r.id}">Slide</button>
                    <button type="button" class="btn btn-primary btn-sm" data-jump-plan="${r.id}">Giáo án 60'</button>
                  </td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>`;

    main.querySelectorAll("[data-jump-slide]").forEach((b) => {
      b.onclick = () => {
        state.viewLessonId = Number(b.dataset.jumpSlide);
        state.viewSlideIdx = 0;
        state.activeTab = "slides";
        if (state.broadcastMode === "live") sendBroadcast({ liveLessonId: state.viewLessonId, liveSlideIdx: 0, liveSlideState: {} });
        renderAll();
      };
    });
    main.querySelectorAll("[data-jump-plan]").forEach((b) => {
      b.onclick = () => {
        state.viewLessonId = Number(b.dataset.jumpPlan);
        state.activeTab = "plans";
        renderAll();
      };
    });
  }

  // ============================================================================
  // TAB 4: PRINTABLE WORKSHEETS & RUBRIC
  // ============================================================================
  function renderWorksheetsTab(main) {
    const k = state.wsShowKeys;
    const rubric = state.curriculum.rubric;

    main.innerHTML = `
      <section class="plan-card no-print" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <h2 style="margin:0;font-size:18px;color:var(--navy);">Phiếu Bài Tập Tổng Hợp (Units 1–5) &amp; Rubric 12 Sao</h2>
          <p style="margin:2px 0 0;font-size:13px;color:var(--ink-muted);">Dùng để in phát cho học sinh hoặc đối chiếu đáp án trên lớp.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="btn-ws-toggle-key" class="btn btn-primary btn-sm">${k ? "Ẩn Đáp án GV" : "Hiện Đáp án GV"}</button>
          <button type="button" id="btn-ws-print" class="btn btn-outline btn-sm">🖨 In Phiếu bài tập</button>
        </div>
      </section>

      <section class="plan-card">
        <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">Phiếu 1: Hello! &amp; Unit 1 (Animals · Common English pp. 1–10)</h3>
        <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
          <div><strong>A. Điền mạo từ a / an:</strong> 1) ___ cat · 2) ___ apple · 3) ___ orange fish · 4) ___ yellow duck · 5) ___ elephant · 6) ___ brown horse</div>
          ${k ? `<div style="padding:8px;border-radius:6px;background:var(--green-soft);font-weight:700;">✅ Key A: a cat, an apple, an orange fish, a yellow duck, an elephant, a brown horse</div>` : ""}
          <div><strong>B. Exercise 3 Số nhiều:</strong> 1 cat ➔ 3 ____ · 1 fish ➔ 2 ____ · 1 sheep ➔ 3 ____</div>
          ${k ? `<div style="padding:8px;border-radius:6px;background:var(--green-soft);font-weight:700;">✅ Key B: three cats, two fish (NO -s), three sheep (NO -s)</div>` : ""}
        </div>
      </section>

      <section class="plan-card">
        <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">Phiếu 2: Unit 2 – At Home (Prepositions · Common English pp. 11–22)</h3>
        <div class="scene-split" style="align-items:center;">
          <div class="scene-box">${window.IGEM_SVGS.home_scene}</div>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
            <div>1. The yellow cat is ______ the green sofa. ${k ? `➔ <strong>on</strong>` : ""}</div>
            <div>2. The red book is ______ the brown table. ${k ? `➔ <strong>under</strong>` : ""}</div>
            <div>3. The blue bag is ______ ______ the bed. ${k ? `➔ <strong>next to</strong>` : ""}</div>
            <div>4. The white clock is ______ the window and the door. ${k ? `➔ <strong>between</strong>` : ""}</div>
            <div>5. The orange lamp is ______ the cupboard. ${k ? `➔ <strong>on</strong>` : ""}</div>
          </div>
        </div>
      </section>

      <section class="plan-card">
        <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">Phiếu 3: Units 3, 4 &amp; 5 (Common English pp. 23–69)</h3>
        <div style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
          <div><strong>• Unit 3 Plural (pp. 23–38):</strong> 1 box ➔ 2 ______ | 1 baby ➔ 2 ______ | 1 family ➔ 3 ______ ${k ? `➔ <strong>boxes, babies, families</strong>` : ""}</div>
          <div><strong>• Unit 4 Food (pp. 38–54):</strong> 1 mango ➔ 2 ______ | Would you like ______ rice? (a / some) ${k ? `➔ <strong>mangoes, some rice</strong>` : ""}</div>
          <div><strong>• Unit 5 Possessives (pp. 55–69):</strong> Look at the boy! ______ T-shirt is red. | Look at Lucy! ______ dress is pink. ${k ? `➔ <strong>His, Her</strong>` : ""}</div>
        </div>
      </section>

      <section class="plan-card">
        <h3 style="margin:0 0 8px;font-size:15px;color:var(--navy);">Thang Rubric Chấm Thuyết Trình 12 Sao (Dùng cho Lessons 5, 9, 14, 18, 22)</h3>
        <div class="table-scroll">
          <table class="rubric-table">
            <thead>
              <tr><th>Tiêu chí</th><th>★★★ (3 sao)</th><th>★★ (2 sao)</th><th>★ (1 sao)</th></tr>
            </thead>
            <tbody>
              ${rubric
                .map(
                  (r) => `
                <tr>
                  <td class="rub-crit">${esc(r.criterion)}</td>
                  <td>${esc(r.star3)}</td>
                  <td>${esc(r.star2)}</td>
                  <td>${esc(r.star1)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>`;

    document.getElementById("btn-ws-toggle-key").onclick = () => {
      state.wsShowKeys = !state.wsShowKeys;
      renderMain();
    };
    document.getElementById("btn-ws-print").onclick = () => window.print();
  }

  function renderAll() {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === state.activeTab);
    });
    updateTopbarUI();
    renderSidebar();
    renderMain();
  }

  // ============================================================================
  // GLOBAL CONTROLS & EVENTS
  // ============================================================================
  document.getElementById("gate-login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = document.getElementById("gate-error");
    err.textContent = "";
    const username = (document.getElementById("gate-username")?.value || "").trim();
    const password = (document.getElementById("gate-pin")?.value || "").trim();
    if (!username || !password) {
      err.textContent = "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.";
      return;
    }
    const res = await fetch("/api/teacher/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      err.textContent = data.error || "Đăng nhập thất bại";
      return;
    }
    init();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.activeTab = btn.dataset.tab;
      if (state.activeTab === "invite-codes") {
        await loadInviteCodes();
      }
      renderAll();
    });
  });

  document.querySelectorAll("[data-bc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.bc;
      const patch = { broadcastMode: mode };
      if (mode === "live") {
        patch.liveLessonId = state.viewLessonId;
        patch.liveSlideIdx = state.viewSlideIdx;
        patch.liveSlideState = state.viewSlideState;
      }
      sendBroadcast(patch);
    });
  });

  document.getElementById("t-timer-toggle").addEventListener("click", () => {
    sendBroadcast({ timerAction: state.timer.running ? "pause" : "start" });
  });
  document.getElementById("t-timer-reset").addEventListener("click", () => {
    const dur = Number(document.getElementById("t-timer-preset").value || 3600);
    sendBroadcast({ timerAction: "reset", timerDurationSec: dur });
  });
  document.getElementById("t-timer-preset").addEventListener("change", (e) => {
    sendBroadcast({ timerAction: "reset", timerDurationSec: Number(e.target.value) });
  });
  document.getElementById("t-show-timer-hs").addEventListener("change", (e) => {
    sendBroadcast({ showTimerToStudents: e.target.checked });
  });

  document.querySelectorAll("[data-star]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const team = btn.dataset.star;
      const delta = Number(btn.dataset.delta);
      const next = Math.max(0, (state.stars[team] || 0) + delta);
      sendBroadcast({ stars: { ...state.stars, [team]: next } });
    });
  });

  document.getElementById("btn-toggle-roster").addEventListener("click", () => {
    state.rosterOpen = !state.rosterOpen;
    const d = document.getElementById("roster-drawer");
    d.classList.toggle("hidden", !state.rosterOpen);
    if (state.rosterOpen) renderRoster();
  });
  document.getElementById("btn-close-roster").addEventListener("click", () => {
    state.rosterOpen = false;
    document.getElementById("roster-drawer").classList.add("hidden");
  });
  document.getElementById("btn-ack-all-hands").addEventListener("click", async () => {
    await fetch("/api/teacher/ack-hand", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId: "all" }),
    });
  });

  document.getElementById("btn-copy-student-link").addEventListener("click", async () => {
    const link = `${window.location.origin}/student-login.html?room=ESMART-S1`;
    try {
      await navigator.clipboard.writeText(link);
    } catch {}
    const toast = document.getElementById("copy-toast");
    toast.textContent = `Đã sao chép link HS: ${link}`;
    setTimeout(() => { toast.textContent = ""; }, 4000);
  });

  document.getElementById("btn-teacher-logout").addEventListener("click", async () => {
    await fetch("/api/teacher/logout", { method: "POST" });
    window.location.href = "/home";
  });

  window.addEventListener("keydown", (e) => {
    if (state.activeTab !== "slides" || ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.key === "ArrowLeft") goSlide(state.viewSlideIdx - 1);
    else if (e.key === "ArrowRight") goSlide(state.viewSlideIdx + 1);
  });

  // Smooth 1s local tick for live timer display
  setInterval(() => {
    if (state.timer.running && document.getElementById("t-timer-display")) {
      document.getElementById("t-timer-display").textContent = fmtSec(currentEffectiveTimer());
    }
  }, 1000);

  init();
})();
