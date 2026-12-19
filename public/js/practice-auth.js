(function (global) {
  "use strict";

  const LOCAL_KEY = "igem_practice_users_v2";
  const LOCAL_SESSION_KEY = "igem_practice_current_user_v2";

  let backendMode = "server"; // 'server' | 'local'
  let currentUser = null;
  let cachedAccounts = [];

  function toDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function offsetDateKey(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return toDateKey(d);
  }

  function normalizeUsername(raw) {
    return String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, "");
  }

  function hashSimple(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function createSeedLocalStore() {
    const sampleWords = [
      { id: "health_1_doctor", word: "doctor", topic: "health", mode: "flashcard" },
      { id: "health_2_nurse", word: "nurse", topic: "health", mode: "flashcard" },
      { id: "health_3_hospital", word: "hospital", topic: "health", mode: "letters" },
      { id: "health_4_clinic", word: "clinic", topic: "health", mode: "sentence" },
      { id: "health_5_medicine", word: "medicine", topic: "health", mode: "quiz" },
      { id: "music_1_music", word: "music", topic: "music", mode: "flashcard" },
      { id: "music_2_song", word: "song", topic: "music", mode: "flashcard" },
      { id: "music_6_piano", word: "piano", topic: "music", mode: "letters" },
      { id: "music_7_guitar", word: "guitar", topic: "music", mode: "quiz" },
      { id: "transport_1_car", word: "car", topic: "transport", mode: "flashcard" },
      { id: "transport_2_bus", word: "bus", topic: "transport", mode: "letters" },
      { id: "transport_3_bike", word: "bike", topic: "transport", mode: "sentence" },
      { id: "transport_4_train", word: "train", topic: "transport", mode: "quiz" },
      { id: "transport_5_plane", word: "plane", topic: "transport", mode: "flashcard" },
      { id: "weather_1_sunny", word: "sunny", topic: "weather", mode: "flashcard" },
      { id: "weather_2_rainy", word: "rainy", topic: "weather", mode: "letters" },
      { id: "weather_3_cloudy", word: "cloudy", topic: "weather", mode: "sentence" },
      { id: "weather_9_rainbow", word: "rainbow", topic: "weather", mode: "quiz" },
      { id: "sports_2_soccer", word: "soccer", topic: "sports", mode: "flashcard" },
      { id: "sports_3_basketball", word: "basketball", topic: "sports", mode: "letters" },
      { id: "education_1_school", word: "school", topic: "education", mode: "flashcard" },
      { id: "education_3_teacher", word: "teacher", topic: "education", mode: "quiz" },
      { id: "jobs_24_pilot", word: "pilot", topic: "jobs", mode: "flashcard" },
      { id: "fashion_3_t_shirt", word: "t-shirt", topic: "fashion", mode: "sentence" },
    ];

    const dayAllocations = [
      { daysAgo: 6, learnSlice: [0, 4], reviewSlice: [] },
      { daysAgo: 5, learnSlice: [4, 8], reviewSlice: [0, 2] },
      { daysAgo: 4, learnSlice: [8, 12], reviewSlice: [2, 5] },
      { daysAgo: 3, learnSlice: [12, 16], reviewSlice: [4, 9] },
      { daysAgo: 2, learnSlice: [16, 20], reviewSlice: [6, 12] },
      { daysAgo: 1, learnSlice: [20, 22], reviewSlice: [10, 16] },
      { daysAgo: 0, learnSlice: [22, 24], reviewSlice: [0, 4] },
    ];

    const words = {};
    const daily = {};
    const history = [];
    let totalStars = 0;

    for (const alloc of dayAllocations) {
      const dk = offsetDateKey(alloc.daysAgo);
      const learnedIds = [];
      const reviewedIds = [];
      let dayStars = 0;
      let exercises = 0;

      for (let i = alloc.learnSlice[0]; i < alloc.learnSlice[1]; i++) {
        const w = sampleWords[i];
        if (!w) continue;
        words[w.id] = {
          wordId: w.id,
          word: w.word,
          topic: w.topic,
          firstLearnedDate: dk,
          lastReviewedDate: dk,
          reviewCount: 0,
          status: "mastered",
        };
        learnedIds.push(w.id);
        dayStars += 2;
        exercises += 1;
        history.unshift({
          id: `seed_l_${dk}_${i}`,
          at: new Date(Date.now() - alloc.daysAgo * 86400000 - i * 60000).toISOString(),
          date: dk,
          wordId: w.id,
          word: w.word,
          topic: w.topic,
          mode: w.mode,
          eventType: "learn",
          correct: true,
          stars: 2,
        });
      }

      for (let i = alloc.reviewSlice[0]; i < alloc.reviewSlice[1]; i++) {
        const w = sampleWords[i];
        if (!w || !words[w.id]) continue;
        words[w.id].reviewCount += 1;
        words[w.id].lastReviewedDate = dk;
        reviewedIds.push(w.id);
        dayStars += 1;
        exercises += 1;
        history.unshift({
          id: `seed_r_${dk}_${i}`,
          at: new Date(Date.now() - alloc.daysAgo * 86400000 - (i + 25) * 60000).toISOString(),
          date: dk,
          wordId: w.id,
          word: w.word,
          topic: w.topic,
          mode: w.mode,
          eventType: "review",
          correct: true,
          stars: 1,
        });
      }

      totalStars += dayStars;
      daily[dk] = {
        learned: learnedIds.length,
        reviewed: reviewedIds.length,
        stars: dayStars,
        exercises,
        learnedIds,
        reviewedIds,
      };
    }

    history.sort((a, b) => (a.at < b.at ? 1 : -1));

    return {
      users: {
        demo: {
          username: "demo",
          displayName: "Bé Minh (Demo)",
          avatar: "🐯",
          pinCheck: hashSimple("demo:1234"),
          dailyGoal: 15,
          createdAt: offsetDateKey(6) + "T08:00:00.000Z",
          stats: { totalStars, currentStreak: 6, bestStreak: 12 },
          words,
          daily,
          history,
        },
      },
    };
  }

  function loadLocalStore() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.users) return parsed;
      }
    } catch {}
    const seeded = createSeedLocalStore();
    saveLocalStore(seeded);
    return seeded;
  }

  function saveLocalStore(storeObj) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(storeObj));
    } catch {}
  }

  function computeDailyStreak(dailyMap) {
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const dk = offsetDateKey(i);
      const e = dailyMap[dk];
      if (e && (e.learned > 0 || e.reviewed > 0 || e.exercises > 0)) {
        streak += 1;
      } else if (i === 0) {
        continue;
      } else {
        break;
      }
    }
    return streak;
  }

  function toPublicUser(user) {
    if (!user) return null;
    const words = user.words || {};
    const daily = user.daily || {};
    const totalLearned = Object.values(words).filter((w) => w && w.firstLearnedDate).length;
    const totalReviewedCount = Object.values(words).reduce((s, w) => s + (Number(w?.reviewCount) || 0), 0);
    const reviewQueueCount = Object.values(words).filter((w) => w && w.status === "review").length;
    return {
      username: user.username,
      displayName: user.displayName,
      avatar: user.avatar || "🐯",
      dailyGoal: user.dailyGoal || 15,
      createdAt: user.createdAt,
      stats: {
        totalStars: user.stats?.totalStars || 0,
        currentStreak: user.stats?.currentStreak || 0,
        bestStreak: user.stats?.bestStreak || 0,
        dailyStreak: computeDailyStreak(daily),
        totalLearned,
        totalReviewedCount,
        reviewQueueCount,
      },
      words,
      daily,
      history: (user.history || []).slice(0, 200),
    };
  }

  function getLocalAccounts(storeObj) {
    return Object.values(storeObj.users).map((u) => ({
      username: u.username,
      displayName: u.displayName,
      avatar: u.avatar || "🐯",
    }));
  }

  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      credentials: "same-origin",
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
    if (res.status === 404) {
      throw new Error("NOT_SUPPORTED");
    }
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  }

  async function init() {
    try {
      const { data } = await apiFetch("/api/practice/auth/me", { method: "GET" });
      backendMode = "server";
      currentUser = data.user || null;
      cachedAccounts = data.accounts || [];
      return { authenticated: Boolean(currentUser), user: currentUser, accounts: cachedAccounts, mode: backendMode, dbMode: data.dbMode || "mysql" };
    } catch {
      backendMode = "local";
      const storeObj = loadLocalStore();
      cachedAccounts = getLocalAccounts(storeObj);
      const savedUname = localStorage.getItem(LOCAL_SESSION_KEY);
      if (savedUname && storeObj.users[savedUname]) {
        currentUser = toPublicUser(storeObj.users[savedUname]);
      } else {
        currentUser = null;
      }
      return { authenticated: Boolean(currentUser), user: currentUser, accounts: cachedAccounts, mode: backendMode };
    }
  }

  const STRONG_PIN_ERROR =
    "Mật khẩu / mã PIN phải có tối thiểu 12 ký tự, bao gồm chữ hoa, chữ thường và ít nhất 1 ký tự đặc biệt (ví dụ: !@#$%^&*).";

  function validateStrongPin(pin) {
    const s = String(pin || "").trim();
    if (s.length < 12 || s.length > 128) return { ok: false, error: STRONG_PIN_ERROR };
    if (!/[A-Z]/.test(s) || !/[a-z]/.test(s) || !/[^A-Za-z0-9\s]/.test(s)) {
      return { ok: false, error: STRONG_PIN_ERROR };
    }
    return { ok: true, value: s };
  }

  async function register({ username, pin, displayName, avatar }) {
    const pinCheck = validateStrongPin(pin);
    if (!pinCheck.ok) {
      return { ok: false, error: pinCheck.error };
    }
    const cleanPin = pinCheck.value;

    if (backendMode === "server") {
      try {
        const res = await apiFetch("/api/practice/auth/register", {
          method: "POST",
          body: JSON.stringify({ username, pin: cleanPin, displayName, avatar }),
        });
        if (!res.ok || !res.data.ok) return { ok: false, error: res.data.error || "Đăng ký thất bại" };
        currentUser = res.data.user;
        return { ok: true, user: currentUser };
      } catch (err) {
        if (err.message !== "NOT_SUPPORTED") return { ok: false, error: "Không kết nối được máy chủ." };
        backendMode = "local";
      }
    }

    const storeObj = loadLocalStore();
    const uname = normalizeUsername(username);
    if (uname.length < 3 || uname.length > 24) {
      return { ok: false, error: "Tên đăng nhập cần từ 3–24 ký tự (chữ, số, ., _, -)." };
    }
    if (storeObj.users[uname]) {
      return { ok: false, error: `Tài khoản '${uname}' đã tồn tại.` };
    }
    const newUser = {
      username: uname,
      displayName: String(displayName || uname).trim().slice(0, 40) || uname,
      avatar: String(avatar || "🐼").slice(0, 8),
      pinCheck: hashSimple(`${uname}:${cleanPin}`),
      dailyGoal: 15,
      createdAt: new Date().toISOString(),
      stats: { totalStars: 0, currentStreak: 0, bestStreak: 0 },
      words: {},
      daily: {},
      history: [],
    };
    storeObj.users[uname] = newUser;
    saveLocalStore(storeObj);
    localStorage.setItem(LOCAL_SESSION_KEY, uname);
    cachedAccounts = getLocalAccounts(storeObj);
    currentUser = toPublicUser(newUser);
    return { ok: true, user: currentUser };
  }

  async function login({ username, pin }) {
    if (backendMode === "server") {
      try {
        const res = await apiFetch("/api/practice/auth/login", {
          method: "POST",
          body: JSON.stringify({ username, pin }),
        });
        if (!res.ok || !res.data.ok) return { ok: false, error: res.data.error || "Đăng nhập thất bại" };
        currentUser = res.data.user;
        return { ok: true, user: currentUser };
      } catch (err) {
        if (err.message !== "NOT_SUPPORTED") return { ok: false, error: "Không kết nối được máy chủ." };
        backendMode = "local";
      }
    }

    const storeObj = loadLocalStore();
    const uname = normalizeUsername(username);
    const user = storeObj.users[uname];
    if (!user) return { ok: false, error: "Không tìm thấy tài khoản học sinh này." };
    if (user.pinCheck !== hashSimple(`${uname}:${String(pin || "").trim()}`)) {
      return { ok: false, error: "Mật khẩu / mã PIN chưa chính xác." };
    }
    localStorage.setItem(LOCAL_SESSION_KEY, uname);
    currentUser = toPublicUser(user);
    return { ok: true, user: currentUser };
  }

  async function logout() {
    if (backendMode === "server") {
      try {
        await apiFetch("/api/practice/auth/logout", { method: "POST", body: "{}" });
      } catch {}
    }
    localStorage.removeItem(LOCAL_SESSION_KEY);
    currentUser = null;
    return { ok: true };
  }

  async function recordEvent({ wordId, word, topic, mode, correct, forceReview }) {
    if (!currentUser) return { ok: false, error: "Chưa đăng nhập" };
    if (backendMode === "server") {
      try {
        const res = await apiFetch("/api/practice/history/record", {
          method: "POST",
          body: JSON.stringify({ wordId, word, topic, mode, correct, forceReview }),
        });
        if (res.ok && res.data.ok) {
          currentUser = res.data.user;
          return res.data;
        }
      } catch (err) {
        if (err.message === "NOT_SUPPORTED") backendMode = "local";
      }
    }

    const storeObj = loadLocalStore();
    const user = storeObj.users[currentUser.username];
    if (!user) return { ok: false };

    const today = toDateKey();
    if (!user.daily[today]) {
      user.daily[today] = { learned: 0, reviewed: 0, stars: 0, exercises: 0, learnedIds: [], reviewedIds: [] };
    }
    const day = user.daily[today];
    day.exercises += 1;

    const existing = user.words[wordId];
    const isCorrect = Boolean(correct);
    const isMarkReview = Boolean(forceReview);
    let eventType = "practice";
    let starsEarned = 0;

    if (isMarkReview) {
      eventType = existing && existing.firstLearnedDate ? "review" : "practice";
      user.words[wordId] = {
        wordId,
        word,
        topic: topic || existing?.topic || "vocab",
        firstLearnedDate: existing?.firstLearnedDate || null,
        lastReviewedDate: today,
        reviewCount: (existing?.reviewCount || 0) + (existing?.firstLearnedDate ? 1 : 0),
        status: "review",
      };
      user.stats.currentStreak = 0;
    } else if (isCorrect && (!existing || !existing.firstLearnedDate)) {
      eventType = "learn";
      starsEarned = mode === "letters" || mode === "sentence" ? 2 : 1;
      user.words[wordId] = {
        wordId,
        word,
        topic: topic || "vocab",
        firstLearnedDate: today,
        lastReviewedDate: today,
        reviewCount: 0,
        status: "mastered",
      };
      if (!day.learnedIds.includes(wordId)) day.learnedIds.push(wordId);
      day.learned = day.learnedIds.length;
      user.stats.currentStreak += 1;
      if (user.stats.currentStreak > user.stats.bestStreak) user.stats.bestStreak = user.stats.currentStreak;
    } else if (existing && existing.firstLearnedDate) {
      eventType = "review";
      existing.reviewCount = (existing.reviewCount || 0) + 1;
      existing.lastReviewedDate = today;
      if (isCorrect) {
        existing.status = "mastered";
        starsEarned = 1;
        if (!day.reviewedIds.includes(wordId)) day.reviewedIds.push(wordId);
        day.reviewed = day.reviewedIds.length;
        user.stats.currentStreak += 1;
        if (user.stats.currentStreak > user.stats.bestStreak) user.stats.bestStreak = user.stats.currentStreak;
      } else {
        existing.status = "review";
        user.stats.currentStreak = 0;
      }
    } else {
      eventType = "practice";
      user.words[wordId] = {
        wordId,
        word,
        topic: topic || "vocab",
        firstLearnedDate: null,
        lastReviewedDate: today,
        reviewCount: 0,
        status: "review",
      };
      user.stats.currentStreak = 0;
    }

    day.stars += starsEarned;
    user.stats.totalStars += starsEarned;
    user.history.unshift({
      id: `ev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      at: new Date().toISOString(),
      date: today,
      wordId,
      word,
      topic: topic || "vocab",
      mode: mode || "flashcard",
      eventType,
      correct: isCorrect && !isMarkReview,
      stars: starsEarned,
    });
    if (user.history.length > 300) user.history.length = 300;
    saveLocalStore(storeObj);
    currentUser = toPublicUser(user);
    return { ok: true, eventType, starsEarned, user: currentUser };
  }

  async function updateProfile(patch) {
    if (!currentUser) return { ok: false };
    if (backendMode === "server") {
      try {
        const res = await apiFetch("/api/practice/profile", {
          method: "POST",
          body: JSON.stringify(patch),
        });
        if (res.ok && res.data.ok) {
          currentUser = res.data.user;
          return res.data;
        }
      } catch {}
    }

    const storeObj = loadLocalStore();
    const user = storeObj.users[currentUser.username];
    if (!user) return { ok: false };
    if (patch.displayName) user.displayName = String(patch.displayName).trim().slice(0, 40);
    if (patch.avatar) user.avatar = String(patch.avatar).trim().slice(0, 8);
    if (patch.dailyGoal) user.dailyGoal = Math.max(5, Math.min(100, Number(patch.dailyGoal) || 15));
    saveLocalStore(storeObj);
    cachedAccounts = getLocalAccounts(storeObj);
    currentUser = toPublicUser(user);
    return { ok: true, user: currentUser };
  }

  async function resetProgress() {
    if (!currentUser) return { ok: false };
    if (backendMode === "server") {
      try {
        const res = await apiFetch("/api/practice/history/reset", { method: "POST", body: "{}" });
        if (res.ok && res.data.ok) {
          currentUser = res.data.user;
          return res.data;
        }
      } catch {}
    }

    const storeObj = loadLocalStore();
    const user = storeObj.users[currentUser.username];
    if (!user) return { ok: false };
    user.stats = { totalStars: 0, currentStreak: 0, bestStreak: 0 };
    user.words = {};
    user.daily = {};
    user.history = [];
    saveLocalStore(storeObj);
    currentUser = toPublicUser(user);
    return { ok: true, user: currentUser };
  }

  global.IGEM_PRACTICE_AUTH = {
    init,
    register,
    login,
    logout,
    recordEvent,
    updateProfile,
    resetProgress,
    getUser: () => currentUser,
    getRecentUsers: () => cachedAccounts,
    getMode: () => backendMode,
    toDateKey,
    validateStrongPin,
  };
})(window);
