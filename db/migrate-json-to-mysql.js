"use strict";

const fs = require("fs");
const path = require("path");
const mysqlDb = require("./mysql");

const DATA_DIR = path.join(__dirname, "..", "data");
const TEACHERS_JSON_PATH = path.join(DATA_DIR, "teachers-fallback.json");
const PRACTICE_JSON_PATH = path.join(DATA_DIR, "practice-store.json");

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

function normalizeDateStr(value) {
  if (!value) return null;
  const s = String(value).trim().slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
}

function normalizeEventType(value) {
  return ["learn", "review", "practice"].includes(value) ? value : "practice";
}

function normalizeWordStatus(value) {
  return value === "review" ? "review" : "mastered";
}

function parseJsonPayload() {
  const teachersData = readJsonIfExists(TEACHERS_JSON_PATH);
  const practiceData = readJsonIfExists(PRACTICE_JSON_PATH);

  const teachers = teachersData && teachersData.teachers && typeof teachersData.teachers === "object"
    ? Object.values(teachersData.teachers)
    : [];

  const students = practiceData && practiceData.users && typeof practiceData.users === "object"
    ? Object.values(practiceData.users)
    : [];

  let wordProgressCount = 0;
  let dailyStatsCount = 0;
  let historyCount = 0;

  for (const st of students) {
    if (st.words && typeof st.words === "object") {
      wordProgressCount += Object.keys(st.words).length;
    }
    if (st.daily && typeof st.daily === "object") {
      dailyStatsCount += Object.keys(st.daily).length;
    }
    if (Array.isArray(st.history)) {
      historyCount += st.history.length;
    }
  }

  return {
    teachersFileFound: teachersData !== null,
    practiceFileFound: practiceData !== null,
    teachers,
    students,
    counts: {
      teachers: teachers.length,
      students: students.length,
      wordProgress: wordProgressCount,
      dailyStats: dailyStatsCount,
      history: historyCount,
    },
  };
}

async function run() {
  const isDryRun = process.argv.includes("--dry-run");
  const payload = parseJsonPayload();

  console.log("[ESmart-Learning] JSON-to-MySQL Migration");
  console.log(`  teachers-fallback.json : ${payload.teachersFileFound ? "Found" : "Not found (skip)"}`);
  console.log(`  practice-store.json    : ${payload.practiceFileFound ? "Found" : "Not found (skip)"}`);
  console.log("  Records detected:", payload.counts);

  if (isDryRun) {
    console.log("[DRY-RUN] Không thực hiện ghi vào MySQL.");
    return;
  }

  if (payload.counts.teachers === 0 && payload.counts.students === 0) {
    console.log("[ESmart-Learning] Không có dữ liệu JSON để migrate.");
    return;
  }

  const connTest = await mysqlDb.testConnection();
  if (!connTest.connected) {
    throw new Error(`Kết nối MySQL thất bại: ${connTest.error}`);
  }

  const pool = mysqlDb.getPool();
  const conn = await pool.getConnection();

  const migrated = {
    teachers: 0,
    students: 0,
    wordProgress: 0,
    dailyStats: 0,
    history: 0,
  };

  try {
    await conn.beginTransaction();

    for (const t of payload.teachers) {
      const username = String(t.username || "").trim().toLowerCase().slice(0, 50);
      if (!username || !t.salt || !t.hash) continue;

      await conn.query(
        `INSERT INTO teachers (username, display_name, email, password_salt, password_hash, role)
         VALUES (?, ?, NULL, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           display_name = VALUES(display_name)`,
        [
          username,
          String(t.displayName || username).slice(0, 100),
          String(t.salt).slice(0, 64),
          String(t.hash).slice(0, 128),
          String(t.role || "teacher").slice(0, 32),
        ]
      );
      migrated.teachers += 1;
    }

    for (const st of payload.students) {
      const username = String(st.username || "").trim().toLowerCase().slice(0, 50);
      if (!username || !st.pinSalt || !st.pinHash) continue;

      const stats = st.stats || {};
      await conn.query(
        `INSERT INTO students (username, display_name, avatar, pin_salt, pin_hash, daily_goal, total_stars, current_streak, best_streak)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           display_name = VALUES(display_name),
           avatar = VALUES(avatar),
           daily_goal = VALUES(daily_goal),
           total_stars = GREATEST(total_stars, VALUES(total_stars)),
           current_streak = VALUES(current_streak),
           best_streak = GREATEST(best_streak, VALUES(best_streak))`,
        [
          username,
          String(st.displayName || username).slice(0, 100),
          String(st.avatar || "🐯").slice(0, 16),
          String(st.pinSalt).slice(0, 64),
          String(st.pinHash).slice(0, 128),
          Number(st.dailyGoal) || 15,
          Number(stats.totalStars) || 0,
          Number(stats.currentStreak) || 0,
          Number(stats.bestStreak) || 0,
        ]
      );

      const [stRows] = await conn.query("SELECT id FROM students WHERE username = ?", [username]);
      if (!stRows.length) continue;
      const studentId = stRows[0].id;
      migrated.students += 1;

      if (st.words && typeof st.words === "object") {
        for (const w of Object.values(st.words)) {
          if (!w || !w.wordId || !w.word) continue;
          await conn.query(
            `INSERT INTO student_word_progress (student_id, word_id, word, topic, status, first_learned_date, last_reviewed_date, review_count)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               status = VALUES(status),
               first_learned_date = COALESCE(first_learned_date, VALUES(first_learned_date)),
               last_reviewed_date = GREATEST(COALESCE(last_reviewed_date, '1970-01-01'), COALESCE(VALUES(last_reviewed_date), '1970-01-01')),
               review_count = GREATEST(review_count, VALUES(review_count))`,
            [
              studentId,
              String(w.wordId).slice(0, 120),
              String(w.word).slice(0, 100),
              String(w.topic || "vocab").slice(0, 40),
              normalizeWordStatus(w.status),
              normalizeDateStr(w.firstLearnedDate),
              normalizeDateStr(w.lastReviewedDate),
              Number(w.reviewCount) || 0,
            ]
          );
          migrated.wordProgress += 1;
        }
      }

      if (st.daily && typeof st.daily === "object") {
        for (const [dateKey, d] of Object.entries(st.daily)) {
          const statDate = normalizeDateStr(dateKey);
          if (!statDate || !d) continue;
          const learnedIds = Array.isArray(d.learnedIds) ? d.learnedIds : [];
          const reviewedIds = Array.isArray(d.reviewedIds) ? d.reviewedIds : [];

          await conn.query(
            `INSERT INTO student_daily_stats (student_id, stat_date, learned_count, reviewed_count, stars_earned, exercises_count, learned_ids_json, reviewed_ids_json)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               learned_count = GREATEST(learned_count, VALUES(learned_count)),
               reviewed_count = GREATEST(reviewed_count, VALUES(reviewed_count)),
               stars_earned = GREATEST(stars_earned, VALUES(stars_earned)),
               exercises_count = GREATEST(exercises_count, VALUES(exercises_count)),
               learned_ids_json = VALUES(learned_ids_json),
               reviewed_ids_json = VALUES(reviewed_ids_json)`,
            [
              studentId,
              statDate,
              Number(d.learned) || learnedIds.length,
              Number(d.reviewed) || reviewedIds.length,
              Number(d.stars) || 0,
              Number(d.exercises) || 0,
              JSON.stringify(learnedIds),
              JSON.stringify(reviewedIds),
            ]
          );
          migrated.dailyStats += 1;
        }
      }

      if (Array.isArray(st.history)) {
        for (const h of st.history) {
          if (!h || !h.id || !h.wordId || !h.word) continue;
          const statDate = normalizeDateStr(h.date || h.at) || normalizeDateStr(new Date().toISOString());
          await conn.query(
            `INSERT IGNORE INTO student_learning_history (id, student_id, word_id, word, topic, mode, event_type, is_correct, stars_earned, stat_date)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              String(h.id).slice(0, 64),
              studentId,
              String(h.wordId).slice(0, 120),
              String(h.word).slice(0, 100),
              String(h.topic || "vocab").slice(0, 40),
              String(h.mode || "flashcard").slice(0, 32),
              normalizeEventType(h.eventType),
              h.correct === false ? 0 : 1,
              Number(h.stars) || 0,
              statDate,
            ]
          );
          migrated.history += 1;
        }
      }
    }

    await conn.commit();
    console.log("[ESmart-Learning] Migrate JSON -> MySQL hoàn tất:", migrated);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
    await mysqlDb.closePool();
  }
}

run().catch(async (err) => {
  console.error("[ESmart-Learning] Lỗi migrate JSON -> MySQL:", err.message || err);
  try {
    await mysqlDb.closePool();
  } catch {}
  process.exit(1);
});
