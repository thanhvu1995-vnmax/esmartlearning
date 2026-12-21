(function () {
  "use strict";

  const DATA = window.IGEM_PRACTICE_DATA || { TOPICS: [], VOCAB_ITEMS: [], getItemsByTopic: () => [] };
  const AUTH = window.IGEM_PRACTICE_AUTH;
  const CHARTS = window.IGEM_PRACTICE_CHARTS;
  const SVGS = window.IGEM_SVGS || {};
  const AVATARS = ["🐯", "🐼", "🦊", "🐰", "🦁", "🐸", "🦄", "🐧"];

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderArt(item, small = false) {
    if (item.svgKey && SVGS[item.svgKey]) {
      return SVGS[item.svgKey];
    }
    const cls = small ? "" : "fc-emoji-art";
    return `<span class="${cls}" aria-hidden="true">${esc(item.emoji || "📖")}</span>`;
  }

  const params = new URLSearchParams(window.location.search);
  const validTopics = new Set(DATA.TOPICS.map((t) => t.id));
  const paramTopic = validTopics.has(params.get("topic")) ? params.get("topic") : null;
  const paramTab = ["topics", "stats", "account"].includes(params.get("tab")) ? params.get("tab") : "topics";
  const paramMode = ["flip", "quiz", "letters", "sentence", "dictionary"].includes(params.get("mode"))
    ? params.get("mode")
    : params.get("mode") === "fill"
    ? "letters"
    : "flip";

  const state = {
    user: null,
    recentAccounts: [],
    backendMode: "server",
    dbMode: "mysql",

    // Auth UI
    authTab: "login", // 'login' | 'register'
    authError: "",
    authAvatar: "🐼",

    // Hub UI
    hubTab: paramTab, // 'topics' | 'stats' | 'account'
    searchQuery: "",
    soundEnabled: localStorage.getItem("esmart_practice_sound_v2") !== "false",
    accountToast: "",

    // Charts UI
    chartRange: 7,
    chartSelectedDate: CHARTS ? CHARTS.toDateKey() : "",
    historyFilter: "all",
    historyTopic: "all",

    // Study Popup UI (Distraction-Free)
    popupOpen: false,
    topicId: paramTopic || "health",
    setChoice: "1", // '1'..'10' | 'review' | 'random10'
    studyMode: paramMode, // 'flip' | 'quiz' | 'letters' | 'sentence' | 'dictionary'
    deck: [],

    // Flip state
    fcIdx: 0,
    fcFlipped: false,
    fcShowVi: false,
    fcHidePic: false,

    // Quiz state
    quizIdx: 0,
    quizOptions: [],
    quizPicked: null,
    quizCorrect: 0,
    quizWrongIds: [],
    quizDone: false,

    // Missing Letters state
    lettersIdx: 0,
    lettersValues: {},
    lettersBank: [],
    lettersUsedBankIdx: {},
    lettersChecked: null,
    lettersScore: 0,
    lettersWrongIds: [],
    lettersDone: false,

    // Sentence Cloze state
    clozeIdx: 0,
    clozeInput: "",
    clozeShowBank: true,
    clozeShowVi: false,
    clozeBank: [],
    clozeChecked: null,
    clozeScore: 0,
    clozeWrongIds: [],
    clozeDone: false,
  };

  // ============================================================================
  // AUDIO HELPERS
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
      const tone = (freq, dur, delay = 0, type = "triangle", gainVal = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(gainVal, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur);
      };
      if (kind === "flip") tone(520, 0.07, 0, "triangle", 0.05);
      else if (kind === "correct") {
        tone(523.25, 0.11, 0);
        tone(659.25, 0.16, 0.09);
      } else if (kind === "wrong") {
        tone(250, 0.12, 0, "sawtooth", 0.04);
        tone(200, 0.15, 0.09, "sawtooth", 0.04);
      } else if (kind === "win") {
        tone(523.25, 0.11, 0);
        tone(659.25, 0.11, 0.1);
        tone(783.99, 0.24, 0.2);
      }
    } catch {}
  }

  function speakEnglish(text) {
    if (!state.soundEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text || ""));
      utter.lang = "en-US";
      utter.rate = 0.88;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const enVoice = voices.find((v) => /^en[-_](US|GB)/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
      if (enVoice) utter.voice = enVoice;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  // ============================================================================
  // DECK & PROGRESS HELPERS
  // ============================================================================
  function getTopicMeta(id = state.topicId) {
    return DATA.TOPICS.find((t) => t.id === id) || DATA.TOPICS[0];
  }

  function getSuggestedSetForTopic(topicId) {
    const wordsMap = state.user?.words || {};
    const allTopicItems = DATA.getItemsByTopic(topicId);
    for (let s = 1; s <= 10; s++) {
      const setItems = allTopicItems.filter((it) => it.setNum === s);
      const done = setItems.filter((it) => wordsMap[it.id]?.firstLearnedDate).length;
      if (done < setItems.length) return String(s);
    }
    return "1";
  }

  function resolveDeck(topicId, setChoice) {
    const allItems = DATA.getItemsByTopic(topicId);
    const wordsMap = state.user?.words || {};
    if (setChoice === "review") {
      const rev = allItems.filter((it) => wordsMap[it.id]?.status === "review" || wordsMap[it.id]?.firstLearnedDate);
      if (rev.length) return shuffle(rev).slice(0, 15);
      return allItems.slice(0, 10);
    }
    if (setChoice === "random10") {
      return shuffle(allItems).slice(0, 10);
    }
    const setNum = Number(setChoice) || 1;
    return allItems.filter((it) => it.setNum === setNum);
  }

  function initStudyDecks(customDeck = null) {
    const deck = customDeck || resolveDeck(state.topicId, state.setChoice);
    state.deck = deck;

    // Flip
    state.fcIdx = 0;
    state.fcFlipped = false;
    state.fcShowVi = false;

    // Quiz
    state.quizIdx = 0;
    state.quizPicked = null;
    state.quizCorrect = 0;
    state.quizWrongIds = [];
    state.quizDone = deck.length === 0;
    state.quizOptions = deck.length ? buildQuizOptions(deck[0]) : [];

    // Missing Letters
    state.lettersIdx = 0;
    state.lettersScore = 0;
    state.lettersWrongIds = [];
    state.lettersDone = deck.length === 0;
    prepareLettersCurrent();

    // Sentence Cloze
    state.clozeIdx = 0;
    state.clozeScore = 0;
    state.clozeWrongIds = [];
    state.clozeDone = deck.length === 0;
    prepareClozeCurrent();
  }

  function buildQuizOptions(correctItem) {
    const sameTopic = DATA.VOCAB_ITEMS.filter((it) => it.id !== correctItem.id && it.topic === correctItem.topic);
    const others = DATA.VOCAB_ITEMS.filter((it) => it.id !== correctItem.id && it.topic !== correctItem.topic);
    const distractors = [...shuffle(sameTopic), ...shuffle(others)].slice(0, 3);
    return shuffle([correctItem, ...distractors]);
  }

  function prepareLettersCurrent() {
    const item = state.deck[state.lettersIdx];
    state.lettersValues = {};
    state.lettersUsedBankIdx = {};
    state.lettersChecked = null;
    if (!item) {
      state.lettersBank = [];
      return;
    }
    const missingChars = item.missingIndices.map((idx) => item.word[idx].toLowerCase());
    const alpha = "abcdefghijklmnopqrstuvwxyz".split("");
    const extras = shuffle(alpha.filter((ch) => !missingChars.includes(ch))).slice(0, 3);
    state.lettersBank = shuffle([...missingChars, ...extras]);
  }

  function prepareClozeCurrent() {
    const item = state.deck[state.clozeIdx];
    state.clozeInput = "";
    state.clozeChecked = null;
    if (!item) {
      state.clozeBank = [];
      return;
    }
    const distractors = shuffle(DATA.VOCAB_ITEMS.filter((it) => it.id !== item.id && it.topic === item.topic)).slice(0, 5);
    state.clozeBank = shuffle([item.word, ...distractors.map((d) => d.word)]);
  }

  function openStudyPopup(topicId, mode = null) {
    state.topicId = topicId;
    if (mode) state.studyMode = mode;
    state.setChoice = getSuggestedSetForTopic(topicId);
    initStudyDecks();
    state.popupOpen = true;
    document.body.classList.add("popup-open");
    renderPopup();
  }

  function closeStudyPopup() {
    state.popupOpen = false;
    document.body.classList.remove("popup-open");
    document.getElementById("study-popup").classList.add("hidden");
    renderHub();
  }

  async function recordWordProgress(item, mode, correct, forceReview = false) {
    if (!item || !AUTH) return;
    const res = await AUTH.recordEvent({
      wordId: item.id,
      word: item.word,
      topic: item.topic,
      mode,
      correct,
      forceReview,
    });
    if (res && res.user) {
      state.user = res.user;
      updateHubHeader();
    }
  }

  // ============================================================================
  // RENDER: AUTH SCREEN
  // ============================================================================
  function renderAuth() {
    const authEl = document.getElementById("auth-screen");
    const hubEl = document.getElementById("hub-screen");
    authEl.classList.remove("hidden");
    hubEl.classList.add("hidden");

    const isReg = state.authTab === "register";
    authEl.innerHTML = `
      <div class="auth-card">
        <div class="auth-header">
          <span class="role-badge practice">🎓 ESmart-Learning · BÀI TẬP VỀ NHÀ</span>
          <h1 class="auth-title">Đăng nhập Học sinh</h1>
          <p class="auth-sub">Lưu lịch sử học ${DATA.VOCAB_ITEMS.length.toLocaleString("vi-VN")} từ vựng (${DATA.TOPICS.length} chủ đề) &amp; xem biểu đồ từ mới học / học lại mỗi ngày.</p>
        </div>

        <div class="auth-mode-tabs" role="tablist">
          <button type="button" data-act="auth-tab" data-tab="login" class="auth-tab-btn ${!isReg ? "is-active" : ""}">Đăng nhập</button>
          <button type="button" data-act="auth-tab" data-tab="register" class="auth-tab-btn ${isReg ? "is-active" : ""}">Tạo tài khoản mới</button>
        </div>

        <form id="practice-auth-form" class="form-stack" style="border-top:none;padding-top:0;">
          <div>
            <label for="auth-username" class="field-label">Tên đăng nhập (ví dụ: beminh)</label>
            <input id="auth-username" type="text" class="text-input" value="${!isReg ? "demo" : ""}" placeholder="Nhập tên đăng nhập..." required minlength="3" maxlength="24" />
          </div>
          ${
            isReg
              ? `<div>
                  <label for="auth-displayname" class="field-label">Tên hiển thị của em</label>
                  <input id="auth-displayname" type="text" class="text-input" placeholder="Ví dụ: Bé Minh" maxlength="40" required />
                </div>
                <div>
                  <span class="field-label">Chọn linh vật đại diện</span>
                  <div class="avatar-picker">
                    ${AVATARS.map((av) => `<button type="button" data-act="pick-auth-avatar" data-av="${av}" class="avatar-opt ${state.authAvatar === av ? "is-picked" : ""}">${av}</button>`).join("")}
                  </div>
                </div>`
              : ""
          }
          <div>
            ${
              isReg
                ? `<label for="auth-pin" class="field-label">Mã PIN / Mật khẩu (tối thiểu 12 ký tự)</label>
                   <input id="auth-pin" type="password" class="text-input" value="" placeholder="Tối thiểu 12 ký tự (Chữ hoa, thường &amp; ký tự đặc biệt)..." required minlength="12" maxlength="128" />
                   <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Yêu cầu: tối thiểu 12 ký tự, gồm chữ hoa (A–Z), chữ thường (a–z) và ít nhất 1 ký tự đặc biệt (!@#$%^&amp;*...).</div>`
                : `<label for="auth-pin" class="field-label">Mã PIN / Mật khẩu (Demo: <code>1234</code>)</label>
                   <input id="auth-pin" type="password" class="text-input" value="1234" placeholder="Nhập mã PIN / mật khẩu..." required maxlength="128" />`
            }
          </div>
          <div class="form-error" role="alert">${esc(state.authError)}</div>
          <button type="submit" class="btn btn-primary" style="min-height:44px;">${isReg ? "Đăng ký &amp; Bắt đầu học ➔" : "Đăng nhập ngay ➔"}</button>
          ${!isReg ? `<button type="button" data-act="quick-demo-login" class="btn btn-green" style="min-height:42px;">🚀 Dùng nhanh tài khoản mẫu (demo / 1234)</button>` : ""}
        </form>

        ${
          state.recentAccounts.length
            ? `<div class="recent-accounts-box">
                <div style="font-size:12px;font-weight:700;color:var(--ink-muted);">Tài khoản đã tạo trên hệ thống:</div>
                <div class="recent-chips">
                  ${state.recentAccounts
                    .map((acc) => `<button type="button" data-act="fill-username" data-uname="${esc(acc.username)}" class="recent-chip">${esc(acc.avatar)} ${esc(acc.displayName)} (${esc(acc.username)})</button>`)
                    .join("")}
                </div>
              </div>`
            : ""
        }

        <div style="text-align:center;">
          <a href="/student-login.html" class="btn btn-outline btn-sm">⬅ Về Cổng Học sinh (Lớp học &amp; Bài tập)</a>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // RENDER: HUB (TOPICS / STATS / ACCOUNT)
  // ============================================================================
  function updateHubHeader() {
    if (!state.user) return;
    const todayKey = CHARTS.toDateKey();
    const today = state.user.daily?.[todayKey] || { learned: 0, reviewed: 0 };
    const avEl = document.getElementById("hub-user-avatar");
    const nameEl = document.getElementById("hub-user-name");
    const subEl = document.getElementById("hub-user-sub");
    const starsEl = document.getElementById("top-stars-pill");
    const soundBtn = document.getElementById("btn-sound-toggle");

    if (avEl) avEl.textContent = state.user.avatar || "🐯";
    if (nameEl) nameEl.textContent = state.user.displayName || state.user.username;
    if (subEl) subEl.textContent = `Hôm nay: ${today.learned || 0} mới · ${today.reviewed || 0} ôn`;
    if (starsEl) starsEl.textContent = `⭐ ${state.user.stats?.totalStars || 0}`;
    if (soundBtn) {
      soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
      soundBtn.textContent = state.soundEnabled ? "🔊" : "🔇";
    }
  }

  function renderHub() {
    if (!state.user) return renderAuth();
    document.getElementById("auth-screen").classList.add("hidden");
    document.getElementById("hub-screen").classList.remove("hidden");
    updateHubHeader();

    // Update desktop & mobile tab active classes
    document.querySelectorAll("[data-hub-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.hubTab === state.hubTab);
    });

    const main = document.getElementById("hub-main");
    if (state.hubTab === "topics") {
      const q = state.searchQuery.trim().toLowerCase();
      const wordsMap = state.user.words || {};
      const filteredTopics = DATA.TOPICS.filter((tp) => {
        if (!q) return true;
        if (tp.title.toLowerCase().includes(q) || tp.titleEn.toLowerCase().includes(q) || tp.desc.toLowerCase().includes(q)) return true;
        return DATA.getItemsByTopic(tp.id).some((it) => it.word.toLowerCase().includes(q) || it.vi.toLowerCase().includes(q));
      });

      const totalLearned = state.user.stats?.totalLearned || 0;
      const reviewQueue = state.user.stats?.reviewQueueCount || 0;

      const totalWordsLabel = DATA.VOCAB_ITEMS.length.toLocaleString("vi-VN");
      const totalTopicsCount = DATA.TOPICS.length;

      main.innerHTML = `
        <section class="hub-hero-bar">
          <div>
            <h1 class="hub-hero-title">${totalTopicsCount} Chủ Đề Từ Vựng Tiếng Anh (${totalWordsLabel} Từ)</h1>
            <p class="hub-hero-sub">Đã học: <strong>${totalLearned}/${totalWordsLabel} từ</strong> · Cần ôn lại: <strong>${reviewQueue} từ</strong> · Bấm vào chủ đề để mở màn hình học tập tối giản.</p>
          </div>
          <div class="hub-search-row">
            <input id="hub-topic-search" type="search" class="hub-search-input" value="${esc(state.searchQuery)}" placeholder="Tìm chủ đề hoặc từ vựng (vd: doctor, guitar, algorithm, volcano)..." />
          </div>
        </section>

        <section class="topics-grid" aria-label="Danh sách ${totalTopicsCount} chủ đề từ vựng">
          ${filteredTopics
            .map((tp) => {
              const items = DATA.getItemsByTopic(tp.id);
              const learnedCount = items.filter((it) => wordsMap[it.id]?.firstLearnedDate).length;
              const revCount = items.reduce((s, it) => s + (Number(wordsMap[it.id]?.reviewCount) || 0), 0);
              const pct = items.length ? Math.round((learnedCount / items.length) * 100) : 0;
              return `
                <article class="hub-topic-card">
                  <div class="hub-topic-top">
                    <div class="hub-topic-icon" style="background:${esc(tp.softBg)};border-color:${esc(tp.accent)}">${esc(tp.icon)}</div>
                    <div>
                      <h2 class="hub-topic-title">${esc(tp.title)}</h2>
                      <div class="hub-topic-en">${esc(tp.titleEn)} · ${esc(tp.level)}</div>
                    </div>
                  </div>
                  <p class="hub-topic-desc">${esc(tp.desc)}</p>
                  <div class="topic-progress-row">
                    <div class="topic-progress-bar">
                      <div class="topic-progress-fill" style="width:${pct}%;background:${esc(tp.accent)}"></div>
                    </div>
                    <span>${learnedCount}/${items.length} · 🔁 ${revCount}</span>
                  </div>
                  <div class="hub-topic-actions">
                    <button type="button" data-act="open-topic" data-topic="${esc(tp.id)}" data-mode="flip" class="btn btn-primary btn-sm">🃏 Flashcard</button>
                    <button type="button" data-act="open-topic" data-topic="${esc(tp.id)}" data-mode="letters" class="btn btn-coral btn-sm">✏️ Điền từ</button>
                    <button type="button" data-act="open-topic" data-topic="${esc(tp.id)}" data-mode="dictionary" class="btn btn-outline btn-sm">📖 Sổ tay</button>
                  </div>
                </article>`;
            })
            .join("")}
        </section>
      `;
    } else if (state.hubTab === "stats") {
      main.innerHTML = CHARTS.renderStatsDashboard(state.user, DATA.TOPICS, {
        rangeDays: state.chartRange,
        selectedDate: state.chartSelectedDate,
        historyFilter: state.historyFilter,
        historyTopic: state.historyTopic,
      });
    } else {
      main.innerHTML = `
        <section class="account-card">
          <div>
            <span class="role-badge student">HỒ SƠ HỌC SINH</span>
            <h2 style="margin:8px 0 4px;font-size:20px;color:var(--navy);">${esc(state.user.avatar)} ${esc(state.user.displayName)} (@${esc(state.user.username)})</h2>
            <p style="margin:0;font-size:13px;color:var(--ink-muted);">Chế độ lưu trữ: <strong>${state.backendMode === "server" ? (state.dbMode === "mysql" ? "Cơ sở dữ liệu MySQL (ESmart-Learning)" : "Máy chủ lớp học (JSON Fallback)") : "Bộ nhớ trình duyệt"}</strong></p>
          </div>

          <form id="profile-update-form" class="form-stack">
            <div>
              <label for="prof-displayname" class="field-label">Tên hiển thị</label>
              <input id="prof-displayname" type="text" class="text-input" value="${esc(state.user.displayName)}" maxlength="40" required />
            </div>
            <div>
              <span class="field-label">Linh vật đại diện</span>
              <div class="avatar-picker">
                ${AVATARS.map((av) => `<button type="button" data-act="pick-prof-avatar" data-av="${av}" class="avatar-opt ${state.user.avatar === av ? "is-picked" : ""}">${av}</button>`).join("")}
              </div>
            </div>
            <div>
              <label for="prof-goal" class="field-label">Mục tiêu từ vựng mỗi ngày</label>
              <select id="prof-goal" class="text-input">
                ${[10, 15, 20, 30, 50].map((g) => `<option value="${g}" ${Number(state.user.dailyGoal) === g ? "selected" : ""}>${g} từ / ngày</option>`).join("")}
              </select>
            </div>
            ${state.accountToast ? `<div style="font-size:13px;font-weight:700;color:var(--green);">${esc(state.accountToast)}</div>` : ""}
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary">Lưu thay đổi</button>
              <button type="button" data-act="logout" class="btn btn-outline">Đăng xuất / Đổi học sinh</button>
              <button type="button" data-act="reset-progress" class="btn btn-outline" style="color:var(--red);border-color:var(--red);">Đặt lại lịch sử học</button>
            </div>
          </form>
        </section>
      `;
    }
  }

  // ============================================================================
  // RENDER: DISTRACTION-FREE FULLSCREEN STUDY POPUP
  // ============================================================================
  function renderPopup() {
    if (!state.popupOpen) return;
    const popup = document.getElementById("study-popup");
    popup.classList.remove("hidden");

    const topic = getTopicMeta();
    const sets = DATA.getTopicSets(topic.id);

    let bodyHtml = "";
    if (state.studyMode === "flip") bodyHtml = renderPopupFlip();
    else if (state.studyMode === "quiz") bodyHtml = renderPopupQuiz();
    else if (state.studyMode === "letters") bodyHtml = renderPopupLetters();
    else if (state.studyMode === "sentence") bodyHtml = renderPopupCloze();
    else bodyHtml = renderPopupDictionary();

    popup.innerHTML = `
      <header class="popup-topbar">
        <div class="popup-left">
          <button type="button" data-act="close-popup" class="popup-close-btn" aria-label="Đóng màn hình học">✕</button>
          <div class="popup-title-wrap">
            <h2 id="popup-topic-title" class="popup-topic-title">${esc(topic.icon)} ${esc(topic.title)}</h2>
            <div class="popup-sub-meta">${esc(topic.titleEn)} · ${state.deck.length} từ trong bài</div>
          </div>
        </div>

        <div class="popup-controls">
          <select data-act="change-set" aria-label="Chọn bài tập" class="popup-set-select">
            ${sets.map((s) => `<option value="${s.setNum}" ${state.setChoice === String(s.setNum) ? "selected" : ""}>${esc(s.label)} (10 từ)</option>`).join("")}
            <option value="review" ${state.setChoice === "review" ? "selected" : ""}>🔁 Ôn từ đã gặp</option>
            <option value="random10" ${state.setChoice === "random10" ? "selected" : ""}>🎲 Ngẫu nhiên 10</option>
          </select>
          <button type="button" data-act="toggle-sound" class="btn btn-outline btn-sm" aria-pressed="${state.soundEnabled}">${state.soundEnabled ? "🔊" : "🔇"}</button>
        </div>
      </header>

      <div class="popup-mode-strip" role="tablist" aria-label="Hình thức luyện tập">
        <button type="button" data-act="set-study-mode" data-mode="flip" class="popup-mode-btn ${state.studyMode === "flip" ? "is-active" : ""}">🃏 Lật thẻ đố</button>
        <button type="button" data-act="set-study-mode" data-mode="quiz" class="popup-mode-btn ${state.studyMode === "quiz" ? "is-active" : ""}">❓ Đố nhanh 4 đáp án</button>
        <button type="button" data-act="set-study-mode" data-mode="letters" class="popup-mode-btn ${state.studyMode === "letters" ? "is-active" : ""}">🔤 Điền chữ cái</button>
        <button type="button" data-act="set-study-mode" data-mode="sentence" class="popup-mode-btn ${state.studyMode === "sentence" ? "is-active" : ""}">✏️ Điền từ vào câu</button>
        <button type="button" data-act="set-study-mode" data-mode="dictionary" class="popup-mode-btn ${state.studyMode === "dictionary" ? "is-active" : ""}">📖 Sổ tay bài này</button>
      </div>

      <div class="popup-body">
        <div class="popup-stage">
          ${bodyHtml}
        </div>
      </div>
    `;

    if (state.studyMode === "letters" && !state.lettersDone && !state.lettersChecked) {
      const firstEmpty = popup.querySelector(".letter-blank:not([disabled])");
      if (firstEmpty && !firstEmpty.value) {
        try { firstEmpty.focus({ preventScroll: true }); } catch {}
      }
    }
  }

  function renderPopupFlip() {
    const deck = state.deck;
    if (!deck.length) return `<p>Không có từ nào trong bài này.</p>`;
    const item = deck[state.fcIdx] || deck[0];
    const wordRec = state.user?.words?.[item.id];
    const isLearned = Boolean(wordRec?.firstLearnedDate);
    const revCount = wordRec?.reviewCount || 0;

    return `
      <div class="popup-toolbar">
        <span class="popup-progress-txt">Thẻ ${state.fcIdx + 1}/${deck.length} · Chạm thẻ để lật</span>
        <div class="popup-tool-btns">
          <button type="button" data-act="fc-toggle-pic" class="btn btn-outline btn-sm">${state.fcHidePic ? "🖼️ Hiện hình" : "🙈 Ẩn hình"}</button>
          <button type="button" data-act="fc-shuffle" class="btn btn-outline btn-sm">🔀 Xáo trộn</button>
        </div>
      </div>

      <div class="fc-scene">
        <div class="fc-card ${state.fcFlipped ? "is-flipped" : ""}" data-act="fc-flip" role="button" tabindex="0">
          <div class="fc-face fc-front">
            <div class="fc-face-top">
              <span class="fc-pill">❓ CÂU HỎI ĐỐ (${esc(item.pos)})</span>
              <div style="display:flex;gap:6px;align-items:center;" onclick="event.stopPropagation();">
                ${isLearned ? `<span class="meta-chip" style="background:var(--green-soft);border-color:var(--green);color:#166534;">✓ Đã học${revCount ? ` (ôn ${revCount})` : ""}</span>` : ""}
                <button type="button" data-act="fc-toggle-vi" class="btn btn-outline btn-sm">${state.fcShowVi ? "Ẩn gợi ý" : "💡 Gợi ý"}</button>
              </div>
            </div>

            <div class="fc-body-center">
              ${state.fcHidePic ? `<div class="fc-art-hidden">?</div>` : `<div class="fc-art-box">${renderArt(item)}</div>`}
              <div class="fc-riddle-box">
                <div class="fc-riddle-en">“${esc(item.riddleEn)}”</div>
                ${state.fcShowVi ? `<div class="fc-riddle-vi">💡 ${esc(item.riddleVi)}</div>` : ""}
              </div>
            </div>

            <div class="fc-face-bottom">
              <span>👆 Chạm giữa thẻ để xem đáp án</span>
              <button type="button" data-act="speak-riddle" class="btn btn-outline btn-sm" onclick="event.stopPropagation();">🔊 Nghe đố</button>
            </div>
          </div>

          <div class="fc-face fc-back">
            <div class="fc-face-top">
              <span class="fc-pill answer">✅ ĐÁP ÁN TỪ VỰNG</span>
              <button type="button" data-act="speak-word" data-text="${esc(item.word)}" class="btn btn-primary btn-sm" onclick="event.stopPropagation();">🔊 Nghe từ</button>
            </div>

            <div class="fc-body-center">
              <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;">
                <div class="fc-art-box" style="width:92px;height:92px;">${renderArt(item)}</div>
                <div style="text-align:left;">
                  <div class="fc-word-main">${esc(item.word)}</div>
                  <div class="fc-ipa">${esc(item.ipa)} · (${esc(item.pos)})</div>
                  <div class="fc-meaning-vi">${esc(item.vi)}</div>
                </div>
              </div>
              <div class="fc-sentence-card">
                <div class="fc-sentence-en">💬 “${esc(item.sentence)}”</div>
                <div class="fc-sentence-vi">${esc(item.sentenceVi)}</div>
              </div>
            </div>

            <div class="fc-face-bottom" onclick="event.stopPropagation();">
              <span>👆 Chạm để úp lại</span>
              <button type="button" data-act="speak-word" data-text="${esc(item.sentence)}" class="btn btn-outline btn-sm">🔊 Nghe câu</button>
            </div>
          </div>
        </div>
      </div>

      <div class="fc-controls-row">
        <button type="button" data-act="fc-prev" class="btn btn-outline">⬅ Trước</button>
        <div class="fc-controls-mid">
          <button type="button" data-act="fc-mark-review" class="btn btn-outline">🔄 Cần ôn lại</button>
          <button type="button" data-act="fc-mark-mastered" class="btn btn-green">${isLearned ? "🔁 Đã ôn lại (+1⭐)" : "✅ Đã thuộc (+1⭐)"}</button>
        </div>
        <button type="button" data-act="fc-next" class="btn btn-primary">Tiếp ➔</button>
      </div>

      <div class="fc-dots">
        ${deck
          .map((it, i) => {
            const m = Boolean(state.user?.words?.[it.id]?.firstLearnedDate);
            return `<button type="button" data-act="fc-goto" data-idx="${i}" class="fc-dot ${i === state.fcIdx ? "is-current" : ""} ${m ? "is-mastered" : ""}">${i + 1}</button>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderPopupQuiz() {
    const deck = state.deck;
    if (state.quizDone) {
      return renderPopupSummary("Hoàn thành Đố nhanh Flashcard!", state.quizCorrect, deck.length, state.quizWrongIds, "quiz-retry", "quiz-retry-wrong", "Chuyển Điền chữ cái ➔", "go-letters");
    }
    const item = deck[state.quizIdx];
    const picked = state.quizPicked;
    const isAnswered = picked !== null;
    const isOk = isAnswered && picked === item.id;

    return `
      <div class="popup-toolbar">
        <span class="popup-progress-txt">Câu ${state.quizIdx + 1}/${deck.length} · Đúng: ${state.quizCorrect}</span>
        <div class="popup-tool-btns">
          <button type="button" data-act="speak-word" data-text="${esc(item.riddleEn)}" class="btn btn-outline btn-sm">🔊 Nghe đố</button>
          <button type="button" data-act="quiz-retry" class="btn btn-outline btn-sm">🔀 Làm lại</button>
        </div>
      </div>

      <div class="riddle-prompt-card">
        <div class="fc-art-box" style="width:96px;height:96px;">${renderArt(item)}</div>
        <div>
          <span class="fc-pill" style="margin-bottom:6px;">❓ ĐỐ VUI TỪ VỰNG</span>
          <div class="fc-riddle-en">“${esc(item.riddleEn)}”</div>
          <div class="fc-riddle-vi">💡 ${esc(item.riddleVi)}</div>
        </div>
      </div>

      <div class="riddle-options-grid">
        ${state.quizOptions
          .map((opt, i) => {
            let cls = "";
            if (isAnswered) {
              if (opt.id === item.id) cls = "is-correct";
              else if (opt.id === picked) cls = "is-wrong";
            }
            return `
              <button type="button" data-act="quiz-pick" data-id="${esc(opt.id)}" ${isAnswered ? "disabled" : ""} class="riddle-opt-btn ${cls}">
                <span class="riddle-opt-num">${i + 1}</span>
                <span>${esc(opt.word)}</span>
                ${isAnswered && opt.id === item.id ? `<span style="margin-left:auto;font-size:12px;">(${esc(opt.vi)}) ✅</span>` : ""}
              </button>`;
          })
          .join("")}
      </div>

      ${
        isAnswered
          ? `<div class="feedback-banner ${isOk ? "is-ok" : "is-err"}">
              <div>
                <div>${isOk ? "🎉 Tuyệt vời! Chính xác!" : `😅 Chưa đúng! Đáp án: <strong>${esc(item.word)}</strong> (${esc(item.vi)})`}</div>
                <div style="font-size:12px;margin-top:2px;">💬 ${esc(item.sentence)}</div>
              </div>
              <button type="button" data-act="quiz-next" class="btn btn-primary">${state.quizIdx + 1 >= deck.length ? "Xem kết quả 🏆" : "Tiếp theo ➔"}</button>
            </div>`
          : ""
      }
    `;
  }

  function renderPopupLetters() {
    const deck = state.deck;
    if (state.lettersDone) {
      return renderPopupSummary("Hoàn thành Điền chữ cái!", state.lettersScore, deck.length, state.lettersWrongIds, "letters-retry", "letters-retry-wrong", "Thử Điền từ vào câu ➔", "go-sentence");
    }
    const item = deck[state.lettersIdx];
    const missingSet = new Set(item.missingIndices);
    const checked = state.lettersChecked;

    return `
      <div class="popup-toolbar">
        <span class="popup-progress-txt">Câu ${state.lettersIdx + 1}/${deck.length} · Điểm: ${state.lettersScore}</span>
        <div class="popup-tool-btns">
          <button type="button" data-act="speak-word" data-text="${esc(item.word)}" class="btn btn-outline btn-sm">🔊 Nghe từ</button>
          <button type="button" data-act="letters-hint" class="btn btn-outline btn-sm" ${checked ? "disabled" : ""}>💡 Gợi ý 1 chữ</button>
        </div>
      </div>

      <div class="fill-prompt-card">
        <div class="fc-art-box" style="width:94px;height:94px;">${renderArt(item)}</div>
        <div class="fill-vi-badge">${esc(item.vi)} (${esc(item.pos)})</div>

        <div class="letters-row">
          ${item.word
            .split("")
            .map((ch, idx) => {
              if (ch === " " || ch === "-") {
                return `<span class="letter-space">${ch === "-" ? "-" : ""}</span>`;
              }
              if (!missingSet.has(idx)) {
                return `<span class="letter-fixed">${esc(ch)}</span>`;
              }
              const val = state.lettersValues[idx] || "";
              let cls = "";
              if (checked) cls = val.toLowerCase() === ch.toLowerCase() ? "is-correct" : "is-wrong";
              return `<input type="text" maxlength="1" autocomplete="off" spellcheck="false"
                data-letter-pos="${idx}" value="${esc(val)}" ${checked ? "disabled" : ""}
                aria-label="Chữ cái thứ ${idx + 1}" class="letter-blank ${cls}" />`;
            })
            .join("")}
        </div>

        ${
          !checked
            ? `<div class="letter-bank">
                ${state.lettersBank
                  .map((ch, bi) => `<button type="button" data-act="pick-bank-letter" data-bank-idx="${bi}" ${state.lettersUsedBankIdx[bi] ? "disabled" : ""} class="letter-chip">${esc(ch)}</button>`)
                  .join("")}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                <button type="button" data-act="letters-clear" class="btn btn-outline">Xóa ô điền</button>
                <button type="button" data-act="letters-check" class="btn btn-coral">Kiểm tra ✓</button>
              </div>`
            : ""
        }
      </div>

      ${
        checked
          ? `<div class="feedback-banner ${checked.ok ? "is-ok" : "is-err"}">
              <div>
                <div>${checked.ok ? "🎉 Chính xác! Đã lưu vào lịch sử hôm nay!" : `😅 Chưa đúng! Từ đúng: <strong>${esc(item.word.toUpperCase())}</strong>`}</div>
                <div style="font-size:12px;margin-top:2px;">💬 ${esc(item.sentence)}</div>
              </div>
              <button type="button" data-act="letters-next" class="btn btn-primary">${state.lettersIdx + 1 >= deck.length ? "Xem kết quả 🏆" : "Từ tiếp ➔"}</button>
            </div>`
          : ""
      }
    `;
  }

  function renderPopupCloze() {
    const deck = state.deck;
    if (state.clozeDone) {
      return renderPopupSummary("Hoàn thành Điền từ vào câu!", state.clozeScore, deck.length, state.clozeWrongIds, "cloze-retry", "cloze-retry-wrong", "Ôn lại Flashcard ➔", "go-flip");
    }
    const item = deck[state.clozeIdx];
    const checked = state.clozeChecked;
    const slotText = checked && !checked.ok ? item.word : state.clozeInput.trim() || "______";
    const sentHtml = esc(item.clozeSentence).replace(
      "___",
      `<span class="cloze-blank-slot ${checked && checked.ok ? "is-correct" : ""}">${esc(slotText)}</span>`
    );

    return `
      <div class="popup-toolbar">
        <span class="popup-progress-txt">Câu ${state.clozeIdx + 1}/${deck.length} · Điểm: ${state.clozeScore}</span>
        <div class="popup-tool-btns">
          <button type="button" data-act="cloze-toggle-vi" class="btn btn-outline btn-sm">${state.clozeShowVi ? "Ẩn dịch" : "👁️ Dịch câu"}</button>
          <button type="button" data-act="cloze-toggle-bank" class="btn btn-outline btn-sm">${state.clozeShowBank ? "🙈 Ẩn gợi ý" : "💡 Kho từ"}</button>
        </div>
      </div>

      <div class="fill-prompt-card">
        <div class="fc-art-box" style="width:90px;height:90px;">${renderArt(item)}</div>
        <div class="cloze-sentence-box">${sentHtml}</div>
        ${state.clozeShowVi ? `<div style="font-size:13px;font-weight:700;color:#9A3412;">🇻🇳 ${esc(item.clozeVi)}</div>` : ""}

        ${
          !checked
            ? `<div class="cloze-input-row">
                <input id="cloze-text-input" type="text" class="cloze-input" autocomplete="off" spellcheck="false"
                  value="${esc(state.clozeInput)}" placeholder="Nhập từ tiếng Anh..." />
                <button type="button" data-act="cloze-check" class="btn btn-coral">Kiểm tra ✓</button>
              </div>
              ${
                state.clozeShowBank
                  ? `<div class="word-bank-grid">
                      ${state.clozeBank.map((w) => `<button type="button" data-act="cloze-pick-word" data-word="${esc(w)}" class="word-bank-chip">${esc(w)}</button>`).join("")}
                    </div>`
                  : ""
              }`
            : ""
        }
      </div>

      ${
        checked
          ? `<div class="feedback-banner ${checked.ok ? "is-ok" : "is-err"}">
              <div>
                <div>${checked.ok ? "🎉 Quá đỉnh! Chính xác!" : `😅 Từ đúng là: <strong>${esc(item.word)}</strong> (${esc(item.vi)})`}</div>
                <div style="font-size:12px;margin-top:2px;">🇻🇳 ${esc(item.clozeVi)}</div>
              </div>
              <button type="button" data-act="cloze-next" class="btn btn-primary">${state.clozeIdx + 1 >= deck.length ? "Xem kết quả 🏆" : "Câu tiếp ➔"}</button>
            </div>`
          : ""
      }
    `;
  }

  function renderPopupDictionary() {
    const items = state.deck;
    const wordsMap = state.user?.words || {};
    return `
      <div class="popup-toolbar">
        <span class="popup-progress-txt">${items.length} từ trong bài này · Bấm 🔊 để nghe đọc</span>
        <button type="button" data-act="go-flip" class="btn btn-primary btn-sm">🃏 Luyện Flashcard ➔</button>
      </div>
      <div class="dict-grid">
        ${items
          .map((it) => {
            const learned = Boolean(wordsMap[it.id]?.firstLearnedDate);
            return `
              <article class="dict-card ${learned ? "is-mastered" : ""}">
                <div class="dict-card-head">
                  <div class="dict-svg">${renderArt(it, true)}</div>
                  <div>
                    <div class="dict-word">${esc(it.word)}</div>
                    <div class="dict-ipa">${esc(it.ipa)} · (${esc(it.pos)})</div>
                    <div class="dict-vi">${esc(it.vi)}</div>
                  </div>
                </div>
                <div class="dict-sent">💬 ${esc(it.sentence)}</div>
                <div class="dict-foot">
                  <button type="button" data-act="speak-word" data-text="${esc(it.word)}" class="btn btn-outline btn-sm">🔊 Nghe</button>
                  <button type="button" data-act="dict-toggle-learned" data-id="${esc(it.id)}" class="btn ${learned ? "btn-green" : "btn-outline"} btn-sm">${learned ? "✓ Đã học" : "Đánh dấu học"}</button>
                </div>
              </article>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderPopupSummary(title, correct, total, wrongIds, retryAct, retryWrongAct, switchLabel, switchAct) {
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const wrongItems = DATA.VOCAB_ITEMS.filter((it) => wrongIds.includes(it.id));
    return `
      <div class="summary-card">
        <div style="font-size:48px;">${pct >= 80 ? "🏆" : "💪"}</div>
        <h3 style="margin:0;font-size:20px;color:var(--navy);">${esc(title)}</h3>
        <div class="summary-stats-row">
          <div class="summary-stat-box"><div class="summary-stat-val">${correct}/${total}</div><div class="summary-stat-lbl">Đúng</div></div>
          <div class="summary-stat-box"><div class="summary-stat-val">${pct}%</div><div class="summary-stat-lbl">Chính xác</div></div>
          <div class="summary-stat-box"><div class="summary-stat-val">⭐ ${state.user?.stats?.totalStars || 0}</div><div class="summary-stat-lbl">Tổng sao</div></div>
        </div>
        ${
          wrongItems.length
            ? `<div style="width:100%;background:#FFFFFF;border:1px solid var(--border);border-radius:10px;padding:10px;">
                <div style="font-size:12px;font-weight:800;color:var(--coral);margin-bottom:6px;">Cần ôn thêm (${wrongItems.length} từ):</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;">
                  ${wrongItems.map((w) => `<span class="meta-chip">${esc(w.word)} (${esc(w.vi)})</span>`).join("")}
                </div>
              </div>`
            : ""
        }
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
          <button type="button" data-act="${esc(retryAct)}" class="btn btn-outline">🔄 Làm lại bài</button>
          ${wrongItems.length ? `<button type="button" data-act="${esc(retryWrongAct)}" class="btn btn-coral">🎯 Ôn ${wrongItems.length} từ sai</button>` : ""}
          <button type="button" data-act="${esc(switchAct)}" class="btn btn-primary">${esc(switchLabel)}</button>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================
  async function handleQuizPick(optId) {
    const item = state.deck[state.quizIdx];
    if (!item || state.quizPicked !== null) return;
    state.quizPicked = optId;
    const ok = optId === item.id;
    if (ok) {
      state.quizCorrect += 1;
      playSfx("correct");
    } else {
      if (!state.quizWrongIds.includes(item.id)) state.quizWrongIds.push(item.id);
      playSfx("wrong");
    }
    speakEnglish(item.word);
    await recordWordProgress(item, "quiz", ok, false);
    renderPopup();
  }

  async function checkMissingLetters() {
    const item = state.deck[state.lettersIdx];
    if (!item || state.lettersChecked) return;
    const built = item.word
      .split("")
      .map((ch, idx) => (item.missingIndices.includes(idx) ? state.lettersValues[idx] || "" : ch))
      .join("")
      .toLowerCase();
    const ok = built === item.word.toLowerCase();
    state.lettersChecked = { ok, answer: item.word };
    if (ok) {
      state.lettersScore += 1;
      playSfx("correct");
      speakEnglish(item.word);
    } else {
      if (!state.lettersWrongIds.includes(item.id)) state.lettersWrongIds.push(item.id);
      playSfx("wrong");
    }
    await recordWordProgress(item, "letters", ok, false);
    renderPopup();
  }

  async function checkSentenceCloze() {
    const item = state.deck[state.clozeIdx];
    if (!item || state.clozeChecked) return;
    const raw = state.clozeInput.trim().toLowerCase();
    if (!raw) return;
    const accepted = (item.accept || [item.word]).map((w) => w.toLowerCase());
    const ok = accepted.includes(raw);
    state.clozeChecked = { ok, answer: item.word };
    if (ok) {
      state.clozeScore += 1;
      playSfx("correct");
      speakEnglish(item.clozeSentence.replace("___", item.word));
    } else {
      if (!state.clozeWrongIds.includes(item.id)) state.clozeWrongIds.push(item.id);
      playSfx("wrong");
    }
    await recordWordProgress(item, "sentence", ok, false);
    renderPopup();
  }

  document.addEventListener("click", async (e) => {
    const hubTabBtn = e.target.closest("[data-hub-tab]");
    if (hubTabBtn) {
      state.hubTab = hubTabBtn.dataset.hubTab;
      state.accountToast = "";
      renderHub();
      return;
    }

    const target = e.target.closest("[data-act]");
    if (!target) return;
    const act = target.dataset.act;

    // Auth actions
    if (act === "auth-tab") {
      state.authTab = target.dataset.tab;
      state.authError = "";
      renderAuth();
      return;
    }
    if (act === "pick-auth-avatar") {
      state.authAvatar = target.dataset.av;
      renderAuth();
      return;
    }
    if (act === "fill-username") {
      const inp = document.getElementById("auth-username");
      const pinInp = document.getElementById("auth-pin");
      if (inp) inp.value = target.dataset.uname || "";
      if (pinInp) pinInp.value = target.dataset.uname === "demo" ? "1234" : "";
      if (pinInp) pinInp.focus();
      return;
    }
    if (act === "quick-demo-login") {
      const res = await AUTH.login({ username: "demo", pin: "1234" });
      if (res.ok) {
        state.user = res.user;
        state.authError = "";
        renderHub();
        if (paramTopic) openStudyPopup(paramTopic, paramMode);
      } else {
        state.authError = res.error;
        renderAuth();
      }
      return;
    }

    // Hub topic & account actions
    if (act === "open-topic") {
      openStudyPopup(target.dataset.topic, target.dataset.mode || "flip");
      return;
    }
    if (act === "chart-range") {
      state.chartRange = Number(target.dataset.days) || 7;
      renderHub();
      return;
    }
    if (act === "chart-pick-day") {
      state.chartSelectedDate = target.dataset.date || CHARTS.toDateKey();
      renderHub();
      return;
    }
    if (act === "pick-prof-avatar") {
      const res = await AUTH.updateProfile({ avatar: target.dataset.av });
      if (res.ok) {
        state.user = res.user;
        state.accountToast = "Đã cập nhật linh vật đại diện!";
        renderHub();
      }
      return;
    }
    if (act === "logout") {
      await AUTH.logout();
      state.user = null;
      const info = await AUTH.init();
      state.recentAccounts = info.accounts || [];
      renderAuth();
      return;
    }
    if (act === "reset-progress") {
      if (window.confirm("Bạn có chắc muốn xóa toàn bộ lịch sử học tập và sao của tài khoản này không?")) {
        const res = await AUTH.resetProgress();
        if (res.ok) {
          state.user = res.user;
          state.accountToast = "Đã đặt lại tiến độ học tập!";
          renderHub();
        }
      }
      return;
    }

    // Study Popup actions
    if (act === "close-popup") {
      closeStudyPopup();
      return;
    }
    if (act === "toggle-sound") {
      state.soundEnabled = !state.soundEnabled;
      localStorage.setItem("igem_practice_sound_v2", String(state.soundEnabled));
      renderPopup();
      updateHubHeader();
      return;
    }
    if (act === "set-study-mode" || act === "go-letters" || act === "go-sentence" || act === "go-flip") {
      const m = act === "go-letters" ? "letters" : act === "go-sentence" ? "sentence" : act === "go-flip" ? "flip" : target.dataset.mode;
      state.studyMode = m;
      renderPopup();
      return;
    }
    if (act === "speak-word") {
      speakEnglish(target.dataset.text || "");
      return;
    }
    if (act === "speak-riddle") {
      const it = state.deck[state.fcIdx];
      if (it) speakEnglish(it.riddleEn);
      return;
    }

    // Flip actions
    if (act === "fc-flip") {
      state.fcFlipped = !state.fcFlipped;
      playSfx("flip");
      if (state.fcFlipped) {
        const it = state.deck[state.fcIdx];
        if (it) speakEnglish(it.word);
      }
      renderPopup();
      return;
    }
    if (act === "fc-toggle-vi") {
      state.fcShowVi = !state.fcShowVi;
      renderPopup();
      return;
    }
    if (act === "fc-toggle-pic") {
      state.fcHidePic = !state.fcHidePic;
      renderPopup();
      return;
    }
    if (act === "fc-shuffle") {
      state.deck = shuffle(state.deck);
      state.fcIdx = 0;
      state.fcFlipped = false;
      renderPopup();
      return;
    }
    if (act === "fc-prev") {
      state.fcIdx = (state.fcIdx - 1 + state.deck.length) % state.deck.length;
      state.fcFlipped = false;
      state.fcShowVi = false;
      renderPopup();
      return;
    }
    if (act === "fc-next") {
      state.fcIdx = (state.fcIdx + 1) % state.deck.length;
      state.fcFlipped = false;
      state.fcShowVi = false;
      renderPopup();
      return;
    }
    if (act === "fc-goto") {
      state.fcIdx = Number(target.dataset.idx) || 0;
      state.fcFlipped = false;
      state.fcShowVi = false;
      renderPopup();
      return;
    }
    if (act === "fc-mark-mastered" || act === "fc-mark-review") {
      const it = state.deck[state.fcIdx];
      if (it) {
        const isMaster = act === "fc-mark-mastered";
        if (isMaster) playSfx("correct");
        await recordWordProgress(it, "flashcard", isMaster, !isMaster);
        state.fcIdx = (state.fcIdx + 1) % state.deck.length;
        state.fcFlipped = false;
        state.fcShowVi = false;
        renderPopup();
      }
      return;
    }

    // Quiz actions
    if (act === "quiz-pick") {
      await handleQuizPick(target.dataset.id);
      return;
    }
    if (act === "quiz-next") {
      state.quizIdx += 1;
      if (state.quizIdx >= state.deck.length) {
        state.quizDone = true;
        playSfx("win");
      } else {
        state.quizPicked = null;
        state.quizOptions = buildQuizOptions(state.deck[state.quizIdx]);
      }
      renderPopup();
      return;
    }
    if (act === "quiz-retry") {
      state.deck = shuffle(state.deck);
      state.quizIdx = 0;
      state.quizPicked = null;
      state.quizCorrect = 0;
      state.quizWrongIds = [];
      state.quizDone = false;
      state.quizOptions = state.deck.length ? buildQuizOptions(state.deck[0]) : [];
      renderPopup();
      return;
    }
    if (act === "quiz-retry-wrong") {
      const wrong = DATA.VOCAB_ITEMS.filter((it) => state.quizWrongIds.includes(it.id));
      if (wrong.length) initStudyDecks(shuffle(wrong));
      renderPopup();
      return;
    }

    // Missing Letters actions
    if (act === "pick-bank-letter") {
      const bi = Number(target.dataset.bankIdx);
      const item = state.deck[state.lettersIdx];
      if (!item || state.lettersChecked || state.lettersUsedBankIdx[bi]) return;
      const emptyPos = item.missingIndices.find((pos) => !state.lettersValues[pos]);
      if (emptyPos === undefined) return;
      state.lettersValues[emptyPos] = state.lettersBank[bi];
      state.lettersUsedBankIdx[bi] = emptyPos + 1;
      renderPopup();
      return;
    }
    if (act === "letters-clear") {
      state.lettersValues = {};
      state.lettersUsedBankIdx = {};
      renderPopup();
      return;
    }
    if (act === "letters-hint") {
      const item = state.deck[state.lettersIdx];
      if (!item || state.lettersChecked) return;
      const emptyPos = item.missingIndices.find((pos) => !state.lettersValues[pos]);
      if (emptyPos !== undefined) {
        state.lettersValues[emptyPos] = item.word[emptyPos];
        renderPopup();
      }
      return;
    }
    if (act === "letters-check") {
      await checkMissingLetters();
      return;
    }
    if (act === "letters-next") {
      state.lettersIdx += 1;
      if (state.lettersIdx >= state.deck.length) {
        state.lettersDone = true;
        playSfx("win");
      } else {
        prepareLettersCurrent();
      }
      renderPopup();
      return;
    }
    if (act === "letters-retry") {
      state.lettersIdx = 0;
      state.lettersScore = 0;
      state.lettersWrongIds = [];
      state.lettersDone = false;
      prepareLettersCurrent();
      renderPopup();
      return;
    }
    if (act === "letters-retry-wrong") {
      const wrong = DATA.VOCAB_ITEMS.filter((it) => state.lettersWrongIds.includes(it.id));
      if (wrong.length) initStudyDecks(shuffle(wrong));
      renderPopup();
      return;
    }

    // Sentence Cloze actions
    if (act === "cloze-toggle-vi") {
      state.clozeShowVi = !state.clozeShowVi;
      renderPopup();
      return;
    }
    if (act === "cloze-toggle-bank") {
      state.clozeShowBank = !state.clozeShowBank;
      renderPopup();
      return;
    }
    if (act === "cloze-pick-word") {
      if (state.clozeChecked) return;
      state.clozeInput = target.dataset.word || "";
      renderPopup();
      return;
    }
    if (act === "cloze-check") {
      await checkSentenceCloze();
      return;
    }
    if (act === "cloze-next") {
      state.clozeIdx += 1;
      if (state.clozeIdx >= state.deck.length) {
        state.clozeDone = true;
        playSfx("win");
      } else {
        prepareClozeCurrent();
      }
      renderPopup();
      return;
    }
    if (act === "cloze-retry") {
      state.clozeIdx = 0;
      state.clozeScore = 0;
      state.clozeWrongIds = [];
      state.clozeDone = false;
      prepareClozeCurrent();
      renderPopup();
      return;
    }
    if (act === "cloze-retry-wrong") {
      const wrong = DATA.VOCAB_ITEMS.filter((it) => state.clozeWrongIds.includes(it.id));
      if (wrong.length) initStudyDecks(shuffle(wrong));
      renderPopup();
      return;
    }

    // Dictionary quick mark
    if (act === "dict-toggle-learned") {
      const item = DATA.VOCAB_ITEMS.find((it) => it.id === target.dataset.id);
      if (item) {
        const already = Boolean(state.user?.words?.[item.id]?.firstLearnedDate);
        if (!already) playSfx("correct");
        await recordWordProgress(item, "flashcard", !already, already);
        renderPopup();
      }
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.act === "change-set") {
      state.setChoice = t.value;
      initStudyDecks();
      renderPopup();
    } else if (t.dataset.act === "hist-filter-type") {
      state.historyFilter = t.value;
      renderHub();
    } else if (t.dataset.act === "hist-filter-topic") {
      state.historyTopic = t.value;
      renderHub();
    }
  });

  document.addEventListener("input", (e) => {
    const inp = e.target;
    if (inp.id === "hub-topic-search") {
      state.searchQuery = inp.value;
      const pos = inp.selectionStart;
      renderHub();
      const ref = document.getElementById("hub-topic-search");
      if (ref) {
        ref.focus();
        try { ref.setSelectionRange(pos, pos); } catch {}
      }
      return;
    }
    if (inp.matches("[data-letter-pos]")) {
      const pos = Number(inp.dataset.letterPos);
      const clean = (inp.value || "").replace(/[^a-zA-Z]/g, "").slice(-1).toLowerCase();
      inp.value = clean;
      state.lettersValues[pos] = clean;
      if (clean) {
        const all = Array.from(document.querySelectorAll("[data-letter-pos]"));
        const idx = all.indexOf(inp);
        const nxt = all.slice(idx + 1).find((el) => !el.value) || all[idx + 1];
        if (nxt) nxt.focus();
      }
      return;
    }
    if (inp.id === "cloze-text-input") {
      state.clozeInput = inp.value;
      const slot = document.querySelector(".cloze-blank-slot");
      if (slot) slot.textContent = inp.value.trim() || "______";
    }
  });

  document.addEventListener("submit", async (e) => {
    if (e.target.id === "practice-auth-form") {
      e.preventDefault();
      state.authError = "";
      const username = document.getElementById("auth-username").value.trim();
      const pin = document.getElementById("auth-pin").value.trim();
      if (state.authTab === "register") {
        const displayName = document.getElementById("auth-displayname").value.trim();
        const res = await AUTH.register({ username, pin, displayName, avatar: state.authAvatar });
        if (!res.ok) {
          state.authError = res.error;
          return renderAuth();
        }
        state.user = res.user;
      } else {
        const res = await AUTH.login({ username, pin });
        if (!res.ok) {
          state.authError = res.error;
          return renderAuth();
        }
        state.user = res.user;
      }
      renderHub();
      if (paramTopic) openStudyPopup(paramTopic, paramMode);
    } else if (e.target.id === "profile-update-form") {
      e.preventDefault();
      const displayName = document.getElementById("prof-displayname").value.trim();
      const dailyGoal = Number(document.getElementById("prof-goal").value) || 15;
      const res = await AUTH.updateProfile({ displayName, dailyGoal });
      if (res.ok) {
        state.user = res.user;
        state.accountToast = "Đã lưu thông tin tài khoản!";
        renderHub();
      }
    }
  });

  document.addEventListener("keydown", async (e) => {
    const active = document.activeElement;
    if (state.popupOpen && e.key === "Escape") {
      closeStudyPopup();
      return;
    }
    if (active && active.matches("[data-letter-pos]")) {
      if (e.key === "Backspace" && !active.value) {
        const all = Array.from(document.querySelectorAll("[data-letter-pos]"));
        const idx = all.indexOf(active);
        if (idx > 0) all[idx - 1].focus();
      } else if (e.key === "Enter") {
        e.preventDefault();
        await checkMissingLetters();
      }
      return;
    }
    if (active && active.id === "cloze-text-input" && e.key === "Enter") {
      e.preventDefault();
      await checkSentenceCloze();
      return;
    }
    if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return;

    if (state.popupOpen && state.studyMode === "flip") {
      if (e.code === "Space") {
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        playSfx("flip");
        renderPopup();
      } else if (e.key === "ArrowRight") {
        state.fcIdx = (state.fcIdx + 1) % state.deck.length;
        state.fcFlipped = false;
        renderPopup();
      } else if (e.key === "ArrowLeft") {
        state.fcIdx = (state.fcIdx - 1 + state.deck.length) % state.deck.length;
        state.fcFlipped = false;
        renderPopup();
      }
    } else if (state.popupOpen && state.studyMode === "quiz" && !state.quizDone && /^[1-4]$/.test(e.key)) {
      const opt = state.quizOptions[Number(e.key) - 1];
      if (opt && state.quizPicked === null) await handleQuizPick(opt.id);
    }
  });

  document.getElementById("btn-sound-toggle")?.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem("igem_practice_sound_v2", String(state.soundEnabled));
    updateHubHeader();
  });

  async function boot() {
    const info = await AUTH.init();
    state.backendMode = info.mode;
    state.dbMode = info.dbMode || "fallback-json";
    state.recentAccounts = info.accounts || [];
    state.user = info.user || null;
    if (state.user) {
      renderHub();
      if (paramTopic) openStudyPopup(paramTopic, paramMode);
    } else {
      renderAuth();
    }
  }

  boot();
})();
