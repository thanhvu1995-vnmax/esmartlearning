(function () {
  "use strict";

  const MD = window.ESMART_MATH_DATA || {
    GRADES: [],
    UNITS: [],
    ALL_QUESTIONS: [],
    getUnitsByGrade: () => [],
    getUnitById: () => null,
    buildUnitTest: () => [],
    buildGradeTest: () => [],
    normalizeMathToken: (s) => String(s || "").trim().toLowerCase(),
  };
  const MV = window.ESMART_MATH_VISUALS || { renderVisual: () => "" };
  const AUTH = window.IGEM_PRACTICE_AUTH;

  const AVATARS = ["🐯", "🐼", "🦊", "🐰", "🦁", "🐸", "🦄", "🐧"];
  const LETTERS = ["A", "B", "C", "D"];
  const LOCAL_MATH_KEY = "esmart_math_progress_v1";
  const SOUND_KEY = "esmart_practice_sound_v2";

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function formatShortTime(iso) {
    try {
      const d = new Date(iso);
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const hh = String(d.getHours()).padStart(2, "0");
      const mi = String(d.getMinutes()).padStart(2, "0");
      return `${dd}/${mm} ${hh}:${mi}`;
    } catch {
      return "";
    }
  }

  function modeLabel(mode) {
    switch (mode) {
      case "mcq": return "Trắc nghiệm";
      case "formula": return "Điền công thức";
      case "unit_test": return "Kiểm tra Chặng";
      case "grade_test": return "Kiểm tra Tổng hợp";
      default: return "Luyện tập";
    }
  }

  function scoreTone(score) {
    if (score >= 8.5) return { label: "Xuất sắc!", icon: "🏆", color: "#15803D" };
    if (score >= 7) return { label: "Rất tốt!", icon: "🌟", color: "#0284C7" };
    if (score >= 5) return { label: "Khá lắm, cố thêm chút nhé!", icon: "💪", color: "#EA580C" };
    return { label: "Cùng ôn lại để giỏi hơn nhé!", icon: "🌱", color: "#DC2626" };
  }

  function getTemplateSlots(template) {
    const matches = String(template || "").match(/\[\d+\]/g) || [];
    const indices = [...new Set(matches.map((m) => Number(m.slice(1, -1))))].sort((a, b) => a - b);
    return indices;
  }

  function isSlotCorrect(item, slotIdx, userValue) {
    const accepted = (item.answers && item.answers[slotIdx]) || [];
    const normUser = MD.normalizeMathToken(userValue);
    if (!normUser) return false;
    return accepted.some((ans) => MD.normalizeMathToken(ans) === normUser);
  }

  function isFormulaCorrect(item, valuesObj) {
    const slots = getTemplateSlots(item.template);
    if (!slots.length) return false;
    return slots.every((slotIdx) => isSlotCorrect(item, slotIdx, valuesObj[slotIdx] || ""));
  }

  // ============================================================================
  // AUDIO FEEDBACK (Web Audio API — zero external assets)
  // ============================================================================
  let audioCtx = null;
  function playSfx(kind) {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (freq, start, dur, type = "sine", vol = 0.08) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(vol, start);
        g.gain.exponentialRampToValueAtTime(0.001, start + dur);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(start);
        o.stop(start + dur);
      };
      if (kind === "correct") {
        tone(523.25, now, 0.12);
        tone(659.25, now + 0.09, 0.16);
      } else if (kind === "wrong") {
        tone(240, now, 0.16, "triangle", 0.07);
        tone(190, now + 0.11, 0.18, "triangle", 0.06);
      } else if (kind === "win") {
        tone(523.25, now, 0.12);
        tone(659.25, now + 0.1, 0.12);
        tone(783.99, now + 0.2, 0.14);
        tone(1046.5, now + 0.32, 0.28);
      }
    } catch {}
  }

  // ============================================================================
  // DUAL-LAYER MATH PROGRESS ADAPTER (Server API + localStorage fallback)
  // ============================================================================
  function emptyProgress() {
    return {
      attempts: [],
      unitStats: {},
      gradeStats: {},
      totalMathStars: 0,
      totalTests: 0,
      avgTestScore: 0,
    };
  }

  function summarizeLocalAttempts(attempts) {
    const unitStats = {};
    const gradeStats = {};
    let totalMathStars = 0;
    let totalTests = 0;
    let testScoreSum = 0;

    for (const a of attempts) {
      const sc = Number(a.score) || 0;
      const st = Number(a.starsEarned) || 0;
      totalMathStars += st;

      if (!unitStats[a.unitId]) {
        unitStats[a.unitId] = { unitId: a.unitId, grade: Number(a.grade), attempts: 0, bestScore: 0, stars: 0 };
      }
      unitStats[a.unitId].attempts += 1;
      unitStats[a.unitId].stars += st;
      if (sc > unitStats[a.unitId].bestScore) unitStats[a.unitId].bestScore = sc;

      const gKey = String(a.grade);
      if (!gradeStats[gKey]) {
        gradeStats[gKey] = { grade: Number(a.grade), attempts: 0, bestTestScore: null, practicedUnits: [] };
      }
      gradeStats[gKey].attempts += 1;
      if (a.unitId && !String(a.unitId).startsWith("grade_") && !gradeStats[gKey].practicedUnits.includes(a.unitId)) {
        gradeStats[gKey].practicedUnits.push(a.unitId);
      }
      if (a.mode === "grade_test") {
        if (gradeStats[gKey].bestTestScore === null || sc > gradeStats[gKey].bestTestScore) {
          gradeStats[gKey].bestTestScore = sc;
        }
      }
      if (a.mode === "unit_test" || a.mode === "grade_test") {
        totalTests += 1;
        testScoreSum += sc;
      }
    }

    return {
      attempts: attempts.slice(0, 100),
      unitStats,
      gradeStats,
      totalMathStars,
      totalTests,
      avgTestScore: totalTests ? Math.round((testScoreSum / totalTests) * 10) / 10 : 0,
    };
  }

  function loadLocalMathStore() {
    try {
      const raw = localStorage.getItem(LOCAL_MATH_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.attemptsByUser) return parsed;
      }
    } catch {}
    return { attemptsByUser: {} };
  }

  function saveLocalMathStore(obj) {
    try {
      localStorage.setItem(LOCAL_MATH_KEY, JSON.stringify(obj));
    } catch {}
  }

  async function fetchMathProgress(username) {
    if (AUTH && AUTH.getMode() === "server") {
      try {
        const res = await fetch("/api/math/progress", { credentials: "same-origin" });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok) {
            return {
              attempts: data.attempts || [],
              unitStats: data.unitStats || {},
              gradeStats: data.gradeStats || {},
              totalMathStars: Number(data.totalMathStars) || 0,
              totalTests: Number(data.totalTests) || 0,
              avgTestScore: Number(data.avgTestScore) || 0,
            };
          }
        }
      } catch {}
    }
    const store = loadLocalMathStore();
    return summarizeLocalAttempts(store.attemptsByUser[username] || []);
  }

  async function saveMathAttempt(payload) {
    const username = state.user?.username || "guest";
    if (AUTH && AUTH.getMode() === "server") {
      try {
        const res = await fetch("/api/math/record", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && data.progress) {
            state.progress = data.progress;
            if (state.user && state.user.stats && typeof data.starsEarned === "number") {
              state.user.stats.totalStars = (Number(state.user.stats.totalStars) || 0) + data.starsEarned;
            }
            return { score: data.score, starsEarned: data.starsEarned };
          }
        }
      } catch {}
    }

    const totalCount = Math.max(1, Number(payload.totalCount) || 1);
    const correctCount = Math.max(0, Math.min(totalCount, Number(payload.correctCount) || 0));
    const score = Math.round((correctCount / totalCount) * 100) / 10;
    const starsEarned =
      payload.mode === "grade_test"
        ? Math.max(1, Math.round(correctCount * 1.0))
        : Math.max(0, Math.round(correctCount * 0.5 + (score >= 8 ? 2 : 0)));

    const store = loadLocalMathStore();
    if (!store.attemptsByUser[username]) store.attemptsByUser[username] = [];
    store.attemptsByUser[username].unshift({
      id: `math_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      grade: Number(payload.grade) || 1,
      unitId: String(payload.unitId || "grade_1"),
      mode: payload.mode || "mcq",
      score,
      correctCount,
      totalCount,
      starsEarned,
      durationSec: Math.max(0, Math.round(Number(payload.durationSec) || 0)),
      at: new Date().toISOString(),
    });
    if (store.attemptsByUser[username].length > 200) store.attemptsByUser[username].length = 200;
    saveLocalMathStore(store);
    state.progress = summarizeLocalAttempts(store.attemptsByUser[username]);
    return { score, starsEarned };
  }

  // ============================================================================
  // STATE
  // ============================================================================
  const params = new URLSearchParams(window.location.search);
  const paramGrade = Number(params.get("grade"));
  const initialGrade = paramGrade >= 1 && paramGrade <= 5 ? paramGrade : 1;
  const paramTab = ["roadmap", "tests", "stats"].includes(params.get("tab")) ? params.get("tab") : "roadmap";
  const paramUnit = (params.get("unit") || "").trim();
  const paramMode = ["mcq", "formula", "test"].includes(params.get("mode")) ? params.get("mode") : null;

  const state = {
    user: null,
    recentAccounts: [],
    progress: emptyProgress(),
    soundEnabled: localStorage.getItem(SOUND_KEY) !== "false",

    // Auth UI
    authTab: "login",
    authAvatar: "🐼",
    authError: "",

    // Hub UI
    hubTab: paramTab,
    selectedGrade: initialGrade,

    // Popup UI
    popupOpen: false,
    popupMode: "mcq", // 'mcq' | 'formula' | 'unit_test' | 'grade_test'
    popupGrade: 1,
    popupUnitId: null,
    popupTitle: "",
    popupSub: "",
    practiceSet: "random10", // 'random10' | 'part1' | 'part2' | 'all'
    practiceFullCount: 0,
    questions: [],
    qIdx: 0,
    startedAt: 0,
    savedResult: null, // { score, correctCount, totalCount, starsEarned, durationSec }

    // Practice mode state (mcq / formula)
    mcqPicked: null,
    formulaValues: {},
    formulaHintShown: false,
    formulaChecked: null, // true | false | null
    practiceCorrectCount: 0,
    practiceDone: false,

    // Test mode state (unit_test / grade_test)
    testTimeLeft: 600,
    testTimerId: null,
    testAnswers: {}, // { [qIdx]: number (for mcq) | { [slotIdx]: string } (for formula) }
    testSubmitted: false,
    testReviewItems: [],
  };

  function clearTestTimer() {
    if (state.testTimerId) {
      clearInterval(state.testTimerId);
      state.testTimerId = null;
    }
  }

  function startTestTimer() {
    clearTestTimer();
    state.testTimerId = setInterval(() => {
      if (!state.popupOpen || state.testSubmitted) {
        clearTestTimer();
        return;
      }
      state.testTimeLeft -= 1;
      const timerEl = document.getElementById("mp-test-timer");
      if (timerEl) {
        timerEl.textContent = `⏱ ${formatDuration(state.testTimeLeft)}`;
      }
      if (state.testTimeLeft <= 0) {
        clearTestTimer();
        submitCurrentTest(true);
      }
    }, 1000);
  }

  // ============================================================================
  // POPUP LAUNCHERS
  // ============================================================================
  function slicePracticeQuestions(fullList, setChoice) {
    if (!Array.isArray(fullList)) return [];
    if (setChoice === "part1") return fullList.slice(0, 10);
    if (setChoice === "part2") return fullList.length > 10 ? fullList.slice(10) : fullList.slice();
    if (setChoice === "all") return fullList.slice();
    // default: random10
    if (fullList.length <= 10) return fullList.slice();
    const copy = fullList.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 10);
  }

  function openPractice(unitId, mode, setChoice) {
    const u = MD.getUnitById(unitId);
    if (!u) return;
    clearTestTimer();

    const fullList = (mode === "formula" ? u.formula : u.mcq) || [];
    const chosenSet =
      setChoice && ["random10", "part1", "part2", "all"].includes(setChoice)
        ? setChoice
        : fullList.length > 10
        ? "random10"
        : "all";
    const qList = slicePracticeQuestions(fullList, chosenSet);
    state.selectedGrade = u.grade;
    state.popupOpen = true;
    state.popupMode = mode === "formula" ? "formula" : "mcq";
    state.popupGrade = u.grade;
    state.popupUnitId = u.id;
    state.practiceFullCount = fullList.length;
    state.practiceSet = chosenSet;
    state.popupTitle = `${u.icon} ${u.title}`;
    state.popupSub = `Lớp ${u.grade} · Chặng ${u.order} · ${state.popupMode === "formula" ? "Điền công thức" : "Trắc nghiệm 4 đáp án"}`;
    state.questions = qList.map((q) => ({ ...q, kind: state.popupMode, grade: u.grade, unitId: u.id, unitTitle: u.title }));
    state.qIdx = 0;
    state.startedAt = Date.now();
    state.savedResult = null;
    state.mcqPicked = null;
    state.formulaValues = {};
    state.formulaHintShown = false;
    state.formulaChecked = null;
    state.practiceCorrectCount = 0;
    state.practiceDone = false;
    state.testSubmitted = false;

    document.body.classList.add("popup-open");
    renderPopup();
  }

  function openUnitTest(unitId) {
    const u = MD.getUnitById(unitId);
    if (!u) return;
    clearTestTimer();

    const qList = MD.buildUnitTest(unitId, 10);
    state.selectedGrade = u.grade;
    state.popupOpen = true;
    state.popupMode = "unit_test";
    state.popupGrade = u.grade;
    state.popupUnitId = u.id;
    state.popupTitle = `📝 Kiểm tra: ${u.title}`;
    state.popupSub = `Lớp ${u.grade} · Chặng ${u.order} · ${qList.length} câu · 10 phút`;
    state.questions = qList;
    state.qIdx = 0;
    state.startedAt = Date.now();
    state.savedResult = null;
    state.testTimeLeft = 600;
    state.testAnswers = {};
    state.testSubmitted = false;
    state.testReviewItems = [];

    document.body.classList.add("popup-open");
    renderPopup();
    startTestTimer();
  }

  function openGradeTest(gradeNum) {
    const g = MD.GRADES.find((item) => item.grade === Number(gradeNum));
    if (!g) return;
    clearTestTimer();

    const qList = MD.buildGradeTest(g.grade, 15);
    state.selectedGrade = g.grade;
    state.popupOpen = true;
    state.popupMode = "grade_test";
    state.popupGrade = g.grade;
    state.popupUnitId = `grade_${g.grade}`;
    state.popupTitle = `🏆 Kiểm tra Tổng hợp Toán ${g.label}`;
    state.popupSub = `Tổng hợp Toán ${g.label} · ${qList.length} câu · 15 phút`;
    state.questions = qList;
    state.qIdx = 0;
    state.startedAt = Date.now();
    state.savedResult = null;
    state.testTimeLeft = 900;
    state.testAnswers = {};
    state.testSubmitted = false;
    state.testReviewItems = [];

    document.body.classList.add("popup-open");
    renderPopup();
    startTestTimer();
  }

  function closePopup() {
    clearTestTimer();
    state.popupOpen = false;
    document.body.classList.remove("popup-open");
    const popup = document.getElementById("math-popup");
    if (popup) {
      popup.classList.add("hidden");
      popup.innerHTML = "";
    }
    renderHub();
  }

  async function finishPracticeSession() {
    state.practiceDone = true;
    const totalCount = state.questions.length;
    const correctCount = state.practiceCorrectCount;
    const durationSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    playSfx(correctCount / Math.max(1, totalCount) >= 0.6 ? "win" : "correct");
    const res = await saveMathAttempt({
      grade: state.popupGrade,
      unitId: state.popupUnitId,
      mode: state.popupMode,
      correctCount,
      totalCount,
      durationSec,
    });
    state.savedResult = {
      score: res.score,
      correctCount,
      totalCount,
      starsEarned: res.starsEarned,
      durationSec,
    };
    updateHubHeader();
    renderPopup();
  }

  async function submitCurrentTest(autoSubmitted = false) {
    if (state.testSubmitted) return;
    clearTestTimer();
    state.testSubmitted = true;

    let correctCount = 0;
    const review = [];

    state.questions.forEach((q, idx) => {
      const ans = state.testAnswers[idx];
      if (q.kind === "mcq") {
        const picked = typeof ans === "number" ? ans : -1;
        const ok = picked === q.correctIndex;
        if (ok) correctCount += 1;
        review.push({
          idx,
          prompt: q.q,
          ok,
          studentAnswer: picked >= 0 ? `${LETTERS[picked]}. ${q.options[picked]}` : "Bỏ trống",
          correctAnswer: `${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`,
          explain: q.explain || "",
        });
      } else {
        const vals = ans && typeof ans === "object" ? ans : {};
        const ok = isFormulaCorrect(q, vals);
        if (ok) correctCount += 1;
        const slots = getTemplateSlots(q.template);
        const stuParts = slots.map((sIdx) => (vals[sIdx] ? vals[sIdx] : "___")).join(" ; ");
        const corParts = slots.map((sIdx) => (q.answers[sIdx] && q.answers[sIdx][0]) || "").join(" ; ");
        review.push({
          idx,
          prompt: `${q.prompt} (${q.template})`,
          ok,
          studentAnswer: stuParts || "Bỏ trống",
          correctAnswer: corParts,
          explain: q.explain || "",
        });
      }
    });

    const totalCount = Math.max(1, state.questions.length);
    const durationSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    state.testReviewItems = review;
    playSfx(correctCount / totalCount >= 0.5 ? "win" : "wrong");

    const res = await saveMathAttempt({
      grade: state.popupGrade,
      unitId: state.popupUnitId,
      mode: state.popupMode,
      correctCount,
      totalCount,
      durationSec,
    });
    state.savedResult = {
      score: res.score,
      correctCount,
      totalCount,
      starsEarned: res.starsEarned,
      durationSec,
      autoSubmitted,
    };
    updateHubHeader();
    renderPopup();
  }

  // ============================================================================
  // RENDER: AUTH SCREEN
  // ============================================================================
  function renderAuth() {
    const authEl = document.getElementById("math-auth-screen");
    const hubEl = document.getElementById("math-hub");
    if (!authEl || !hubEl) return;
    hubEl.classList.add("hidden");
    authEl.classList.remove("hidden");

    const isReg = state.authTab === "register";
    authEl.innerHTML = `
      <div class="auth-card">
        <div class="auth-header">
          <span class="role-badge practice">🔢 ESmart-Learning · TOÁN TIỂU HỌC 1–5</span>
          <h1 class="auth-title">Đăng nhập Học sinh</h1>
          <p class="auth-sub">Lưu điểm kiểm tra, sao thưởng và tiến độ học Toán Tiểu học Lớp 1–5.</p>
        </div>

        <div class="auth-mode-tabs" role="tablist">
          <button type="button" data-act="auth-tab" data-tab="login" class="auth-tab-btn ${!isReg ? "is-active" : ""}">Đăng nhập</button>
          <button type="button" data-act="auth-tab" data-tab="register" class="auth-tab-btn ${isReg ? "is-active" : ""}">Tạo tài khoản mới</button>
        </div>

        <form id="math-auth-form" class="form-stack" style="border-top:none;padding-top:0;">
          <div>
            <label for="math-username" class="field-label">Tên đăng nhập học sinh</label>
            <input id="math-username" type="text" class="text-input" value="${!isReg ? "demo" : ""}" placeholder="Ví dụ: beminh" required minlength="3" maxlength="24" />
          </div>
          ${
            isReg
              ? `<div>
                  <label for="math-displayname" class="field-label">Tên hiển thị của em</label>
                  <input id="math-displayname" type="text" class="text-input" placeholder="Ví dụ: Bé Minh" maxlength="40" required />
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
                ? `<label for="math-pin" class="field-label">Mã PIN / Mật khẩu (tối thiểu 12 ký tự)</label>
                   <input id="math-pin" type="password" class="text-input" value="" placeholder="Tối thiểu 12 ký tự (Chữ hoa, thường &amp; ký tự đặc biệt)..." required minlength="12" maxlength="128" />
                   <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Yêu cầu: tối thiểu 12 ký tự, gồm chữ hoa (A–Z), chữ thường (a–z) và ít nhất 1 ký tự đặc biệt (!@#$%^&amp;*...).</div>`
                : `<label for="math-pin" class="field-label">Mã PIN / Mật khẩu (Demo: <code>1234</code>)</label>
                   <input id="math-pin" type="password" class="text-input" value="1234" placeholder="Nhập mã PIN / mật khẩu..." required maxlength="128" />`
            }
          </div>
          <div class="form-error" role="alert">${esc(state.authError)}</div>
          <button type="submit" class="btn btn-coral" style="min-height:44px;">${isReg ? "Đăng ký &amp; Vào học Toán ➔" : "Đăng nhập học Toán ➔"}</button>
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

        <div style="text-align:center;">
          <a href="/student-login.html" class="btn btn-outline btn-sm">⬅ Về Cổng Học sinh</a>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // RENDER: HUB HEADER & TABS
  // ============================================================================
  function updateHubHeader() {
    if (!state.user) return;
    const avEl = document.getElementById("math-user-avatar");
    const nameEl = document.getElementById("math-user-name");
    const subEl = document.getElementById("math-user-sub");
    const starsEl = document.getElementById("math-stars-pill");
    const soundBtn = document.getElementById("math-sound-btn");

    if (avEl) avEl.textContent = state.user.avatar || "🐯";
    if (nameEl) nameEl.textContent = state.user.displayName || state.user.username;
    if (subEl) subEl.textContent = `Toán Lớp ${state.selectedGrade} · ${state.progress.totalTests || 0} bài KT`;
    if (starsEl) starsEl.textContent = `⭐ ${state.progress.totalMathStars || 0}`;
    if (soundBtn) {
      soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
      soundBtn.textContent = state.soundEnabled ? "🔊" : "🔇";
    }
  }

  function renderRoadmapTab() {
    const gradeMeta = MD.GRADES.find((g) => g.grade === state.selectedGrade) || MD.GRADES[0];
    const units = MD.getUnitsByGrade(gradeMeta.grade);
    const gStat = state.progress.gradeStats?.[String(gradeMeta.grade)] || null;

    const gradeTabsHtml = `
      <div class="grade-tabs-bar" role="tablist" aria-label="Chọn lớp học Toán">
        ${MD.GRADES.map((g) => {
          const active = g.grade === gradeMeta.grade;
          const style = active ? `background:${g.accent};border-color:${g.accent};` : "";
          return `
            <button type="button" data-act="select-grade" data-grade="${g.grade}" class="grade-tab-btn ${active ? "is-active" : ""}" style="${style}" role="tab" aria-selected="${active}">
              <span class="gt-icon">${esc(g.icon)}</span>
              <span class="gt-label">${esc(g.label)}</span>
              <span class="gt-age">${esc(g.age)}</span>
            </button>`;
        }).join("")}
      </div>
    `;

    const heroHtml = `
      <section class="grade-hero-banner" style="background:${gradeMeta.softBg};border-color:${gradeMeta.accent};">
        <div class="grade-hero-left">
          <div class="grade-hero-icon" style="border-color:${gradeMeta.accent};">${esc(gradeMeta.icon)}</div>
          <div>
            <h1 class="grade-hero-title">Toán ${esc(gradeMeta.label)} · Lộ trình Luyện tập &amp; Kiểm tra</h1>
            <p class="grade-hero-desc">${esc(gradeMeta.desc)}</p>
            ${
              gStat && gStat.bestTestScore !== null
                ? `<div style="margin-top:6px;font-size:12px;font-weight:800;color:${gradeMeta.accent};">🏅 Điểm kiểm tra tổng hợp cao nhất: ${gStat.bestTestScore}/10</div>`
                : ""
            }
          </div>
        </div>
        <button type="button" data-act="start-grade-test" data-grade="${gradeMeta.grade}" class="btn btn-coral" style="min-height:44px;flex-shrink:0;">
          🏆 Kiểm tra Tổng hợp ${esc(gradeMeta.label)} (15 câu · 15 phút)
        </button>
      </section>
    `;

    const unitsHtml = `
      <section class="roadmap-grid" aria-label="Lộ trình bài tập Toán ${esc(gradeMeta.label)}">
        ${units
          .map((u) => {
            const st = state.progress.unitStats?.[u.id];
            const mcqCount = (u.mcq || []).length;
            const formCount = (u.formula || []).length;
            return `
              <article class="unit-card">
                <div class="unit-card-head">
                  <div>
                    <span class="unit-step-badge" style="background:${gradeMeta.accent};">Chặng ${u.order} · ${esc(gradeMeta.label)}</span>
                    <h2 class="unit-title">${esc(u.title)}</h2>
                  </div>
                  <div class="unit-icon" aria-hidden="true">${esc(u.icon)}</div>
                </div>
                <p class="unit-summary">${esc(u.summary)}</p>
                <div class="formula-pills-wrap">
                  ${(u.keyFormulas || []).map((f) => `<span class="formula-pill">${esc(f)}</span>`).join("")}
                </div>
                <div class="unit-score-meta">
                  <span>${mcqCount} trắc nghiệm · ${formCount} điền công thức</span>
                  ${
                    st
                      ? `<span style="color:#15803D;">Cao nhất: ${st.bestScore}/10 · ${st.attempts} lần</span>`
                      : `<span>Chưa luyện</span>`
                  }
                </div>
                <div class="unit-actions-row">
                  <button type="button" data-act="open-practice" data-unit="${esc(u.id)}" data-mode="mcq" class="btn btn-primary">🎯 Trắc nghiệm</button>
                  <button type="button" data-act="open-practice" data-unit="${esc(u.id)}" data-mode="formula" class="btn btn-green">🧩 Điền công thức</button>
                  <button type="button" data-act="start-unit-test" data-unit="${esc(u.id)}" class="btn btn-coral btn-unit-test">📝 Kiểm tra</button>
                </div>
              </article>
            `;
          })
          .join("")}
      </section>
    `;

    return gradeTabsHtml + heroHtml + unitsHtml;
  }

  function renderTestsTab() {
    const gradeCards = MD.GRADES.map((g) => {
      const gs = state.progress.gradeStats?.[String(g.grade)];
      const bestTxt = gs && gs.bestTestScore !== null ? `Cao nhất: ${gs.bestTestScore}/10` : "Chưa thi";
      return `
        <article class="unit-card" style="border-color:${g.accent};background:${g.softBg};">
          <div class="unit-card-head">
            <div>
              <span class="unit-step-badge" style="background:${g.accent};">KIỂM TRA TỔNG HỢP</span>
              <h3 class="unit-title">Đề thi Toán ${esc(g.label)}</h3>
            </div>
            <div class="unit-icon">${esc(g.icon)}</div>
          </div>
          <p class="unit-summary">15 câu hỏi trộn Trắc nghiệm 4 đáp án &amp; Điền công thức · Thời gian 15 phút.</p>
          <div class="unit-score-meta">
            <span>${esc(g.age)}</span>
            <strong style="color:${g.accent};">${bestTxt}</strong>
          </div>
          <button type="button" data-act="start-grade-test" data-grade="${g.grade}" class="btn btn-coral" style="min-height:42px;">Bắt đầu thi ${esc(g.label)} ➔</button>
        </article>
      `;
    }).join("");

    const unitTestSections = MD.GRADES.map((g) => {
      const units = MD.getUnitsByGrade(g.grade);
      return `
        <section class="stats-panel">
          <div class="stats-panel-head">
            <h3 class="stats-panel-title">${esc(g.icon)} Bài kiểm tra theo chặng · ${esc(g.label)} (10 câu · 10 phút)</h3>
          </div>
          <div class="roadmap-grid">
            ${units
              .map((u) => {
                const st = state.progress.unitStats?.[u.id];
                return `
                  <article class="unit-card">
                    <div class="unit-card-head">
                      <div>
                        <span class="unit-step-badge" style="background:${g.accent};">Chặng ${u.order}</span>
                        <h4 class="unit-title">${esc(u.title)}</h4>
                      </div>
                      <span class="unit-icon">${esc(u.icon)}</span>
                    </div>
                    <div class="unit-score-meta">
                      <span>10 câu · 10 phút</span>
                      <span>${st ? `Điểm cao nhất: <strong>${st.bestScore}/10</strong> (${st.attempts} lần)` : "Chưa làm"}</span>
                    </div>
                    <button type="button" data-act="start-unit-test" data-unit="${esc(u.id)}" class="btn btn-primary" style="min-height:40px;">📝 Làm bài kiểm tra</button>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    }).join("");

    return `
      <div class="hub-hero-bar">
        <div>
          <h1 class="hub-hero-title">📝 Phòng Kiểm Tra Toán Tiểu Học (Lớp 1–5)</h1>
          <p class="hub-hero-sub">5 Đề tổng hợp cuối lớp (15 câu · 15 phút) và ${MD.UNITS.length} bài kiểm tra từng chặng (10 câu · 10 phút).</p>
        </div>
      </div>
      <section class="roadmap-grid">${gradeCards}</section>
      ${unitTestSections}
    `;
  }

  function renderStatsTab() {
    const p = state.progress;
    const totalUnits = MD.UNITS.length || 23;
    const practicedUnitIds = new Set();
    Object.values(p.gradeStats || {}).forEach((gs) => {
      (gs.practicedUnits || []).forEach((uid) => practicedUnitIds.add(uid));
    });

    const gradeBars = MD.GRADES.map((g) => {
      const units = MD.getUnitsByGrade(g.grade);
      const gs = p.gradeStats?.[String(g.grade)] || { practicedUnits: [], bestTestScore: null };
      const doneCount = (gs.practicedUnits || []).length;
      const pct = units.length ? Math.round((doneCount / units.length) * 100) : 0;
      return `
        <div style="display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;color:var(--navy);">
            <span>${esc(g.icon)} ${esc(g.label)} (${doneCount}/${units.length} chặng)</span>
            <span style="color:${g.accent};">${gs.bestTestScore !== null ? `Đề tổng hợp: ${gs.bestTestScore}/10` : `${pct}%`}</span>
          </div>
          <div class="topic-progress-bar" style="height:10px;">
            <div class="topic-progress-fill" style="width:${pct}%;background:${g.accent};"></div>
          </div>
        </div>
      `;
    }).join("");

    const recentHtml = (p.attempts || []).length
      ? `<div style="display:flex;flex-direction:column;gap:8px;">
          ${(p.attempts || [])
            .slice(0, 20)
            .map((a) => {
              const u = MD.getUnitById(a.unitId);
              const title = u ? `Lớp ${a.grade} · ${u.title}` : `Đề Tổng hợp Toán Lớp ${a.grade}`;
              const tone = scoreTone(a.score);
              return `
                <div class="test-review-item ${a.score >= 5 ? "is-ok" : "is-bad"}" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                  <div>
                    <div style="font-weight:800;color:var(--navy);">${esc(title)}</div>
                    <div style="font-size:12px;color:var(--ink-muted);">${modeLabel(a.mode)} · ${a.correctCount}/${a.totalCount} câu đúng · ${formatDuration(a.durationSec)} · ${formatShortTime(a.at)}</div>
                  </div>
                  <div style="text-align:right;">
                    <div style="font-size:16px;font-weight:800;color:${tone.color};">${a.score}/10</div>
                    <div style="font-size:11px;font-weight:700;color:#854D0E;">+${a.starsEarned} ⭐</div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>`
      : `<div style="text-align:center;padding:24px;color:var(--ink-muted);font-size:14px;">Em chưa làm bài tập Toán nào. Hãy quay lại <strong>Lộ trình</strong> để bắt đầu nhé!</div>`;

    return `
      <div class="stats-dashboard">
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Tổng sao Toán</div>
            <div class="kpi-val">⭐ ${p.totalMathStars || 0}</div>
            <div class="kpi-foot">Tích lũy từ mọi bài luyện</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Bài kiểm tra đã làm</div>
            <div class="kpi-val">📝 ${p.totalTests || 0}</div>
            <div class="kpi-foot">Chặng &amp; Tổng hợp</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Điểm TB kiểm tra</div>
            <div class="kpi-val">${p.avgTestScore || 0}<span class="kpi-sub"> / 10</span></div>
            <div class="kpi-foot">Trung bình các lần thi</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Chặng đã luyện</div>
            <div class="kpi-val">${practicedUnitIds.size}<span class="kpi-sub"> / ${totalUnits}</span></div>
            <div class="kpi-foot">Lớp 1 đến Lớp 5</div>
          </div>
        </div>

        <section class="stats-panel">
          <div class="stats-panel-head">
            <h2 class="stats-panel-title">📈 Tiến độ theo từng Lớp (1–5)</h2>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">${gradeBars}</div>
        </section>

        <section class="stats-panel">
          <div class="stats-panel-head">
            <h2 class="stats-panel-title">🕒 Lịch sử làm bài Toán gần đây</h2>
          </div>
          ${recentHtml}
        </section>
      </div>
    `;
  }

  function renderHub() {
    const authEl = document.getElementById("math-auth-screen");
    const hubEl = document.getElementById("math-hub");
    if (!authEl || !hubEl) return;
    if (!state.user) return renderAuth();

    authEl.classList.add("hidden");
    hubEl.classList.remove("hidden");
    updateHubHeader();

    document.querySelectorAll("[data-math-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mathTab === state.hubTab);
    });

    const main = document.getElementById("math-hub-main");
    if (!main) return;
    if (state.hubTab === "tests") {
      main.innerHTML = renderTestsTab();
    } else if (state.hubTab === "stats") {
      main.innerHTML = renderStatsTab();
    } else {
      main.innerHTML = renderRoadmapTab();
    }
  }

  // ============================================================================
  // RENDER: FULLSCREEN EXERCISE & TEST POPUP
  // ============================================================================
  function renderFormulaTemplate(item, valuesObj, showGrading, isTestMode) {
    const template = String(item.template || "");
    const parts = template.split(/(\[\d+\])/g);
    return parts
      .map((part) => {
        const m = part.match(/^\[(\d+)\]$/);
        if (!m) return `<span>${esc(part)}</span>`;
        const slotIdx = Number(m[1]);
        const val = valuesObj[slotIdx] || "";
        let cls = "formula-slot";
        if (showGrading) {
          cls += isSlotCorrect(item, slotIdx, val) ? " is-correct" : " is-wrong";
        }
        const disabled = showGrading && !isTestMode ? "disabled" : "";
        return `<input type="text" inputmode="text" autocomplete="off" class="${cls}" data-slot-idx="${slotIdx}" value="${esc(val)}" placeholder="?" aria-label="Ô trống ${slotIdx + 1}" ${disabled} />`;
      })
      .join("");
  }

  function renderMcqBody(q, picked, graded) {
    const visualHtml = q.visual ? MV.renderVisual(q.visual) : "";
    const optsHtml = (q.options || [])
      .map((opt, idx) => {
        let cls = "math-opt-btn";
        if (graded) {
          if (idx === q.correctIndex) cls += " is-correct";
          else if (idx === picked && picked !== q.correctIndex) cls += " is-wrong";
        } else if (picked === idx) {
          cls += " is-picked";
        }
        return `
          <button type="button" class="${cls}" data-act="pick-mcq" data-opt-idx="${idx}" ${graded ? "disabled" : ""}>
            <span class="math-opt-badge">${LETTERS[idx]}</span>
            <span>${esc(opt)}</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="math-q-card">
        ${visualHtml}
        <p class="math-q-text">${esc(q.q)}</p>
        <div class="math-opts-grid">${optsHtml}</div>
      </div>
    `;
  }

  function renderFormulaBody(q, valuesObj, showGrading, isTestMode) {
    const visualHtml = q.visual ? MV.renderVisual(q.visual) : "";
    const chipsHtml = (q.chips || [])
      .map(
        (ch) =>
          `<button type="button" class="math-chip-btn" data-act="tap-chip" data-chip="${esc(ch)}" ${
            showGrading && !isTestMode ? "disabled" : ""
          }>${esc(ch)}</button>`
      )
      .join("");

    return `
      <div class="math-q-card">
        ${visualHtml}
        <p class="math-q-text">${esc(q.prompt)}</p>
        <div class="formula-board">${renderFormulaTemplate(q, valuesObj, showGrading, isTestMode)}</div>
        ${chipsHtml ? `<div class="math-chips-row">${chipsHtml}</div>` : ""}
        ${
          !isTestMode && q.hint
            ? `<div style="display:flex;justify-content:center;gap:8px;">
                 <button type="button" data-act="toggle-hint" class="btn btn-outline btn-sm">${state.formulaHintShown ? "🙈 Ẩn gợi ý" : "💡 Gợi ý"}</button>
               </div>
               ${
                 state.formulaHintShown
                   ? `<div style="background:var(--sky-soft);border:1px solid var(--sky);border-radius:10px;padding:10px 12px;font-size:13px;font-weight:700;color:var(--navy);text-align:center;">💡 ${esc(q.hint)}</div>`
                   : ""
               }`
            : ""
        }
      </div>
    `;
  }

  function renderPopup() {
    const popup = document.getElementById("math-popup");
    if (!popup || !state.popupOpen) return;
    popup.classList.remove("hidden");

    const isTest = state.popupMode === "unit_test" || state.popupMode === "grade_test";
    const total = state.questions.length;
    const setSelectHtml =
      !isTest && state.practiceFullCount > 10
        ? `<select id="mp-set-select" class="popup-set-select" aria-label="Chọn bộ câu hỏi">
             <option value="random10" ${state.practiceSet === "random10" ? "selected" : ""}>🎲 10 câu ngẫu nhiên</option>
             <option value="part1" ${state.practiceSet === "part1" ? "selected" : ""}>📘 Phần 1 (1–10)</option>
             <option value="part2" ${state.practiceSet === "part2" ? "selected" : ""}>📗 Phần 2 (11–${state.practiceFullCount})</option>
             <option value="all" ${state.practiceSet === "all" ? "selected" : ""}>📚 Tất cả (${state.practiceFullCount} câu)</option>
           </select>`
        : "";
    const headerRight = isTest && !state.testSubmitted
      ? `<span id="mp-test-timer" class="test-timer-pill">⏱ ${formatDuration(state.testTimeLeft)}</span>`
      : `${setSelectHtml}<span class="stat-pill stars">⭐ ${state.progress.totalMathStars || 0}</span>`;

    let bodyHtml = "";

    if (!isTest && state.practiceDone) {
      const r = state.savedResult || { score: 0, correctCount: state.practiceCorrectCount, totalCount: total, starsEarned: 0, durationSec: 0 };
      const tone = scoreTone(r.score);
      bodyHtml = `
        <div class="math-q-card" style="text-align:center;align-items:center;padding:24px 18px;">
          <div style="font-size:48px;line-height:1;">${tone.icon}</div>
          <h2 style="margin:0;color:var(--navy);font-size:22px;">${esc(tone.label)}</h2>
          <div style="font-size:32px;font-weight:800;color:${tone.color};">${r.score} / 10 điểm</div>
          <p style="margin:0;color:var(--ink-muted);font-weight:700;">
            Đúng <strong>${r.correctCount}/${r.totalCount}</strong> câu · Thời gian ${formatDuration(r.durationSec)} · Nhận <strong>+${r.starsEarned} ⭐</strong>
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px;">
            <button type="button" data-act="retry-session" class="btn btn-primary">🔄 Làm lại bài này</button>
            <button type="button" data-act="start-unit-test" data-unit="${esc(state.popupUnitId)}" class="btn btn-coral">📝 Làm bài kiểm tra Chặng</button>
            <button type="button" data-act="close-popup" class="btn btn-outline">Về Lộ trình</button>
          </div>
        </div>
      `;
    } else if (isTest && state.testSubmitted) {
      const r = state.savedResult || { score: 0, correctCount: 0, totalCount: total, starsEarned: 0, durationSec: 0 };
      const tone = scoreTone(r.score);
      bodyHtml = `
        <div class="math-q-card" style="text-align:center;align-items:center;padding:22px 16px;">
          <div style="font-size:46px;line-height:1;">${tone.icon}</div>
          <h2 style="margin:0;color:var(--navy);font-size:22px;">${r.autoSubmitted ? "Hết giờ! Đã tự động nộp bài" : esc(tone.label)}</h2>
          <div style="font-size:34px;font-weight:800;color:${tone.color};">${r.score} / 10 điểm</div>
          <p style="margin:0;color:var(--ink-muted);font-weight:700;">
            Đúng <strong>${r.correctCount}/${r.totalCount}</strong> câu · Thời gian ${formatDuration(r.durationSec)} · Nhận <strong>+${r.starsEarned} ⭐</strong>
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
            <button type="button" data-act="retry-session" class="btn btn-primary">🔄 Thi lại</button>
            <button type="button" data-act="close-popup" class="btn btn-outline">Đóng &amp; Về Lộ trình</button>
          </div>
          <div class="test-review-list">
            <h3 style="margin:8px 0 2px;font-size:15px;color:var(--navy);">Chi tiết chấm bài (${r.totalCount} câu)</h3>
            ${state.testReviewItems
              .map(
                (item) => `
                <div class="test-review-item ${item.ok ? "is-ok" : "is-bad"}">
                  <div style="font-weight:800;color:var(--navy);">Câu ${item.idx + 1}: ${item.ok ? "✅" : "❌"} ${esc(item.prompt)}</div>
                  <div style="margin-top:4px;">Em trả lời: <strong>${esc(item.studentAnswer)}</strong></div>
                  ${!item.ok ? `<div>Đáp án đúng: <strong style="color:#166534;">${esc(item.correctAnswer)}</strong></div>` : ""}
                  ${item.explain ? `<div style="margin-top:4px;font-size:12px;color:var(--ink-body);">💡 ${esc(item.explain)}</div>` : ""}
                </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else if (!total) {
      bodyHtml = `<div class="math-q-card"><p class="math-q-text">Chưa có câu hỏi cho mục này.</p></div>`;
    } else if (isTest) {
      const q = state.questions[state.qIdx];
      const ans = state.testAnswers[state.qIdx];
      const stripHtml = `
        <div class="test-q-strip" role="navigation" aria-label="Danh sách câu hỏi">
          ${state.questions
            .map((item, idx) => {
              const a = state.testAnswers[idx];
              const answered =
                item.kind === "mcq"
                  ? typeof a === "number"
                  : a && Object.values(a).some((v) => String(v || "").trim().length > 0);
              return `<button type="button" data-act="jump-q" data-q-idx="${idx}" class="test-q-dot ${idx === state.qIdx ? "is-current" : answered ? "is-answered" : ""}">${idx + 1}</button>`;
            })
            .join("")}
        </div>
      `;

      const qContent =
        q.kind === "mcq"
          ? renderMcqBody(q, typeof ans === "number" ? ans : null, false)
          : renderFormulaBody(q, ans && typeof ans === "object" ? ans : {}, false, true);

      const answeredCount = state.questions.filter((item, idx) => {
        const a = state.testAnswers[idx];
        return item.kind === "mcq"
          ? typeof a === "number"
          : a && Object.values(a).some((v) => String(v || "").trim().length > 0);
      }).length;

      bodyHtml = `
        <div class="popup-toolbar">
          <span class="popup-progress-txt">Câu ${state.qIdx + 1} / ${total} · Đã làm ${answeredCount}/${total}</span>
          <span class="meta-chip">${q.kind === "mcq" ? "🎯 Trắc nghiệm" : "🧩 Điền công thức"}</span>
        </div>
        ${stripHtml}
        ${qContent}
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-top:4px;">
          <button type="button" data-act="prev-q" class="btn btn-outline" ${state.qIdx === 0 ? "disabled" : ""}>⬅ Câu trước</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              state.qIdx < total - 1
                ? `<button type="button" data-act="next-q" class="btn btn-primary">Câu tiếp ➔</button>`
                : ""
            }
            <button type="button" data-act="submit-test" class="btn btn-coral">✅ Nộp bài &amp; Chấm điểm</button>
          </div>
        </div>
      `;
    } else if (state.popupMode === "mcq") {
      const q = state.questions[state.qIdx];
      const graded = state.mcqPicked !== null;
      const isOk = graded && state.mcqPicked === q.correctIndex;
      bodyHtml = `
        <div class="popup-toolbar">
          <span class="popup-progress-txt">Câu ${state.qIdx + 1} / ${total} · Đúng ${state.practiceCorrectCount}</span>
          <span class="meta-chip">Phím tắt: 1–4</span>
        </div>
        ${renderMcqBody(q, state.mcqPicked, graded)}
        ${
          graded
            ? `<div class="test-review-item ${isOk ? "is-ok" : "is-bad"}" style="font-size:14px;">
                 <div style="font-weight:800;">${isOk ? "🎉 Chính xác!" : `❌ Chưa đúng rồi. Đáp án đúng là ${LETTERS[q.correctIndex]}. ${esc(q.options[q.correctIndex])}`}</div>
                 ${q.explain ? `<div style="margin-top:4px;">💡 ${esc(q.explain)}</div>` : ""}
               </div>
               <div style="display:flex;justify-content:flex-end;">
                 <button type="button" data-act="next-practice" class="btn btn-coral" style="min-height:44px;">${state.qIdx < total - 1 ? "Câu tiếp theo ➔" : "Xem tổng kết 🏆"}</button>
               </div>`
            : ""
        }
      `;
    } else {
      // Formula practice mode
      const q = state.questions[state.qIdx];
      const graded = state.formulaChecked !== null;
      const isOk = state.formulaChecked === true;
      bodyHtml = `
        <div class="popup-toolbar">
          <span class="popup-progress-txt">Câu ${state.qIdx + 1} / ${total} · Đúng ${state.practiceCorrectCount}</span>
          <span class="meta-chip">🧩 Chạm thẻ số hoặc gõ trực tiếp</span>
        </div>
        ${renderFormulaBody(q, state.formulaValues, graded, false)}
        ${
          !graded
            ? `<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                 <button type="button" data-act="clear-formula" class="btn btn-outline">Xóa ô</button>
                 <button type="button" data-act="check-formula" class="btn btn-coral" style="min-height:44px;">✅ Kiểm tra</button>
               </div>`
            : `<div class="test-review-item ${isOk ? "is-ok" : "is-bad"}" style="font-size:14px;">
                 <div style="font-weight:800;">${isOk ? "🎉 Tuyệt vời! Công thức chính xác!" : `❌ Chưa chính xác. Đáp án: ${getTemplateSlots(q.template).map((si) => (q.answers[si] && q.answers[si][0]) || "").join(" ; ")}`}</div>
                 ${q.explain ? `<div style="margin-top:4px;">💡 ${esc(q.explain)}</div>` : ""}
               </div>
               <div style="display:flex;justify-content:flex-end;">
                 <button type="button" data-act="next-practice" class="btn btn-coral" style="min-height:44px;">${state.qIdx < total - 1 ? "Câu tiếp theo ➔" : "Xem tổng kết 🏆"}</button>
               </div>`
        }
      `;
    }

    popup.innerHTML = `
      <div class="popup-topbar">
        <div class="popup-left">
          <button type="button" data-act="close-popup" class="popup-close-btn" aria-label="Đóng">✕</button>
          <div class="popup-title-wrap">
            <h2 id="mp-title" class="popup-topic-title">${esc(state.popupTitle)}</h2>
            <div class="popup-sub-meta">${esc(state.popupSub)}</div>
          </div>
        </div>
        <div class="popup-controls">
          ${headerRight}
        </div>
      </div>
      <div class="popup-body">
        <div class="popup-stage">
          ${bodyHtml}
        </div>
      </div>
    `;
  }

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================
  function fillFormulaChip(chipVal) {
    const popup = document.getElementById("math-popup");
    const inputs = popup ? Array.from(popup.querySelectorAll(".formula-slot:not(:disabled)")) : [];
    const targetInput =
      inputs.find((inp) => !String(inp.value || "").trim()) || inputs[0];
    if (!targetInput) return;

    const slotIdx = Number(targetInput.dataset.slotIdx);
    targetInput.value = chipVal;
    if (state.popupMode === "unit_test" || state.popupMode === "grade_test") {
      if (!state.testAnswers[state.qIdx] || typeof state.testAnswers[state.qIdx] !== "object") {
        state.testAnswers[state.qIdx] = {};
      }
      state.testAnswers[state.qIdx][slotIdx] = chipVal;
    } else {
      state.formulaValues[slotIdx] = chipVal;
    }
    targetInput.focus();
  }

  document.addEventListener("input", (e) => {
    const slot = e.target.closest(".formula-slot");
    if (!slot || !state.popupOpen) return;
    const slotIdx = Number(slot.dataset.slotIdx);
    const val = slot.value;
    if (state.popupMode === "unit_test" || state.popupMode === "grade_test") {
      if (!state.testAnswers[state.qIdx] || typeof state.testAnswers[state.qIdx] !== "object") {
        state.testAnswers[state.qIdx] = {};
      }
      state.testAnswers[state.qIdx][slotIdx] = val;
    } else {
      state.formulaValues[slotIdx] = val;
    }
  });

  document.addEventListener("click", async (e) => {
    // Topbar/bottom nav tabs
    const tabBtn = e.target.closest("[data-math-tab]");
    if (tabBtn) {
      state.hubTab = tabBtn.dataset.mathTab;
      renderHub();
      return;
    }

    if (e.target.closest("#math-sound-btn")) {
      state.soundEnabled = !state.soundEnabled;
      localStorage.setItem(SOUND_KEY, String(state.soundEnabled));
      updateHubHeader();
      return;
    }

    const t = e.target.closest("[data-act]");
    if (!t) return;
    const act = t.dataset.act;

    if (act === "auth-tab") {
      state.authTab = t.dataset.tab;
      state.authError = "";
      renderAuth();
    } else if (act === "pick-avatar") {
      state.authAvatar = t.dataset.av;
      renderAuth();
    } else if (act === "fill-user") {
      const u = document.getElementById("math-username");
      const p = document.getElementById("math-pin");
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
        state.progress = await fetchMathProgress(state.user.username);
        renderHub();
      } else {
        state.authError = res.error;
        renderAuth();
      }
    } else if (act === "select-grade") {
      state.selectedGrade = Number(t.dataset.grade) || 1;
      renderHub();
    } else if (act === "open-practice") {
      openPractice(t.dataset.unit, t.dataset.mode);
    } else if (act === "start-unit-test") {
      openUnitTest(t.dataset.unit);
    } else if (act === "start-grade-test") {
      openGradeTest(Number(t.dataset.grade) || state.selectedGrade);
    } else if (act === "close-popup") {
      closePopup();
    } else if (act === "pick-mcq") {
      const idx = Number(t.dataset.optIdx);
      const isTest = state.popupMode === "unit_test" || state.popupMode === "grade_test";
      if (isTest) {
        if (state.testSubmitted) return;
        state.testAnswers[state.qIdx] = idx;
        renderPopup();
      } else {
        if (state.mcqPicked !== null) return;
        state.mcqPicked = idx;
        const q = state.questions[state.qIdx];
        if (q && idx === q.correctIndex) {
          state.practiceCorrectCount += 1;
          playSfx("correct");
        } else {
          playSfx("wrong");
        }
        renderPopup();
      }
    } else if (act === "tap-chip") {
      fillFormulaChip(t.dataset.chip || "");
    } else if (act === "toggle-hint") {
      state.formulaHintShown = !state.formulaHintShown;
      renderPopup();
    } else if (act === "clear-formula") {
      state.formulaValues = {};
      renderPopup();
    } else if (act === "check-formula") {
      if (state.formulaChecked !== null) return;
      const q = state.questions[state.qIdx];
      const ok = q && isFormulaCorrect(q, state.formulaValues);
      state.formulaChecked = Boolean(ok);
      if (ok) {
        state.practiceCorrectCount += 1;
        playSfx("correct");
      } else {
        playSfx("wrong");
      }
      renderPopup();
    } else if (act === "next-practice") {
      if (state.qIdx < state.questions.length - 1) {
        state.qIdx += 1;
        state.mcqPicked = null;
        state.formulaValues = {};
        state.formulaHintShown = false;
        state.formulaChecked = null;
        renderPopup();
      } else {
        await finishPracticeSession();
      }
    } else if (act === "jump-q") {
      state.qIdx = Math.max(0, Math.min(state.questions.length - 1, Number(t.dataset.qIdx) || 0));
      renderPopup();
    } else if (act === "prev-q") {
      if (state.qIdx > 0) {
        state.qIdx -= 1;
        renderPopup();
      }
    } else if (act === "next-q") {
      if (state.qIdx < state.questions.length - 1) {
        state.qIdx += 1;
        renderPopup();
      }
    } else if (act === "submit-test") {
      await submitCurrentTest(false);
    } else if (act === "retry-session") {
      if (state.popupMode === "grade_test") openGradeTest(state.popupGrade);
      else if (state.popupMode === "unit_test") openUnitTest(state.popupUnitId);
      else openPractice(state.popupUnitId, state.popupMode, state.practiceSet);
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "mp-set-select" && state.popupOpen) {
      openPractice(state.popupUnitId, state.popupMode, e.target.value);
    }
  });

  document.addEventListener("submit", async (e) => {
    if (e.target.id !== "math-auth-form") return;
    e.preventDefault();
    const uname = (document.getElementById("math-username")?.value || "").trim();
    const pin = (document.getElementById("math-pin")?.value || "").trim();

    if (state.authTab === "register") {
      const displayName = (document.getElementById("math-displayname")?.value || "").trim();
      const res = await AUTH.register({ username: uname, pin, displayName, avatar: state.authAvatar });
      if (res.ok) {
        state.user = res.user;
        state.authError = "";
        state.progress = await fetchMathProgress(state.user.username);
        renderHub();
      } else {
        state.authError = res.error;
        renderAuth();
      }
    } else {
      const res = await AUTH.login({ username: uname, pin });
      if (res.ok) {
        state.user = res.user;
        state.authError = "";
        state.progress = await fetchMathProgress(state.user.username);
        renderHub();
      } else {
        state.authError = res.error;
        renderAuth();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!state.popupOpen) return;
    if (e.key === "Escape") {
      closePopup();
      return;
    }
    const isTest = state.popupMode === "unit_test" || state.popupMode === "grade_test";
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")) return;

    if (!isTest && state.popupMode === "mcq" && !state.practiceDone && state.mcqPicked === null) {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) {
        const q = state.questions[state.qIdx];
        if (q && q.options && q.options[n - 1] !== undefined) {
          state.mcqPicked = n - 1;
          if (n - 1 === q.correctIndex) {
            state.practiceCorrectCount += 1;
            playSfx("correct");
          } else {
            playSfx("wrong");
          }
          renderPopup();
        }
      }
    }
  });

  // ============================================================================
  // BOOTSTRAP
  // ============================================================================
  async function boot() {
    if (!AUTH) return;
    const info = await AUTH.init();
    state.recentAccounts = info.accounts || [];
    state.user = info.user || null;

    if (state.user) {
      state.progress = await fetchMathProgress(state.user.username);
      renderHub();
      if (paramUnit && paramMode) {
        if (paramMode === "test") openUnitTest(paramUnit);
        else openPractice(paramUnit, paramMode);
      }
    } else {
      renderAuth();
    }
  }

  boot();
})();
