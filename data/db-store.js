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
// FALLBACK TEACHER & INVITE CODE STORE (used when local MySQL is not configured)
// ============================================================================
function loadFallbackTeachers() {
  const adminUser = (process.env.CENTER_ADMIN_USER || "admin_gv").trim().toLowerCase();
  const adminPass = (process.env.CENTER_ADMIN_PASSWORD || "ZenEdu@2026!").trim();
  let store = null;
  try {
    if (fs.existsSync(TEACHER_FALLBACK_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(TEACHER_FALLBACK_PATH, "utf8"));
      if (parsed && parsed.teachers && typeof parsed.teachers === "object") {
        store = parsed;
      }
    }
  } catch {}
  if (!store) {
    store = { teachers: {}, inviteCodes: [] };
  }
  if (!Array.isArray(store.inviteCodes)) {
    store.inviteCodes = [];
  }
  let dirty = false;
  if (!store.teachers[adminUser]) {
    const { salt, hash } = hashSecret(adminPass);
    const maxId = Object.values(store.teachers).reduce((m, t) => Math.max(m, Number(t?.id) || 0), 0);
    store.teachers[adminUser] = {
      id: maxId + 1,
      username: adminUser,
      displayName: "Quản trị Giảng viên (Trung tâm)",
      salt,
      hash,
      role: "center_admin",
    };
    dirty = true;
  }
  if (dirty) {
    saveFallbackTeachers(store);
  }
  return store;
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
// TEACHER AUTHENTICATION & CENTER INVITE CODES
// ============================================================================
const INVITE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateInviteCode() {
  const bytes = crypto.randomBytes(8);
  let part1 = "";
  let part2 = "";
  for (let i = 0; i < 4; i++) part1 += INVITE_CHARS[bytes[i] % INVITE_CHARS.length];
  for (let i = 4; i < 8; i++) part2 += INVITE_CHARS[bytes[i] % INVITE_CHARS.length];
  return `ZEN-${part1}-${part2}`;
}

function toTeacherPublic(row) {
  const role = row.role || "teacher";
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name || row.displayName || row.username,
    role,
    canManageInviteCodes: role === "center_admin",
  };
}

function formatInviteRow(row) {
  const expiresAt = row.expires_at || row.expiresAt || null;
  const isActive = Boolean(row.is_active !== undefined ? row.is_active : row.isActive);
  const usedCount = Number(row.used_count !== undefined ? row.used_count : row.usedCount) || 0;
  const maxUses = Number(row.max_uses !== undefined ? row.max_uses : row.maxUses) || 1;
  const expired = Boolean(expiresAt && new Date(expiresAt).getTime() <= Date.now());
  const exhausted = usedCount >= maxUses;
  let status = "active";
  if (!isActive) status = "revoked";
  else if (expired) status = "expired";
  else if (exhausted) status = "exhausted";
  return {
    code: row.code,
    label: row.label || "",
    createdById: Number(row.created_by_id !== undefined ? row.created_by_id : row.createdById) || 0,
    createdByUsername: row.created_by_username || row.createdByUsername || "",
    maxUses,
    usedCount,
    expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
    isActive,
    status,
    createdAt: row.created_at || row.createdAt ? new Date(row.created_at || row.createdAt).toISOString() : null,
  };
}

async function listCenterInviteCodes(teacher) {
  if (!teacher || teacher.role !== "center_admin") {
    return { ok: false, status: 403, error: "Chỉ tài khoản Quản trị Giảng viên trung tâm mới có quyền xem mã xác thực." };
  }
  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const [rows] = await pool.query(
      "SELECT code, label, created_by_id, created_by_username, max_uses, used_count, expires_at, is_active, created_at FROM center_invite_codes ORDER BY created_at DESC LIMIT 200"
    );
    return { ok: true, codes: rows.map(formatInviteRow) };
  }
  const store = loadFallbackTeachers();
  const list = store.inviteCodes.slice().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return { ok: true, codes: list.map(formatInviteRow) };
}

async function createCenterInviteCode(teacher, { label, maxUses, expiresInDays, customCode } = {}) {
  if (!teacher || teacher.role !== "center_admin") {
    return { ok: false, status: 403, error: "Chỉ tài khoản Quản trị Giảng viên trung tâm mới có quyền tạo mã xác thực." };
  }
  let code = String(customCode || "").trim().toUpperCase();
  if (code) {
    if (!/^[A-Z0-9-]{6,32}$/.test(code)) {
      return { ok: false, status: 400, error: "Mã tùy chỉnh chỉ gồm chữ in hoa, số hoặc dấu gạch nối (6–32 ký tự)." };
    }
  } else {
    code = generateInviteCode();
  }
  const cleanLabel = String(label || "").trim().slice(0, 120);
  const cleanMaxUses = Math.max(1, Math.min(100, Number(maxUses) || 5));
  const rawDays = expiresInDays === "" || expiresInDays === null || expiresInDays === undefined ? 30 : Number(expiresInDays);
  const cleanDays = rawDays === 0 ? 0 : Math.max(1, Math.min(365, rawDays || 30));
  const expiresAt = cleanDays > 0 ? new Date(Date.now() + cleanDays * 86400000) : null;

  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const [existing] = await pool.query("SELECT code FROM center_invite_codes WHERE code = ?", [code]);
    if (existing.length > 0) {
      return { ok: false, status: 400, error: `Mã xác thực '${code}' đã tồn tại.` };
    }
    const expiresSql = expiresAt ? expiresAt.toISOString().slice(0, 19).replace("T", " ") : null;
    await pool.query(
      "INSERT INTO center_invite_codes (code, label, created_by_id, created_by_username, max_uses, used_count, expires_at, is_active) VALUES (?, ?, ?, ?, ?, 0, ?, 1)",
      [code, cleanLabel, teacher.id, teacher.username, cleanMaxUses, expiresSql]
    );
    const [rows] = await pool.query("SELECT * FROM center_invite_codes WHERE code = ?", [code]);
    return { ok: true, inviteCode: formatInviteRow(rows[0]) };
  }

  const store = loadFallbackTeachers();
  if (store.inviteCodes.some((c) => c.code === code)) {
    return { ok: false, status: 400, error: `Mã xác thực '${code}' đã tồn tại.` };
  }
  const entry = {
    code,
    label: cleanLabel,
    createdById: teacher.id,
    createdByUsername: teacher.username,
    maxUses: cleanMaxUses,
    usedCount: 0,
    expiresAt: expiresAt ? expiresAt.toISOString() : null,
    isActive: true,
    createdAt: new Date().toISOString(),
  };
  store.inviteCodes.unshift(entry);
  saveFallbackTeachers(store);
  return { ok: true, inviteCode: formatInviteRow(entry) };
}

async function revokeCenterInviteCode(teacher, code) {
  if (!teacher || teacher.role !== "center_admin") {
    return { ok: false, status: 403, error: "Chỉ tài khoản Quản trị Giảng viên trung tâm mới có quyền thu hồi mã xác thực." };
  }
  const cleanCode = String(code || "").trim().toUpperCase();
  if (!cleanCode) {
    return { ok: false, status: 400, error: "Thiếu mã xác thực cần thu hồi." };
  }
  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const [res] = await pool.query("UPDATE center_invite_codes SET is_active = 0 WHERE code = ?", [cleanCode]);
    if (res.affectedRows === 0) {
      return { ok: false, status: 404, error: "Không tìm thấy mã xác thực này." };
    }
    return { ok: true, code: cleanCode };
  }
  const store = loadFallbackTeachers();
  const target = store.inviteCodes.find((c) => c.code === cleanCode);
  if (!target) {
    return { ok: false, status: 404, error: "Không tìm thấy mã xác thực này." };
  }
  target.isActive = false;
  saveFallbackTeachers(store);
  return { ok: true, code: cleanCode };
}

async function registerTeacher({ username, password, displayName, inviteCode }) {
  const cleanCode = String(inviteCode || "").trim().toUpperCase();
  if (!cleanCode) {
    return { ok: false, error: "Vui lòng nhập mã xác thực trung tâm do Quản trị viên cấp." };
  }
  const uname = normalizeUsername(username);
  if (uname.length < 3 || uname.length > 30) {
    return { ok: false, error: "Tên đăng nhập Giảng viên cần từ 3–30 ký tự." };
  }
  const passCheck = validateStrongSecret(password);
  if (!passCheck.ok) {
    return { ok: false, error: passCheck.error };
  }
  const cleanPass = passCheck.value;
  const cleanName = String(displayName || uname).trim().slice(0, 80) || uname;
  const { salt, hash } = hashSecret(cleanPass);

  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const [codeRows] = await conn.query(
        "SELECT code, max_uses, used_count, expires_at, is_active FROM center_invite_codes WHERE code = ? FOR UPDATE",
        [cleanCode]
      );
      if (!codeRows.length) {
        await conn.rollback();
        return { ok: false, error: "Mã xác thực trung tâm không hợp lệ, đã hết hạn hoặc đã hết lượt sử dụng." };
      }
      const c = codeRows[0];
      const expired = Boolean(c.expires_at && new Date(c.expires_at).getTime() <= Date.now());
      if (!c.is_active || expired || Number(c.used_count) >= Number(c.max_uses)) {
        await conn.rollback();
        return { ok: false, error: "Mã xác thực trung tâm không hợp lệ, đã hết hạn hoặc đã hết lượt sử dụng." };
      }
      const [existing] = await conn.query("SELECT id FROM teachers WHERE username = ?", [uname]);
      if (existing.length > 0) {
        await conn.rollback();
        return { ok: false, error: `Tài khoản giảng viên '${uname}' đã tồn tại.` };
      }
      const [res] = await conn.query(
        "INSERT INTO teachers (username, display_name, password_salt, password_hash, role) VALUES (?, ?, ?, ?, 'teacher')",
        [uname, cleanName, salt, hash]
      );
      await conn.query("UPDATE center_invite_codes SET used_count = used_count + 1 WHERE code = ?", [cleanCode]);
      const token = crypto.randomBytes(24).toString("hex");
      await conn.query(
        "INSERT INTO sessions (token, role, user_id, username, expires_at) VALUES (?, 'teacher', ?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))",
        [token, res.insertId, uname]
      );
      await conn.commit();
      return {
        ok: true,
        token,
        teacher: toTeacherPublic({ id: res.insertId, username: uname, display_name: cleanName, role: "teacher" }),
      };
    } catch (err) {
      await conn.rollback();
      return { ok: false, error: err.message || "Lỗi đăng ký Giảng viên." };
    } finally {
      conn.release();
    }
  }

  const store = loadFallbackTeachers();
  const inv = store.inviteCodes.find((c) => c.code === cleanCode);
  const expired = Boolean(inv && inv.expiresAt && new Date(inv.expiresAt).getTime() <= Date.now());
  if (!inv || !inv.isActive || expired || Number(inv.usedCount) >= Number(inv.maxUses)) {
    return { ok: false, error: "Mã xác thực trung tâm không hợp lệ, đã hết hạn hoặc đã hết lượt sử dụng." };
  }
  if (store.teachers[uname]) {
    return { ok: false, error: `Tài khoản giảng viên '${uname}' đã tồn tại.` };
  }
  const maxId = Object.values(store.teachers).reduce((m, t) => Math.max(m, Number(t?.id) || 0), 0);
  const id = maxId + 1;
  store.teachers[uname] = { id, username: uname, displayName: cleanName, salt, hash, role: "teacher" };
  inv.usedCount = (Number(inv.usedCount) || 0) + 1;
  saveFallbackTeachers(store);
  const token = crypto.randomBytes(24).toString("hex");
  const teacher = toTeacherPublic({ id, username: uname, displayName: cleanName, role: "teacher" });
  fallbackTeacherSessions.set(token, teacher);
  return { ok: true, token, teacher };
}

async function loginTeacher({ username, password, pin }) {
  const uname = normalizeUsername(username);
  const secret = String(password !== undefined ? password : pin || "").trim();
  if (!uname || !secret) {
    return { ok: false, error: "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu Giảng viên." };
  }

  if (storageMode === "mysql") {
    const pool = mysqlDb.getPool();
    const [rows] = await pool.query("SELECT id, username, display_name, password_salt, password_hash, role FROM teachers WHERE username = ?", [uname]);
    if (rows.length === 0) {
      return { ok: false, error: "Tên đăng nhập hoặc mật khẩu Giảng viên không chính xác." };
    }
    const row = rows[0];
    const valid = verifySecret(secret, row.password_salt, row.password_hash);
    if (!valid) {
      return { ok: false, error: "Tên đăng nhập hoặc mật khẩu Giảng viên không chính xác." };
    }
    const token = crypto.randomBytes(24).toString("hex");
    await pool.query(
      "INSERT INTO sessions (token, role, user_id, username, expires_at) VALUES (?, 'teacher', ?, ?, DATE_ADD(NOW(), INTERVAL 30 DAY))",
      [token, row.id, row.username]
    );
    return { ok: true, token, teacher: toTeacherPublic(row) };
  }

  const store = loadFallbackTeachers();
  const row = store.teachers[uname];
  if (!row) {
    return { ok: false, error: "Tên đăng nhập hoặc mật khẩu Giảng viên không chính xác." };
  }
  const valid = verifySecret(secret, row.salt, row.hash);
  if (!valid) {
    return { ok: false, error: "Tên đăng nhập hoặc mật khẩu Giảng viên không chính xác." };
  }
  const token = crypto.randomBytes(24).toString("hex");
  const teacher = toTeacherPublic(row);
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
    return toTeacherPublic(rows[0]);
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
  const pinCheck = validateStrongSecret(pin);
  if (!pinCheck.ok) {
    return { ok: false, error: pinCheck.error };
  }
  const cleanPin = pinCheck.value;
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

// ============================================================================
// MATH PROGRESS & ATTEMPTS (MySQL + Fallback JSON)
// ============================================================================
const MATH_FALLBACK_PATH = path.join(__dirname, "math-fallback.json");

function loadFallbackMath() {
  try {
    if (fs.existsSync(MATH_FALLBACK_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(MATH_FALLBACK_PATH, "utf8"));
      if (parsed && parsed.attemptsByUser) return parsed;
    }
  } catch {}
  return { attemptsByUser: {} };
}

function saveFallbackMath(obj) {
  try {
    fs.writeFileSync(MATH_FALLBACK_PATH, JSON.stringify(obj, null, 2), "utf8");
  } catch {}
}

function summarizeMathAttempts(attempts) {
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
    if (a.unitId && !a.unitId.startsWith("grade_") && !gradeStats[gKey].practicedUnits.includes(a.unitId)) {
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

async function getStudentMathProgress(studentObjOrRow) {
  if (!studentObjOrRow) return { ok: false, error: "Chưa đăng nhập" };
  if (storageMode !== "mysql") {
    const store = loadFallbackMath();
    const list = store.attemptsByUser[studentObjOrRow.username] || [];
    return { ok: true, ...summarizeMathAttempts(list) };
  }
  const pool = mysqlDb.getPool();
  const [rows] = await pool.query(
    "SELECT id, grade, unit_id, mode, score, correct_count, total_count, stars_earned, duration_sec, created_at FROM student_math_attempts WHERE student_id = ? ORDER BY created_at DESC LIMIT 200",
    [studentObjOrRow.id]
  );
  const attempts = rows.map((r) => ({
    id: r.id,
    grade: Number(r.grade),
    unitId: r.unit_id,
    mode: r.mode,
    score: Number(r.score),
    correctCount: Number(r.correct_count),
    totalCount: Number(r.total_count),
    starsEarned: Number(r.stars_earned),
    durationSec: Number(r.duration_sec),
    at: new Date(r.created_at).toISOString(),
  }));
  return { ok: true, ...summarizeMathAttempts(attempts) };
}

async function recordStudentMathAttempt(studentObjOrRow, payload) {
  if (!studentObjOrRow) return { ok: false, error: "Chưa đăng nhập" };
  const grade = Math.max(1, Math.min(5, Number(payload.grade) || 1));
  const unitId = String(payload.unitId || `grade_${grade}`).slice(0, 32);
  const mode = ["mcq", "formula", "unit_test", "grade_test"].includes(payload.mode) ? payload.mode : "mcq";
  const totalCount = Math.max(1, Number(payload.totalCount) || 1);
  const correctCount = Math.max(0, Math.min(totalCount, Number(payload.correctCount) || 0));
  const score = Math.round(((correctCount / totalCount) * 10) * 10) / 10;
  const durationSec = Math.max(0, Math.round(Number(payload.durationSec) || 0));
  const starsEarned = mode === "grade_test" ? Math.max(1, Math.round(correctCount * 1.0)) : Math.max(0, Math.round(correctCount * 0.5 + (score >= 8 ? 2 : 0)));
  const attemptId = `math_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  if (storageMode !== "mysql") {
    const store = loadFallbackMath();
    if (!store.attemptsByUser[studentObjOrRow.username]) store.attemptsByUser[studentObjOrRow.username] = [];
    store.attemptsByUser[studentObjOrRow.username].unshift({
      id: attemptId,
      grade,
      unitId,
      mode,
      score,
      correctCount,
      totalCount,
      starsEarned,
      durationSec,
      at: new Date().toISOString(),
    });
    if (store.attemptsByUser[studentObjOrRow.username].length > 200) {
      store.attemptsByUser[studentObjOrRow.username].length = 200;
    }
    saveFallbackMath(store);
    return {
      ok: true,
      attemptId,
      score,
      starsEarned,
      progress: summarizeMathAttempts(store.attemptsByUser[studentObjOrRow.username]),
    };
  }

  const pool = mysqlDb.getPool();
  const conn = await pool.getConnection();
  const today = toDateKey();
  try {
    await conn.beginTransaction();
    await conn.query(
      "INSERT INTO student_math_attempts (id, student_id, grade, unit_id, mode, score, correct_count, total_count, stars_earned, duration_sec) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [attemptId, studentObjOrRow.id, grade, unitId, mode, score, correctCount, totalCount, starsEarned, durationSec]
    );
    await conn.query(
      "UPDATE students SET total_stars = total_stars + ? WHERE id = ?",
      [starsEarned, studentObjOrRow.id]
    );
    await conn.query(
      `INSERT INTO student_daily_stats (student_id, stat_date, learned_count, reviewed_count, stars_earned, exercises_count, learned_ids_json, reviewed_ids_json)
       VALUES (?, ?, 0, 0, ?, ?, '[]', '[]')
       ON DUPLICATE KEY UPDATE
         stars_earned = stars_earned + VALUES(stars_earned),
         exercises_count = exercises_count + VALUES(exercises_count)`,
      [studentObjOrRow.id, today, starsEarned, totalCount]
    );
    await conn.commit();
  } catch (err) {
    await conn.rollback();
    return { ok: false, error: err.message || "Lỗi lưu điểm Toán" };
  } finally {
    conn.release();
  }

  const prog = await getStudentMathProgress(studentObjOrRow);
  return { ok: true, attemptId, score, starsEarned, progress: prog };
}

module.exports = {
  init,
  getHealth,
  getMode: () => storageMode,
  registerTeacher,
  loginTeacher,
  getTeacherSession,
  listCenterInviteCodes,
  createCenterInviteCode,
  revokeCenterInviteCode,
  logoutSession,
  registerStudent,
  loginStudent,
  getStudentSession,
  getStudentPublicState,
  listStudentProfiles,
  updateStudentProfile,
  recordStudentWordEvent,
  resetStudentProgress,
  getStudentMathProgress,
  recordStudentMathAttempt,
  loadClassroomState,
  saveClassroomState,
  validateStrongSecret,
};
