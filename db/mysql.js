"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

try {
  require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
} catch {}

let mysql = null;
try {
  mysql = require("mysql2/promise");
} catch {}

let pool = null;
let dbConnected = false;
let lastError = null;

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

function hashSecret(secret, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(String(secret), salt, 32).toString("hex");
  return { salt, hash };
}

function getConfig() {
  const useSsl = String(process.env.DB_SSL || "false").toLowerCase() === "true";
  const caPath = process.env.DB_SSL_CA ? path.resolve(process.env.DB_SSL_CA) : "";
  let sslOption = undefined;

  if (useSsl) {
    sslOption = {
      rejectUnauthorized: String(process.env.DB_SSL_REJECT_UNAUTHORIZED || "true").toLowerCase() !== "false",
    };
    if (caPath && fs.existsSync(caPath)) {
      sslOption.ca = fs.readFileSync(caPath, "utf8");
    }
  }

  return {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "esmart_learning",
    connectionLimit: Number(process.env.DB_POOL_SIZE || 10),
    waitForConnections: true,
    enableKeepAlive: true,
    charset: "utf8mb4",
    dateStrings: true,
    multipleStatements: false,
    ...(sslOption ? { ssl: sslOption } : {}),
  };
}

function getPool() {
  if (!mysql) {
    throw new Error("Package mysql2 chưa được cài đặt. Chạy: npm install");
  }
  if (!pool) {
    pool = mysql.createPool(getConfig());
  }
  return pool;
}

async function ensureDatabaseExists() {
  if (!mysql) return;
  const cfg = getConfig();
  const dbName = cfg.database;
  const adminCfg = { ...cfg };
  delete adminCfg.database;
  delete adminCfg.connectionLimit;
  delete adminCfg.waitForConnections;
  delete adminCfg.enableKeepAlive;

  const conn = await mysql.createConnection(adminCfg);
  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName.replace(/`/g, "")}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await conn.end();
  }
}

async function initSchema(activePool = getPool()) {
  const schemaPath = path.join(__dirname, "schema.sql");
  const sqlText = fs.readFileSync(schemaPath, "utf8");
  const statements = sqlText
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.replace(/^\s*--.*$/gm, "").trim())
    .filter(Boolean);

  for (const stmt of statements) {
    await activePool.query(stmt);
  }

  // Seed sample Center Admin teacher (can create/manage center verification codes) if missing
  const adminUser = (process.env.CENTER_ADMIN_USER || "admin_gv").trim().toLowerCase();
  const adminPass = (process.env.CENTER_ADMIN_PASSWORD || "ZenEdu@2026!").trim();
  const [tRows] = await activePool.query("SELECT id FROM teachers WHERE username = ?", [adminUser]);
  if (tRows.length === 0) {
    const { salt, hash } = hashSecret(adminPass);
    await activePool.query(
      "INSERT INTO teachers (username, display_name, email, password_salt, password_hash, role) VALUES (?, ?, ?, ?, ?, 'center_admin')",
      [adminUser, "Quản trị Giảng viên (Trung tâm)", "admin@zenedu.pro.vn", salt, hash]
    );
  }

  // Seed default demo student if missing
  const [sRows] = await activePool.query("SELECT id FROM students WHERE username = 'demo'");
  if (sRows.length === 0) {
    const { salt, hash } = hashSecret("1234");
    const [res] = await activePool.query(
      "INSERT INTO students (username, display_name, avatar, pin_salt, pin_hash, daily_goal, total_stars, current_streak, best_streak) VALUES (?, ?, ?, ?, ?, 15, 74, 6, 12)",
      ["demo", "Bé Minh (Demo)", "🐯", salt, hash]
    );
    const studentId = res.insertId;
    await seedDemoStudentData(activePool, studentId);
  }

  // Seed default classroom state
  const roomCode = process.env.ROOM_CODE || "ESMART-S1";
  await activePool.query(
    "INSERT IGNORE INTO classroom_state (room_code, live_lesson_id, live_slide_idx, broadcast_mode, stars_tiger, stars_panda) VALUES (?, 1, 0, 'live', 0, 0)",
    [roomCode]
  );
}

async function seedDemoStudentData(activePool, studentId) {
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

  const wordsMap = {};
  for (const alloc of dayAllocations) {
    const dk = offsetDateKey(alloc.daysAgo);
    const learnedIds = [];
    const reviewedIds = [];
    let dayStars = 0;
    let exercises = 0;

    for (let i = alloc.learnSlice[0]; i < alloc.learnSlice[1]; i++) {
      const w = sampleWords[i];
      if (!w) continue;
      wordsMap[w.id] = {
        wordId: w.id,
        word: w.word,
        topic: w.topic,
        firstLearnedDate: dk,
        lastReviewedDate: dk,
        reviewCount: 0,
      };
      learnedIds.push(w.id);
      dayStars += 2;
      exercises += 1;
      await activePool.query(
        "INSERT IGNORE INTO student_learning_history (id, student_id, word_id, word, topic, mode, event_type, is_correct, stars_earned, stat_date) VALUES (?, ?, ?, ?, ?, ?, 'learn', 1, 2, ?)",
        [`seed_l_${dk}_${i}`, studentId, w.id, w.word, w.topic, w.mode, dk]
      );
    }

    for (let i = alloc.reviewSlice[0]; i < alloc.reviewSlice[1]; i++) {
      const w = sampleWords[i];
      if (!w || !wordsMap[w.id]) continue;
      wordsMap[w.id].reviewCount += 1;
      wordsMap[w.id].lastReviewedDate = dk;
      reviewedIds.push(w.id);
      dayStars += 1;
      exercises += 1;
      await activePool.query(
        "INSERT IGNORE INTO student_learning_history (id, student_id, word_id, word, topic, mode, event_type, is_correct, stars_earned, stat_date) VALUES (?, ?, ?, ?, ?, ?, 'review', 1, 1, ?)",
        [`seed_r_${dk}_${i}`, studentId, w.id, w.word, w.topic, w.mode, dk]
      );
    }

    await activePool.query(
      "INSERT IGNORE INTO student_daily_stats (student_id, stat_date, learned_count, reviewed_count, stars_earned, exercises_count, learned_ids_json, reviewed_ids_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [studentId, dk, learnedIds.length, reviewedIds.length, dayStars, exercises, JSON.stringify(learnedIds), JSON.stringify(reviewedIds)]
    );
  }

  for (const w of Object.values(wordsMap)) {
    await activePool.query(
      "INSERT IGNORE INTO student_word_progress (student_id, word_id, word, topic, status, first_learned_date, last_reviewed_date, review_count) VALUES (?, ?, ?, ?, 'mastered', ?, ?, ?)",
      [studentId, w.wordId, w.word, w.topic, w.firstLearnedDate, w.lastReviewedDate, w.reviewCount]
    );
  }
}

async function testConnection() {
  try {
    await ensureDatabaseExists().catch(() => {});
    const p = getPool();
    await p.query("SELECT 1 AS ok");
    await initSchema(p);
    dbConnected = true;
    lastError = null;
    return { connected: true, error: null };
  } catch (err) {
    dbConnected = false;
    lastError = err.message || String(err);
    return { connected: false, error: lastError };
  }
}

function getDbStatus() {
  const cfg = getConfig();
  return {
    connected: dbConnected,
    host: cfg.host,
    port: cfg.port,
    database: cfg.database,
    ssl: Boolean(cfg.ssl),
    lastError,
  };
}

async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
    dbConnected = false;
  }
}

module.exports = {
  getPool,
  testConnection,
  initSchema,
  getDbStatus,
  closePool,
  getConfig,
};
