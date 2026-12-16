(function () {
  "use strict";

  const esc = window.IGEM_ESC || ((s) => String(s || ""));
  const params = new URLSearchParams(window.location.search);

  const state = {
    clientId: sessionStorage.getItem("esmart_student_id") || sessionStorage.getItem("igem_student_id") || "",
    name: sessionStorage.getItem("esmart_student_name") || sessionStorage.getItem("igem_student_name") || "",
    roomCode: (params.get("room") || sessionStorage.getItem("esmart_student_room") || sessionStorage.getItem("igem_student_room") || "ESMART-S1").toUpperCase(),
    payload: null,
    handRaised: false,
    sse: null,
  };

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function effectiveTimerSec() {
    const t = state.payload?.timer;
    if (!t) return 0;
    if (!t.running || !t.syncedAt) return t.remainingSec;
    const elapsed = Math.floor((Date.now() - t.syncedAt) / 1000);
    return Math.max(0, t.remainingSec - elapsed);
  }

  async function init() {
    if (!state.name || !state.clientId) {
      document.getElementById("student-join-gate").classList.remove("hidden");
      document.getElementById("student-app").classList.add("hidden");
      const rInp = document.getElementById("s-gate-room");
      if (rInp) rInp.value = state.roomCode;
      return;
    }

    // Ensure student is registered on server (e.g. if server restarted cleanly)
    const joinRes = await fetch("/api/student/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: state.name, roomCode: state.roomCode, clientId: state.clientId }),
    });
    if (joinRes.ok) {
      const jd = await joinRes.json();
      state.clientId = jd.clientId;
      sessionStorage.setItem("esmart_student_id", jd.clientId);
    }

    document.getElementById("student-join-gate").classList.add("hidden");
    document.getElementById("student-app").classList.remove("hidden");
    document.getElementById("s-student-name-chip").textContent = `👤 ${state.name}`;

    // Immediate HTTP fetch before SSE streams
    try {
      const res = await fetch(`/api/student/state?clientId=${encodeURIComponent(state.clientId)}`);
      if (res.ok) {
        const p = await res.json();
        p.syncedLocalAt = Date.now();
        applyPayload(p);
      }
    } catch {}

    connectStudentSSE();
  }

  function connectStudentSSE() {
    if (state.sse) state.sse.close();
    const url = `/api/events?role=student&clientId=${encodeURIComponent(state.clientId)}&name=${encodeURIComponent(state.name)}`;
    const es = new EventSource(url);

    es.addEventListener("student_update", (ev) => {
      try {
        const p = JSON.parse(ev.data);
        if (p.timer) p.timer.syncedAt = Date.now();
        applyPayload(p);
      } catch {}
    });

    es.onerror = () => {
      const pill = document.getElementById("s-live-pill");
      if (pill) {
        pill.className = "live-status-pill offline";
        pill.textContent = "● Đang kết nối lại...";
      }
    };
    state.sse = es;
  }

  function applyPayload(p) {
    state.payload = p;
    state.handRaised = Boolean(p.handRaised);

    const pill = document.getElementById("s-live-pill");
    if (p.broadcastMode === "paused") {
      pill.className = "live-status-pill paused";
      pill.textContent = "⏸ TẠM DỪNG";
    } else if (p.broadcastMode === "frozen") {
      pill.className = "live-status-pill";
      pill.textContent = "❄️ ĐANG GIỮ SLIDE";
    } else {
      pill.className = "live-status-pill";
      pill.textContent = "● LIVE";
    }

    document.getElementById("s-lesson-label").textContent = `${p.lessonCode} · ${p.lessonUnit}`;
    document.getElementById("s-slide-label").textContent = `Slide ${p.slideIdx + 1} / ${p.totalSlides}`;

    // Timer
    const tWrap = document.getElementById("s-timer-wrap");
    if (p.timer) {
      tWrap.classList.remove("hidden");
      document.getElementById("s-timer-display").textContent = fmtSec(effectiveTimerSec());
    } else {
      tWrap.classList.add("hidden");
    }

    // Stars
    const stWrap = document.getElementById("s-stars-wrap");
    if (p.stars) {
      stWrap.classList.remove("hidden");
      document.getElementById("s-star-tiger").textContent = p.stars.tiger;
      document.getElementById("s-star-panda").textContent = p.stars.panda;
    } else {
      stWrap.classList.add("hidden");
    }

    // Hand button
    const hb = document.getElementById("btn-raise-hand");
    if (state.handRaised) {
      hb.classList.add("hand-btn-raised");
      hb.textContent = "Đang giơ tay ✋ (Bấm để hạ)";
    } else {
      hb.classList.remove("hand-btn-raised");
      hb.textContent = "Giơ tay ✋";
    }

    // Slide container (STRICTLY only what teacher broadcasts!)
    const container = document.getElementById("student-slide-container");
    if (p.broadcastMode === "paused" || !p.slide) {
      container.innerHTML = `
        <div class="paused-screen">
          <div style="font-size:48px;margin-bottom:10px;">👀</div>
          <h2 style="margin:0 0 8px;color:var(--navy);font-size:24px;">Eyes on Teacher!</h2>
          <p style="margin:0;color:var(--ink-muted);font-size:15px;">Thầy/cô đang tạm ẩn màn hình slide. Các em hãy tập trung lắng nghe hướng dẫn nhé!</p>
        </div>`;
      return;
    }

    container.innerHTML = window.IGEM_RENDER_SLIDE(
      { lessonCode: p.lessonCode, lessonUnit: p.lessonUnit, totalSlides: p.totalSlides },
      p.slide,
      p.slideState || {},
      "student"
    );
  }

  // Events
  document.getElementById("s-gate-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = document.getElementById("s-gate-err");
    err.textContent = "";
    const name = document.getElementById("s-gate-name").value.trim();
    const roomCode = document.getElementById("s-gate-room").value.trim().toUpperCase();
    const res = await fetch("/api/student/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, roomCode }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      err.textContent = data.error || "Không thể vào phòng";
      return;
    }
    state.clientId = data.clientId;
    state.name = data.name;
    state.roomCode = data.roomCode;
    sessionStorage.setItem("esmart_student_id", data.clientId);
    sessionStorage.setItem("esmart_student_name", data.name);
    sessionStorage.setItem("esmart_student_room", data.roomCode);
    init();
  });

  document.getElementById("btn-raise-hand").addEventListener("click", async () => {
    const next = !state.handRaised;
    const res = await fetch("/api/student/raise-hand", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientId: state.clientId, raised: next }),
    });
    if (res.ok) {
      const d = await res.json();
      state.handRaised = d.handRaised;
      if (state.payload) applyPayload({ ...state.payload, handRaised: d.handRaised });
    }
  });

  document.getElementById("btn-student-leave").addEventListener("click", () => {
    if (state.sse) state.sse.close();
    sessionStorage.removeItem("esmart_student_id");
    sessionStorage.removeItem("esmart_student_name");
    sessionStorage.removeItem("igem_student_id");
    sessionStorage.removeItem("igem_student_name");
    window.location.href = "/student-login.html";
  });

  setInterval(() => {
    if (state.payload?.timer?.running) {
      const d = document.getElementById("s-timer-display");
      if (d) d.textContent = fmtSec(effectiveTimerSec());
    }
  }, 1000);

  init();
})();
