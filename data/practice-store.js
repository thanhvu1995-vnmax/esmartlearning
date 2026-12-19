"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const STORE_PATH = path.join(__dirname, "practice-store.json");
const TOKEN_SESSIONS = new Map(); // token -> username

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

const STRONG_SECRET_ERROR =
  "Mật khẩu / mã PIN phải có tối thiểu 12 ký tự, bao gồm chữ hoa, chữ thường và ít nhất 1 ký tự đặc biệt (ví dụ: !@#$%^&*).";

function validateStrongSecret(secret) {
  const s = String(secret || "").trim();
  if (s.length < 12 || s.length > 128) return { ok: false, error: STRONG_SECRET_ERROR };
  if (!/[A-Z]/.test(s) || !/[a-z]/.test(s) || !/[^A-Za-z0-9\s]/.test(s)) {
    return { ok: false, error: STRONG_SECRET_ERROR };
  }
  return { ok: true, value: s };
}

function hashPin(pin, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(String(pin), salt, 32).toString("hex");
  return { salt, hash };
}

function verifyPin(pin, salt, expectedHash) {
  try {
    const actual = crypto.scryptSync(String(pin), salt, 32);
    const expected = Buffer.from(expectedHash, "hex");
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function normalizeUsername(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "");
}

function createSeedDemoUser() {
  const { salt, hash } = hashPin("1234");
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

  // Spread across last 6 days (leaving today active with a few words too)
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
    username: "demo",
    displayName: "Bé Minh (Demo)",
    avatar: "🐯",
    pinSalt: salt,
    pinHash: hash,
    dailyGoal: 15,
    createdAt: offsetDateKey(6) + "T08:00:00.000Z",
    stats: {
      totalStars,
      currentStreak: 6,
      bestStreak: 12,
      dailyStreak: 7,
    },
    words,
    daily,
    history,
  };
}

function loadStore() {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.users) {
        return parsed;
      }
    }
  } catch {
    // Recreate clean store below
  }
  const initial = {
    version: 1,
    users: {
      demo: createSeedDemoUser(),
    },
  };
  saveStore(initial);
  return initial;
}

function saveStore(store) {
  const tmpPath = STORE_PATH + ".tmp";
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), "utf8");
  fs.renameSync(tmpPath, STORE_PATH);
}

let store = loadStore();

function computeDailyStreak(dailyMap) {
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const dk = offsetDateKey(i);
    const entry = dailyMap[dk];
    if (entry && (entry.learned > 0 || entry.reviewed > 0 || entry.exercises > 0)) {
      streak += 1;
    } else if (i === 0) {
      // Allow yesterday streak if user hasn't studied yet today
      continue;
    } else {
      break;
    }
  }
  return streak;
}

function getUserPublicState(user) {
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

function listAccountProfiles() {
  return Object.values(store.users).map((u) => ({
    username: u.username,
    displayName: u.displayName,
    avatar: u.avatar || "🐯",
  }));
}

function createSession(username) {
  const token = crypto.randomBytes(24).toString("hex");
  TOKEN_SESSIONS.set(token, username);
  return token;
}

function getSessionUser(token) {
  if (!token) return null;
  const username = TOKEN_SESSIONS.get(token);
  if (!username || !store.users[username]) return null;
  return store.users[username];
}

function logout(token) {
  if (token) TOKEN_SESSIONS.delete(token);
}

function register({ username, pin, displayName, avatar }) {
  const uname = normalizeUsername(username);
  if (uname.length < 3 || uname.length > 24) {
    return { ok: false, error: "Tên đăng nhập cần từ 3–24 ký tự (chữ, số, ., _, -)." };
  }
  const pinCheck = validateStrongSecret(pin);
  if (!pinCheck.ok) {
    return { ok: false, error: pinCheck.error };
  }
  const cleanPin = pinCheck.value;
  if (store.users[uname]) {
    return { ok: false, error: `Tài khoản '${uname}' đã tồn tại. Hãy chọn tên khác hoặc đăng nhập.` };
  }

  const { salt, hash } = hashPin(cleanPin);
  const cleanName = String(displayName || uname).trim().slice(0, 40) || uname;
  const user = {
    username: uname,
    displayName: cleanName,
    avatar: String(avatar || "🐼").slice(0, 8),
    pinSalt: salt,
    pinHash: hash,
    dailyGoal: 15,
    createdAt: new Date().toISOString(),
    stats: {
      totalStars: 0,
      currentStreak: 0,
      bestStreak: 0,
      dailyStreak: 0,
    },
    words: {},
    daily: {},
    history: [],
  };

  store.users[uname] = user;
  saveStore(store);
  const token = createSession(uname);
  return { ok: true, token, user: getUserPublicState(user) };
}

function login({ username, pin }) {
  const uname = normalizeUsername(username);
  const user = store.users[uname];
  if (!user) {
    return { ok: false, error: "Không tìm thấy tài khoản học sinh này." };
  }
  if (!verifyPin(String(pin || "").trim(), user.pinSalt, user.pinHash)) {
    return { ok: false, error: "Mật khẩu / mã PIN chưa chính xác." };
  }
  const token = createSession(uname);
  return { ok: true, token, user: getUserPublicState(user) };
}

function updateProfile(username, { displayName, avatar, dailyGoal }) {
  const user = store.users[username];
  if (!user) return { ok: false, error: "Chưa đăng nhập" };
  if (displayName !== undefined) {
    const clean = String(displayName).trim().slice(0, 40);
    if (clean) user.displayName = clean;
  }
  if (avatar !== undefined) {
    const av = String(avatar).trim().slice(0, 8);
    if (av) user.avatar = av;
  }
  if (dailyGoal !== undefined) {
    const g = Math.max(5, Math.min(100, Number(dailyGoal) || 15));
    user.dailyGoal = g;
  }
  saveStore(store);
  return { ok: true, user: getUserPublicState(user) };
}

function recordWordEvent(username, { wordId, word, topic, mode, correct, forceReview }) {
  const user = store.users[username];
  if (!user) return { ok: false, error: "Chưa đăng nhập" };
  if (!wordId || !word) return { ok: false, error: "Thiếu thông tin từ vựng" };

  const today = toDateKey();
  if (!user.words) user.words = {};
  if (!user.daily) user.daily = {};
  if (!user.history) user.history = [];
  if (!user.stats) user.stats = { totalStars: 0, currentStreak: 0, bestStreak: 0, dailyStreak: 0 };

  if (!user.daily[today]) {
    user.daily[today] = {
      learned: 0,
      reviewed: 0,
      stars: 0,
      exercises: 0,
      learnedIds: [],
      reviewedIds: [],
    };
  }
  const day = user.daily[today];
  if (!Array.isArray(day.learnedIds)) day.learnedIds = [];
  if (!Array.isArray(day.reviewedIds)) day.reviewedIds = [];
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
    // Newly learned word!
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
    if (!day.learnedIds.includes(wordId)) {
      day.learnedIds.push(wordId);
    }
    day.learned = day.learnedIds.length;
    user.stats.currentStreak += 1;
    if (user.stats.currentStreak > user.stats.bestStreak) {
      user.stats.bestStreak = user.stats.currentStreak;
    }
  } else if (existing && existing.firstLearnedDate) {
    // Word already learned earlier -> count as reviewed / re-learned!
    eventType = "review";
    existing.reviewCount = (existing.reviewCount || 0) + 1;
    existing.lastReviewedDate = today;
    if (isCorrect) {
      existing.status = "mastered";
      starsEarned = 1;
      if (!day.reviewedIds.includes(wordId)) {
        day.reviewedIds.push(wordId);
      }
      day.reviewed = day.reviewedIds.length;
      user.stats.currentStreak += 1;
      if (user.stats.currentStreak > user.stats.bestStreak) {
        user.stats.bestStreak = user.stats.currentStreak;
      }
    } else {
      existing.status = "review";
      user.stats.currentStreak = 0;
    }
  } else {
    // Incorrect on an unlearned word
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
  if (user.history.length > 300) {
    user.history.length = 300;
  }

  saveStore(store);
  return {
    ok: true,
    eventType,
    starsEarned,
    user: getUserPublicState(user),
  };
}

function resetProgress(username) {
  const user = store.users[username];
  if (!user) return { ok: false, error: "Chưa đăng nhập" };
  user.stats = { totalStars: 0, currentStreak: 0, bestStreak: 0, dailyStreak: 0 };
  user.words = {};
  user.daily = {};
  user.history = [];
  saveStore(store);
  return { ok: true, user: getUserPublicState(user) };
}

module.exports = {
  register,
  login,
  logout,
  getSessionUser,
  getUserPublicState,
  listAccountProfiles,
  recordWordEvent,
  updateProfile,
  resetProgress,
  validateStrongSecret,
  STORE_PATH,
};
