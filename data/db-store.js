"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const mysqlDb = require("../db/mysql");
const fallbackPracticeStore = require("./practice-store");

const TEACHER_FALLBACK_PATH = path.join(__dirname, "teachers-fallback.json");
const fallbackTeacherSessions = new Map();

let storageMode = "fallback-json"; // 'mysql' | 'fallback-json'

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

function hashSecret(secret, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(String(secret), salt, 32).toString("hex");
  return { salt, hash };
}

function verifySecret(secret, salt, expectedHash) {
  try {
    const actual = crypto.scryptSync(String(secret), salt, 32);
    const expected = Buffer.from(expectedHash, "hex");
    if (actual.length !== expected.length) return false;
    return crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function parseJsonArr(val) {
  if (Array.isArray(val)) return val;
  if (!val) return [];
  try {
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function computeDailyStreak(dailyMap) {
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const dk = offsetDateKey(i);
    const entry = dailyMap[dk];
    if (entry && (entry.learned > 0 || entry.reviewed > 0 || entry.exercises > 0)) {
      streak += 1;
    } else if (i === 0) {
      continue;
    } else {
      break;
    }
  }
  return streak;
}

// ============================================================================
// FALLBACK TEACHER STORE (used only when local MySQL is not configured)
// ============================================================================
function loadFallbackTeachers() {
  try {
    if (fs.existsSync(TEACHER_FALLBACK_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(TEACHER_FALLBACK_PATH, "utf8"));
      if (parsed && parsed.teachers) return parsed;
    }
  } catch {}
  const defaultUser = (process.env.DEFAULT_TEACHER_USER || "teacher").trim().toLowerCase();
  const defaultPass = (process.env.TEACHER_PIN || "esmart2026").trim();
  const { salt, hash } = hashSecret(defaultPass);
  const initial = {
    teachers: {
      [defaultUser]: {
        id: 1,
        username: defaultUser,
        displayName: "Giảng viên ESmart-Learning",
        salt,
        hash,
        role: "teacher",
      },
    },
  };
  try {
    fs.writeFileSync(TEACHER_FALLBACK_PATH, JSON.stringify(initial, null, 2), "utf8");
  } catch {}
  return initial;
}

function saveFallbackTeachers(obj) {
  try {
    fs.writeFileSync(TEACHER_FALLBACK_PATH, JSON.stringify(obj, null, 2), "utf8");
  } catch {}
}

// ============================================================================
// INIT & HEALTH
// ============================================================================
async function init() {
  const res = await mysqlDb.testConnection();
  if (res.connected) {
    storageMode = "mysql";
    return { mode: storageMode, connected: true };
  }
  const strictDb = String(process.env.STRICT_DB || "false").toLowerCase() === "true";
  const allowFallback = String(process.env.DB_FALLBACK_JSON || "true").toLowerCase() !== "false";
  if (strictDb || !allowFallback) {
    throw new Error(`Không thể kết nối MySQL (STRICT_DB=true): ${res.error}`);
  }
  storageMode = "fallback-json";
  return { mode: storageMode, connected: false, error: res.error };
}

function getHealth() {
  const status = mysqlDb.getDbStatus();
  return {
    mode: storageMode,
    connected: status.connected,
    host: status.host,
    port: status.port,
    database: status.database,
    ssl: status.ssl,
    lastError: status.lastError,
  };
}

// ============================================================================
// MYSQL HYDRATION HELPER FOR STUDENT PUBLIC STATE
// ============================================================================
async function buildStudentPublicStateMysql(studentRow) {
  if (!studentRow) return null;
  const pool = mysqlDb.getPool();
  const sid = studentRow.id;

  const [wordRows] = await pool.query(
    "SELECT word_id, word, topic, status, first_learned_date, last_reviewed_date, review_count FROM student_word_progress WHERE student_id = ?",
    [sid]
  );
  const [dailyRows] = await pool.query(
    "SELECT stat_date, learned_count, reviewed_count, stars_earned, exercises_count, learned_ids_json, reviewed_ids_json FROM student_daily_stats WHERE student_id = ?",
    [sid]
  );
  const [histRows] = await pool.query(
    "SELECT id, word_id, word, topic, mode, event_type, is_correct, stars_earned, stat_date, created_at FROM student_learning_history WHERE student_id = ? ORDER BY created_at DESC LIMIT 200",
    [sid]
  );

  const words = {};
  for (const r of wordRows) {
    words[r.word_id] = {
      wordId: r.word_id,
      word: r.word,
      topic: r.topic,
      status: r.status,
      firstLearnedDate: r.first_learned_date || null,
      lastReviewedDate: r.last_reviewed_date || null,
      reviewCount: Number(r.review_count) || 0,
    };
  }

  const daily = {};
  for (const d of dailyRows) {
    const dk = String(d.stat_date).slice(0, 10);
    daily[dk] = {
      learned: Number(d.learned_count) || 0,
      reviewed: Number(d.reviewed_count) || 0,
      stars: Number(d.stars_earned) || 0,
      exercises: Number(d.exercises_count) || 0,
      learnedIds: parseJsonArr(d.learned_ids_json),
      reviewedIds: parseJsonArr(d.reviewed_ids_json),
    };
  }

  const history = histRows.map((h) => ({
    id: h.id,
    at: new Date(h.created_at).toISOString(),
    date: String(h.stat_date).slice(0, 10),
    wordId: h.word_id,
    word: h.word,
    topic: h.topic,
    mode: h.mode,
    eventType: h.event_type,
    correct: Boolean(h.is_correct),
    stars: Number(h.stars_earned) || 0,
  }));

  const totalLearned = Object.values(words).filter((w) => w && w.firstLearnedDate).length;
  const totalReviewedCount = Object.values(words).reduce((s, w) => s + (Number(w.reviewCount) || 0), 0);
  const reviewQueueCount = Object.values(words).filter((w) => w && w.status === "review").length;

  return {
    id: sid,
    username: studentRow.username,
    displayName: studentRow.display_name,
    avatar: studentRow.avatar || "🐯",
    dailyGoal: Number(studentRow.daily_goal) || 15,
    createdAt: studentRow.created_at,
    stats: {
      totalStars: Number(studentRow.total_stars) || 0,
      currentStreak: Number(studentRow.current_streak) || 0,
      bestStreak: Number(studentRow.best_streak) || 0,
      dailyStreak: computeDailyStreak(daily),
      totalLearned,
      totalReviewedCount,
      reviewQueueCount,
    },
    words,
    daily,
    history,
  };
}

// ============================================================================
// TEACHER AUTHENTICATION
// ============================================================================
async function registerTeacher({ username, password, displayName, inviteCode }) {
  const expectedInvite = (process.env.TEACHER_PIN || "esmart2026").trim();
  if (String(inviteCode || "").trim() !== expectedInvite) {
    return { ok: false, error: `Mã xác thực trung tâm không đúng (mặc định: ${expectedInvite}).` };
  }
  const uname = normalizeUsername(username);
  if (uname.length < 3 || uname.length > 30) {
    return { ok: false, error: "Tên đăng nhập Giảng viên cần từ 3–30 ký tự." };
  }
  const cleanPass = String(password || "").trim();
  if (cleanPass.length < 4) {
    return { ok: false, error: "Mật khẩu Giảng viên cần tối thiểu 4 ký tự." };
  }
  const cleanName = String(displayName || uname).trim().slice(0, 80) || uname;
  const { salt, hash } = hashSecret(cleanPass);

  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const [existing] = await pool.query("SELECT id FROM teachers WHERE username = ?", [uname]);
    if (existing.length > 0) {
      return { ok: false, error: `Tài khoản giảng viên '${uname}' đã tồn tại.` };
    }
    const [res] = await pool.query(
      "INSERT INTO teachers (username, display_name, password_salt, password_hash, role) VALUES (?, ?, ?, ?, 'teacher')",
      [uname, cleanName, salt, hash]
    );
    const token = crypto.randomBytes(24).toString("hex");
    await pool.query(
      "INSERT INTO sessions (token, role, user_id, username, expires_at) VALUES (?, 'teacher', ?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))",
      [token, res.insertId, uname]
    );
    return {
      ok: true,
      token,
      teacher: { id: res.insertId, username: uname, displayName: cleanName, role: "teacher" },
    };
  }

  const store = loadFallbackTeachers();
  if (store.teachers[uname]) {
    return { ok: false, error: `Tài khoản giảng viên '${uname}' đã tồn tại.` };
  }
  const id = Object.keys(store.teachers).length + 1;
  store.teachers[uname] = { id, username: uname, displayName: cleanName, salt, hash, role: "teacher" };
  saveFallbackTeachers(store);
  const token = crypto.randomBytes(24).toString("hex");
  fallbackTeacherSessions.set(token, { id, username: uname, displayName: cleanName, role: "teacher" });
  return { ok: true, token, teacher: { id, username: uname, displayName: cleanName, role: "teacher" } };
}

async function loginTeacher({ username, password, pin }) {
  const defaultUser = (process.env.DEFAULT_TEACHER_USER || "teacher").trim().toLowerCase();
  const uname = normalizeUsername(username || defaultUser);
  const secret = String(password !== undefined ? password : pin || "").trim();
  const envPin = (process.env.TEACHER_PIN || "esmart2026").trim();

  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const [rows] = await pool.query("SELECT id, username, display_name, password_salt, password_hash, role FROM teachers WHERE username = ?", [uname]);
    if (rows.length === 0) {
      return { ok: false, error: "Không tìm thấy tài khoản Giảng viên này." };
    }
    const row = rows[0];
    const valid = verifySecret(secret, row.password_salt, row.password_hash) || (uname === defaultUser && secret === envPin);
    if (!valid) {
      return { ok: false, error: `Mật khẩu hoặc mã PIN Giảng viên không đúng (mặc định: ${defaultUser} / ${envPin}).` };
    }
    const token = crypto.randomBytes(24).toString("hex");
    await pool.query(
      "INSERT INTO sessions (token, role, user_id, username, expires_at) VALUES (?, 'teacher', ?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))",
      [token, row.id, row.username]
    );
    return {
      ok: true,
      token,
      teacher: { id: row.id, username: row.username, displayName: row.display_name, role: row.role },
    };
  }

  const store = loadFallbackTeachers();
  const row = store.teachers[uname];
  if (!row) {
    return { ok: false, error: "Không tìm thấy tài khoản Giảng viên này." };
  }
  const valid = verifySecret(secret, row.salt, row.hash) || (uname === defaultUser && secret === envPin);
  if (!valid) {
    return { ok: false, error: `Mật khẩu hoặc mã PIN Giảng viên không đúng (mặc định: ${defaultUser} / ${envPin}).` };
  }
  const token = crypto.randomBytes(24).toString("hex");
  const teacher = { id: row.id, username: row.username, displayName: row.displayName, role: row.role };
  fallbackTeacherSessions.set(token, teacher);
  return { ok: true, token, teacher };
}

async function getTeacherSession(token) {
  if (!token) return null;
  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const [rows] = await pool.query(
      "SELECT t.id, t.username, t.display_name, t.role FROM sessions s JOIN teachers t ON s.user_id = t.id WHERE s.token = ? AND s.role = 'teacher' AND s.expires_at > NOW()",
      [token]
    );
    if (!rows.length) return null;
    return { id: rows[0].id, username: rows[0].username, displayName: rows[0].display_name, role: rows[0].role };
  }
  return fallbackTeacherSessions.get(token) || null;
}

async function logoutSession(token) {
  if (!token) return;
  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    await pool.query("DELETE FROM sessions WHERE token = ?", [token]);
    return;
  }
  fallbackTeacherSessions.delete(token);
  fallbackPracticeStore.logout(token);
}

// ============================================================================
// STUDENT AUTHENTICATION & LEARNING HISTORY
// ============================================================================
async function registerStudent({ username, pin, displayName, avatar }) {
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.register({ username, pin, displayName, avatar });
  }
  const uname = normalizeUsername(username);
  if (uname.length < 3 || uname.length > 24) {
    return { ok: false, error: "Tên đăng nhập cần từ 3–24 ký tự (chữ, số, ., _, -)." };
  }
  const cleanPin = String(pin || "").trim();
  if (cleanPin.length < 4 || cleanPin.length > 20) {
    return { ok: false, error: "Mật khẩu / mã PIN cần tối thiểu 4 ký tự." };
  }
  const pool = mysqlDb.getPool();
  const [exists] = await pool.query("SELECT id FROM students WHERE username = ?", [uname]);
  if (exists.length > 0) {
    return { ok: false, error: `Tài khoản '${uname}' đã tồn tại. Hãy chọn tên khác hoặc đăng nhập.` };
  }
  const { salt, hash } = hashSecret(cleanPin);
  const cleanName = String(displayName || uname).trim().slice(0, 40) || uname;
  const cleanAv = String(avatar || "🐼").slice(0, 8);
  const [res] = await pool.query(
    "INSERT INTO students (username, display_name, avatar, pin_salt, pin_hash, daily_goal) VALUES (?, ?, ?, ?, ?, 15)",
    [uname, cleanName, cleanAv, salt, hash]
  );
  const token = crypto.randomBytes(24).toString("hex");
  await pool.query(
    "INSERT INTO sessions (token, role, user_id, username, expires_at) VALUES (?, 'student', ?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))",
    [token, res.insertId, uname]
  );
  const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [res.insertId]);
  return { ok: true, token, user: await buildStudentPublicStateMysql(rows[0]) };
}

async function loginStudent({ username, pin }) {
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.login({ username, pin });
  }
  const uname = normalizeUsername(username);
  const pool = mysqlDb.getPool();
  const [rows] = await pool.query("SELECT * FROM students WHERE username = ?", [uname]);
  if (rows.length === 0) {
    return { ok: false, error: "Không tìm thấy tài khoản học sinh này." };
  }
  const row = rows[0];
  if (!verifySecret(String(pin || "").trim(), row.pin_salt, row.pin_hash)) {
    return { ok: false, error: "Mật khẩu / mã PIN chưa chính xác." };
  }
  const token = crypto.randomBytes(24).toString("hex");
  await pool.query(
    "INSERT INTO sessions (token, role, user_id, username, expires_at) VALUES (?, 'student', ?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))",
    [token, row.id, row.username]
  );
  return { ok: true, token, user: await buildStudentPublicStateMysql(row) };
}

async function getStudentSession(token) {
  if (!token) return null;
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.getSessionUser(token);
  }
  const pool = mysqlDb.getPool();
  const [rows] = await pool.query(
    "SELECT st.* FROM sessions s JOIN students st ON s.user_id = st.id WHERE s.token = ? AND s.role = 'student' AND s.expires_at > NOW()",
    [token]
  );
  return rows.length ? rows[0] : null;
}

async function getStudentPublicState(studentObjOrRow) {
  if (!studentObjOrRow) return null;
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.getUserPublicState(studentObjOrRow);
  }
  return buildStudentPublicStateMysql(studentObjOrRow);
}

async function listStudentProfiles() {
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.listAccountProfiles();
  }
  const pool = mysqlDb.getPool();
  const [rows] = await pool.query("SELECT username, display_name, avatar FROM students ORDER BY id ASC LIMIT 30");
  return rows.map((r) => ({
    username: r.username,
    displayName: r.display_name,
    avatar: r.avatar || "🐯",
  }));
}

async function updateStudentProfile(studentObjOrRow, patch) {
  if (!studentObjOrRow) return { ok: false, error: "Chưa đăng nhập" };
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.updateProfile(studentObjOrRow.username, patch);
  }
  const pool = mysqlDb.getPool();
  const updates = [];
  const params = [];
  if (patch.displayName !== undefined) {
    const clean = String(patch.displayName).trim().slice(0, 40);
    if (clean) {
      updates.push("display_name = ?");
      params.push(clean);
    }
  }
  if (patch.avatar !== undefined) {
    const av = String(patch.avatar).trim().slice(0, 8);
    if (av) {
      updates.push("avatar = ?");
      params.push(av);
    }
  }
  if (patch.dailyGoal !== undefined) {
    const g = Math.max(5, Math.min(100, Number(patch.dailyGoal) || 15));
    updates.push("daily_goal = ?");
    params.push(g);
  }
  if (updates.length) {
    params.push(studentObjOrRow.id);
    await pool.query(`UPDATE students SET ${updates.join(", ")} WHERE id = ?`, params);
  }
  const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [studentObjOrRow.id]);
  return { ok: true, user: await buildStudentPublicStateMysql(rows[0]) };
}

async function recordStudentWordEvent(studentObjOrRow, { wordId, word, topic, mode, correct, forceReview }) {
  if (!studentObjOrRow) return { ok: false, error: "Chưa đăng nhập" };
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.recordWordEvent(studentObjOrRow.username, { wordId, word, topic, mode, correct, forceReview });
  }
  if (!wordId || !word) return { ok: false, error: "Thiếu thông tin từ vựng" };

  const pool = mysqlDb.getPool();
  const conn = await pool.getConnection();
  const today = toDateKey();
  const sid = studentObjOrRow.id;

  try {
    await conn.beginTransaction();
    const [stRows] = await conn.query("SELECT * FROM students WHERE id = ? FOR UPDATE", [sid]);
    const st = stRows[0];
    const [wordRows] = await conn.query(
      "SELECT * FROM student_word_progress WHERE student_id = ? AND word_id = ? FOR UPDATE",
      [sid, wordId]
    );
    const existing = wordRows[0] || null;

    const [dailyRows] = await conn.query(
      "SELECT * FROM student_daily_stats WHERE student_id = ? AND stat_date = ? FOR UPDATE",
      [sid, today]
    );
    const dayRow = dailyRows[0] || {
      learned_count: 0,
      reviewed_count: 0,
      stars_earned: 0,
      exercises_count: 0,
      learned_ids_json: [],
      reviewed_ids_json: [],
    };
    const learnedIds = parseJsonArr(dayRow.learned_ids_json);
    const reviewedIds = parseJsonArr(dayRow.reviewed_ids_json);
    const exercisesCount = (Number(dayRow.exercises_count) || 0) + 1;

    const isCorrect = Boolean(correct);
    const isMarkReview = Boolean(forceReview);
    let eventType = "practice";
    let starsEarned = 0;
    let nextStreak = Number(st.current_streak) || 0;
    let bestStreak = Number(st.best_streak) || 0;

    if (isMarkReview) {
      eventType = existing && existing.first_learned_date ? "review" : "practice";
      const nextReviewCount = (existing?.review_count || 0) + (existing?.first_learned_date ? 1 : 0);
      await conn.query(
        `INSERT INTO student_word_progress (student_id, word_id, word, topic, status, first_learned_date, last_reviewed_date, review_count)
         VALUES (?, ?, ?, ?, 'review', ?, ?, ?)
         ON DUPLICATE KEY UPDATE status='review', last_reviewed_date=VALUES(last_reviewed_date), review_count=VALUES(review_count)`,
        [sid, wordId, word, topic || existing?.topic || "vocab", existing?.first_learned_date || null, today, nextReviewCount]
      );
      nextStreak = 0;
    } else if (isCorrect && (!existing || !existing.first_learned_date)) {
      eventType = "learn";
      starsEarned = mode === "letters" || mode === "sentence" ? 2 : 1;
      await conn.query(
        `INSERT INTO student_word_progress (student_id, word_id, word, topic, status, first_learned_date, last_reviewed_date, review_count)
         VALUES (?, ?, ?, ?, 'mastered', ?, ?, 0)
         ON DUPLICATE KEY UPDATE status='mastered', first_learned_date=VALUES(first_learned_date), last_reviewed_date=VALUES(last_reviewed_date)`,
        [sid, wordId, word, topic || "vocab", today, today]
      );
      if (!learnedIds.includes(wordId)) learnedIds.push(wordId);
      nextStreak += 1;
      if (nextStreak > bestStreak) bestStreak = nextStreak;
    } else if (existing && existing.first_learned_date) {
      eventType = "review";
      const nextReviewCount = (Number(existing.review_count) || 0) + 1;
      const nextStatus = isCorrect ? "mastered" : "review";
      await conn.query(
        "UPDATE student_word_progress SET status = ?, last_reviewed_date = ?, review_count = ? WHERE student_id = ? AND word_id = ?",
        [nextStatus, today, nextReviewCount, sid, wordId]
      );
      if (isCorrect) {
        starsEarned = 1;
        if (!reviewedIds.includes(wordId)) reviewedIds.push(wordId);
        nextStreak += 1;
        if (nextStreak > bestStreak) bestStreak = nextStreak;
      } else {
        nextStreak = 0;
      }
    } else {
      eventType = "practice";
      await conn.query(
        `INSERT INTO student_word_progress (student_id, word_id, word, topic, status, first_learned_date, last_reviewed_date, review_count)
         VALUES (?, ?, ?, ?, 'review', NULL, ?, 0)
         ON DUPLICATE KEY UPDATE status='review', last_reviewed_date=VALUES(last_reviewed_date)`,
        [sid, wordId, word, topic || "vocab", today]
      );
      nextStreak = 0;
    }

    const totalStars = (Number(st.total_stars) || 0) + starsEarned;
    await conn.query(
      "UPDATE students SET total_stars = ?, current_streak = ?, best_streak = ? WHERE id = ?",
      [totalStars, nextStreak, bestStreak, sid]
    );

    const dayStars = (Number(dayRow.stars_earned) || 0) + starsEarned;
    await conn.query(
      `INSERT INTO student_daily_stats (student_id, stat_date, learned_count, reviewed_count, stars_earned, exercises_count, learned_ids_json, reviewed_ids_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         learned_count = VALUES(learned_count),
         reviewed_count = VALUES(reviewed_count),
         stars_earned = VALUES(stars_earned),
         exercises_count = VALUES(exercises_count),
         learned_ids_json = VALUES(learned_ids_json),
         reviewed_ids_json = VALUES(reviewed_ids_json)`,
      [sid, today, learnedIds.length, reviewedIds.length, dayStars, exercisesCount, JSON.stringify(learnedIds), JSON.stringify(reviewedIds)]
    );

    const histId = `ev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    await conn.query(
      `INSERT INTO student_learning_history (id, student_id, word_id, word, topic, mode, event_type, is_correct, stars_earned, stat_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [histId, sid, wordId, word, topic || "vocab", mode || "flashcard", eventType, isCorrect && !isMarkReview ? 1 : 0, starsEarned, today]
    );

    await conn.commit();
    const [freshRows] = await pool.query("SELECT * FROM students WHERE id = ?", [sid]);
    return {
      ok: true,
      eventType,
      starsEarned,
      user: await buildStudentPublicStateMysql(freshRows[0]),
    };
  } catch (err) {
    await conn.rollback();
    return { ok: false, error: err.message || "Lỗi lưu lịch sử MySQL" };
  } finally {
    conn.release();
  }
}

async function resetStudentProgress(studentObjOrRow) {
  if (!studentObjOrRow) return { ok: false, error: "Chưa đăng nhập" };
  if (storageMode !== "mysql") {
    return fallbackPracticeStore.resetProgress(studentObjOrRow.username);
  }
  const pool = mysqlDb.getPool();
  const sid = studentObjOrRow.id;
  await pool.query("DELETE FROM student_word_progress WHERE student_id = ?", [sid]);
  await pool.query("DELETE FROM student_daily_stats WHERE student_id = ?", [sid]);
  await pool.query("DELETE FROM student_learning_history WHERE student_id = ?", [sid]);
  await pool.query("UPDATE students SET total_stars = 0, current_streak = 0, best_streak = 0 WHERE id = ?", [sid]);
  const [rows] = await pool.query("SELECT * FROM students WHERE id = ?", [sid]);
  return { ok: true, user: await buildStudentPublicStateMysql(rows[0]) };
}

// ============================================================================
// CLASSROOM STATE PERSISTENCE
// ============================================================================
async function loadClassroomState(roomCode) {
  if (storageMode !== "mysql") return null;
  try {
    const pool = mysqlDb.getPool();
    const [rows] = await pool.query("SELECT * FROM classroom_state WHERE room_code = ?", [roomCode]);
    return rows.length ? rows[0] : null;
  } catch {
    return null;
  }
}

async function saveClassroomState(roomState) {
  if (storageMode !== "mysql") return;
  try {
    const pool = mysqlDb.getPool();
    await pool.query(
      `INSERT INTO classroom_state (room_code, live_lesson_id, live_slide_idx, broadcast_mode, stars_tiger, stars_panda)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         live_lesson_id = VALUES(live_lesson_id),
         live_slide_idx = VALUES(live_slide_idx),
         broadcast_mode = VALUES(broadcast_mode),
         stars_tiger = VALUES(stars_tiger),
         stars_panda = VALUES(stars_panda)`,
      [
        roomState.roomCode,
        roomState.liveLessonId,
        roomState.liveSlideIdx,
        roomState.broadcastMode,
        roomState.stars?.tiger || 0,
        roomState.stars?.panda || 0,
      ]
    );
  } catch {}
}

module.exports = {
  init,
  getHealth,
  getMode: () => storageMode,
  registerTeacher,
  loginTeacher,
  getTeacherSession,
  logoutSession,
  registerStudent,
  loginStudent,
  getStudentSession,
  getStudentPublicState,
  listStudentProfiles,
  updateStudentProfile,
  recordStudentWordEvent,
  resetStudentProgress,
  loadClassroomState,
  saveClassroomState,
};
