"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const os = require("os");

try {
  require("dotenv").config({ path: path.join(__dirname, ".env") });
} catch {}

const data = require("./data");
const practiceData = require("./public/js/practice-data");
const mathData = require("./public/js/math-data");
const dbStore = require("./data/db-store");
const { handleRoomsRequest } = require("./data/games-room-handler");

const PORT = Number(process.env.PORT || 3000);
const CENTER_ADMIN_USER = (process.env.CENTER_ADMIN_USER || "admin_gv").trim().toLowerCase();
const ROOM_CODE = process.env.ROOM_CODE || "ESMART-S1";
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

// Classroom room state
const roomState = {
  roomCode: ROOM_CODE,
  broadcastMode: "live", // 'live' | 'frozen' | 'paused'
  liveLessonId: 1,
  liveSlideIdx: 0,
  liveSlideState: {},
  timer: {
    durationSec: 60 * 60,
    remainingSec: 60 * 60,
    running: false,
    lastTickMs: null,
  },
  showTimerToStudents: true,
  stars: { tiger: 0, panda: 0 },
  showStarsToStudents: true,
};

// Connected students & SSE clients
const studentsMap = new Map(); // clientId -> { clientId, name, handRaised, joinedAt }
const studentSseClients = new Map(); // res -> { clientId }
const teacherSseClients = new Set();

function getEffectiveRemainingSec() {
  const t = roomState.timer;
  if (!t.running || !t.lastTickMs) return t.remainingSec;
  const elapsed = Math.floor((Date.now() - t.lastTickMs) / 1000);
  return Math.max(0, t.remainingSec - elapsed);
}

function getLanUrls() {
  const urls = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        urls.push(`http://${net.address}:${PORT}`);
      }
    }
  }
  return urls;
}

function parseCookies(req) {
  const raw = req.headers.cookie || "";
  const out = {};
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = decodeURIComponent(part.slice(idx + 1).trim());
      out[k] = v;
    }
  }
  return out;
}

async function getAuthedTeacher(req) {
  const cookies = parseCookies(req);
  const token = cookies.esmart_teacher_token;
  if (!token) return null;
  return dbStore.getTeacherSession(token);
}

async function getAuthedStudent(req) {
  const cookies = parseCookies(req);
  const token = cookies.esmart_student_token;
  if (!token) return null;
  return dbStore.getStudentSession(token);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, obj, extraHeaders = {}) {
  const payload = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(payload);
}

function getRosterArray() {
  return Array.from(studentsMap.values()).map((s) => ({
    clientId: s.clientId,
    name: s.name,
    handRaised: !!s.handRaised,
    joinedAt: s.joinedAt,
  }));
}

function buildStudentPayload(clientId = null) {
  const lesson = data.getLessonById(roomState.liveLessonId);
  const totalSlides = lesson.slides.length;
  const idx = Math.max(0, Math.min(roomState.liveSlideIdx, totalSlides - 1));
  const studentObj = clientId ? studentsMap.get(clientId) : null;

  return {
    roomCode: roomState.roomCode,
    broadcastMode: roomState.broadcastMode,
    lessonId: lesson.id,
    lessonCode: lesson.code,
    lessonUnit: lesson.unit,
    lessonTitle: lesson.title,
    slideIdx: idx,
    totalSlides,
    slide:
      roomState.broadcastMode === "paused"
        ? null
        : data.sanitizeSlideForStudent(lesson, idx, roomState.liveSlideState),
    slideState: roomState.liveSlideState,
    timer: roomState.showTimerToStudents
      ? {
          remainingSec: getEffectiveRemainingSec(),
          running: roomState.timer.running,
          syncedAt: Date.now(),
        }
      : null,
    stars: roomState.showStarsToStudents ? { ...roomState.stars } : null,
    handRaised: studentObj ? !!studentObj.handRaised : false,
  };
}

function buildTeacherSyncPayload() {
  return {
    roomCode: roomState.roomCode,
    broadcastMode: roomState.broadcastMode,
    liveLessonId: roomState.liveLessonId,
    liveSlideIdx: roomState.liveSlideIdx,
    liveSlideState: roomState.liveSlideState,
    timer: {
      durationSec: roomState.timer.durationSec,
      remainingSec: getEffectiveRemainingSec(),
      running: roomState.timer.running,
      syncedAt: Date.now(),
    },
    showTimerToStudents: roomState.showTimerToStudents,
    stars: { ...roomState.stars },
    showStarsToStudents: roomState.showStarsToStudents,
    students: getRosterArray(),
  };
}

function sseSend(res, eventName, payload) {
  try {
    res.write(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`);
  } catch {
    // Client closed
  }
}

function broadcastToStudents() {
  for (const [res, meta] of studentSseClients.entries()) {
    sseSend(res, "student_update", buildStudentPayload(meta.clientId));
  }
}

function broadcastToTeachers() {
  const payload = buildTeacherSyncPayload();
  for (const res of teacherSseClients) {
    sseSend(res, "teacher_update", payload);
  }
}

function serveStatic(res, relPath) {
  const safePath = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = path.join(PUBLIC_DIR, safePath);
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not Found");
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-store" : "public, max-age=3600",
    });
    res.end(content);
  });
}

function findZipPath() {
  const candidates = [
    path.join(__dirname, "esmart-learning-webapp.zip"),
    path.join(__dirname, "..", "esmart-learning-webapp.zip"),
  ];
  return candidates.find((p) => fs.existsSync(p));
}

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = parsed.pathname;

  // 1. Page routes (Landing page at /home; / redirects to /home, NOT /student-login.html)
  if (req.method === "GET" && pathname === "/") {
    const target = parsed.search ? `/home${parsed.search}` : "/home";
    res.writeHead(302, { Location: target, "Cache-Control": "no-store" });
    return res.end();
  }
  if (req.method === "GET" && (pathname === "/home" || pathname === "/index.html")) {
    return serveStatic(res, "index.html");
  }
  if (req.method === "GET" && pathname === "/home/student") {
    const target = parsed.search ? `/student-login.html${parsed.search}` : "/student-login.html";
    res.writeHead(302, { Location: target, "Cache-Control": "no-store" });
    return res.end();
  }
  if (req.method === "GET" && pathname === "/home/teacher") {
    const target = parsed.search ? `/teacher-login.html${parsed.search}` : "/teacher-login.html";
    res.writeHead(302, { Location: target, "Cache-Control": "no-store" });
    return res.end();
  }
  if (req.method === "GET" && pathname === "/teacher-login") {
    return serveStatic(res, "teacher-login.html");
  }
  if (req.method === "GET" && pathname === "/student-login") {
    return serveStatic(res, "student-login.html");
  }
  if (req.method === "GET" && pathname === "/teacher") {
    return serveStatic(res, "teacher.html");
  }
  if (req.method === "GET" && pathname === "/student") {
    return serveStatic(res, "student.html");
  }
  if (req.method === "GET" && pathname === "/practice") {
    return serveStatic(res, "practice.html");
  }
  if (req.method === "GET" && pathname === "/math") {
    return serveStatic(res, "math.html");
  }
  if (req.method === "GET" && (pathname === "/games" || pathname === "/games/")) {
    return serveStatic(res, "games/index.html");
  }

  // 2. Healthcheck (AWS EC2 / Docker / ALB)
  if (req.method === "GET" && pathname === "/health") {
    const db = dbStore.getHealth();
    const strict = String(process.env.STRICT_DB || "false").toLowerCase() === "true";
    const ok = !strict || db.connected;
    return sendJson(res, ok ? 200 : 503, {
      ok,
      app: "ESmart-Learning",
      roomCode: ROOM_CODE,
      uptimeSec: Math.round(process.uptime()),
      db,
    });
  }

  // 3. Public Exercises & Info APIs
  if (req.method === "GET" && pathname === "/api/exercises") {
    const topicFilter = (parsed.searchParams.get("topic") || "").trim().toLowerCase();
    const setFilter = parsed.searchParams.get("set");
    const items = practiceData.getItemsByTopic(topicFilter, setFilter);
    return sendJson(res, 200, {
      skills: practiceData.SKILL_MENU,
      topics: practiceData.TOPICS,
      totalWords: practiceData.VOCAB_ITEMS.length,
      items,
    });
  }

  // 3b. Elementary Math (Grades 1–5) APIs
  if (req.method === "GET" && pathname === "/api/math/curriculum") {
    const gradeParam = Number(parsed.searchParams.get("grade") || 0);
    const unitParam = (parsed.searchParams.get("unit") || "").trim();
    let units = mathData.UNITS;
    if (unitParam) {
      const u = mathData.getUnitById(unitParam);
      units = u ? [u] : [];
    } else if (gradeParam >= 1 && gradeParam <= 5) {
      units = mathData.getUnitsByGrade(gradeParam);
    }
    return sendJson(res, 200, {
      grades: mathData.GRADES,
      totalUnits: mathData.UNITS.length,
      totalQuestions: mathData.ALL_QUESTIONS.length,
      units,
    });
  }

  if (req.method === "GET" && pathname === "/api/math/progress") {
    const st = await getAuthedStudent(req);
    if (!st) return sendJson(res, 401, { ok: false, error: "Chưa đăng nhập học sinh" });
    const out = await dbStore.getStudentMathProgress(st);
    return sendJson(res, out.ok ? 200 : 400, out);
  }

  if (req.method === "POST" && pathname === "/api/math/record") {
    const st = await getAuthedStudent(req);
    if (!st) return sendJson(res, 401, { ok: false, error: "Chưa đăng nhập học sinh" });
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.recordStudentMathAttempt(st, body);
      return sendJson(res, out.ok ? 200 : 400, out);
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu bài Toán không hợp lệ" });
    }
  }

  if (req.method === "GET" && pathname === "/api/info") {
    return sendJson(res, 200, {
      appName: "ESmart-Learning",
      roomCode: ROOM_CODE,
      port: PORT,
      lanUrls: getLanUrls(),
      totalLessons: data.ALL_LESSONS.length,
      defaultLessonMinutes: 60,
      zipAvailable: Boolean(findZipPath()),
      db: dbStore.getHealth(),
    });
  }

  if (req.method === "GET" && pathname === "/api/download-zip") {
    const zipPath = findZipPath();
    if (!zipPath) {
      return sendJson(res, 404, { error: "Chưa tìm thấy gói tải về ESmart-Learning" });
    }
    const stat = fs.statSync(zipPath);
    res.writeHead(200, {
      "Content-Type": "application/zip",
      "Content-Length": stat.size,
      "Content-Disposition": 'attachment; filename="esmart-learning-webapp.zip"',
    });
    return fs.createReadStream(zipPath).pipe(res);
  }

  // 4. Student Authentication & Learning History APIs (MySQL + Fallback)
  if (req.method === "GET" && pathname === "/api/practice/auth/me") {
    const st = await getAuthedStudent(req);
    const user = st ? await dbStore.getStudentPublicState(st) : null;
    const accounts = await dbStore.listStudentProfiles();
    return sendJson(res, 200, {
      authenticated: Boolean(user),
      user,
      accounts,
      dbMode: dbStore.getMode(),
    });
  }

  if (req.method === "POST" && pathname === "/api/practice/auth/register") {
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.registerStudent(body);
      if (!out.ok) return sendJson(res, 400, out);
      return sendJson(
        res,
        200,
        { ok: true, user: out.user, dbMode: dbStore.getMode() },
        { "Set-Cookie": `esmart_student_token=${encodeURIComponent(out.token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000` }
      );
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu đăng ký không hợp lệ" });
    }
  }

  if (req.method === "POST" && pathname === "/api/practice/auth/login") {
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.loginStudent(body);
      if (!out.ok) return sendJson(res, 401, out);
      return sendJson(
        res,
        200,
        { ok: true, user: out.user, dbMode: dbStore.getMode() },
        { "Set-Cookie": `esmart_student_token=${encodeURIComponent(out.token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000` }
      );
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu đăng nhập không hợp lệ" });
    }
  }

  if (req.method === "POST" && pathname === "/api/practice/auth/logout") {
    const cookies = parseCookies(req);
    await dbStore.logoutSession(cookies.esmart_student_token);
    return sendJson(
      res,
      200,
      { ok: true },
      { "Set-Cookie": "esmart_student_token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0" }
    );
  }

  if (req.method === "POST" && pathname === "/api/practice/profile") {
    const st = await getAuthedStudent(req);
    if (!st) return sendJson(res, 401, { ok: false, error: "Chưa đăng nhập học sinh" });
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.updateStudentProfile(st, body);
      return sendJson(res, out.ok ? 200 : 400, out);
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu không hợp lệ" });
    }
  }

  if (req.method === "POST" && pathname === "/api/practice/history/record") {
    const st = await getAuthedStudent(req);
    if (!st) return sendJson(res, 401, { ok: false, error: "Chưa đăng nhập học sinh" });
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.recordStudentWordEvent(st, body);
      return sendJson(res, out.ok ? 200 : 400, out);
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu ghi nhận không hợp lệ" });
    }
  }

  if (req.method === "POST" && pathname === "/api/practice/history/reset") {
    const st = await getAuthedStudent(req);
    if (!st) return sendJson(res, 401, { ok: false, error: "Chưa đăng nhập học sinh" });
    const out = await dbStore.resetStudentProgress(st);
    return sendJson(res, out.ok ? 200 : 400, out);
  }

  // 5. Teacher Authentication & Protected APIs
  if (req.method === "POST" && pathname === "/api/teacher/login") {
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.loginTeacher(body);
      if (!out.ok) {
        return sendJson(res, 401, out);
      }
      return sendJson(
        res,
        200,
        { ok: true, roomCode: ROOM_CODE, teacher: out.teacher },
        { "Set-Cookie": `esmart_teacher_token=${encodeURIComponent(out.token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000` }
      );
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu đăng nhập không hợp lệ" });
    }
  }

  if (req.method === "POST" && pathname === "/api/teacher/register") {
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.registerTeacher(body);
      if (!out.ok) {
        return sendJson(res, 400, out);
      }
      return sendJson(
        res,
        200,
        { ok: true, roomCode: ROOM_CODE, teacher: out.teacher },
        { "Set-Cookie": `esmart_teacher_token=${encodeURIComponent(out.token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000` }
      );
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu đăng ký không hợp lệ" });
    }
  }

  if (req.method === "POST" && pathname === "/api/teacher/logout") {
    const cookies = parseCookies(req);
    await dbStore.logoutSession(cookies.esmart_teacher_token);
    return sendJson(
      res,
      200,
      { ok: true },
      { "Set-Cookie": "esmart_teacher_token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0" }
    );
  }

  if (req.method === "GET" && pathname === "/api/teacher/me") {
    const teacher = await getAuthedTeacher(req);
    return sendJson(res, 200, {
      authenticated: Boolean(teacher),
      teacher,
      roomCode: ROOM_CODE,
      state: teacher ? buildTeacherSyncPayload() : null,
    });
  }

  // Center Admin Invite Codes APIs (only role = center_admin)
  if (req.method === "GET" && pathname === "/api/teacher/invite-codes") {
    const teacher = await getAuthedTeacher(req);
    if (!teacher) {
      return sendJson(res, 401, { ok: false, error: "Unauthorized: Yêu cầu đăng nhập vai trò Giảng viên" });
    }
    const out = await dbStore.listCenterInviteCodes(teacher);
    return sendJson(res, out.ok ? 200 : out.status || 403, out);
  }

  if (req.method === "POST" && pathname === "/api/teacher/invite-codes") {
    const teacher = await getAuthedTeacher(req);
    if (!teacher) {
      return sendJson(res, 401, { ok: false, error: "Unauthorized: Yêu cầu đăng nhập vai trò Giảng viên" });
    }
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.createCenterInviteCode(teacher, body);
      return sendJson(res, out.ok ? 200 : out.status || 400, out);
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu tạo mã xác thực không hợp lệ" });
    }
  }

  if (req.method === "POST" && pathname === "/api/teacher/invite-codes/revoke") {
    const teacher = await getAuthedTeacher(req);
    if (!teacher) {
      return sendJson(res, 401, { ok: false, error: "Unauthorized: Yêu cầu đăng nhập vai trò Giảng viên" });
    }
    try {
      const body = await readJsonBody(req);
      const out = await dbStore.revokeCenterInviteCode(teacher, body.code);
      return sendJson(res, out.ok ? 200 : out.status || 400, out);
    } catch {
      return sendJson(res, 400, { ok: false, error: "Dữ liệu thu hồi mã xác thực không hợp lệ" });
    }
  }

  if (req.method === "GET" && pathname === "/api/teacher/curriculum") {
    const teacher = await getAuthedTeacher(req);
    if (!teacher) {
      return sendJson(res, 401, { error: "Unauthorized: Yêu cầu đăng nhập vai trò Giảng viên" });
    }
    return sendJson(res, 200, {
      courseMeta: data.COURSE_META,
      outcomes: data.TERM1_OUTCOMES,
      colFSteps: data.COL_F_FOUR_STEPS,
      commonEnglishMap: data.COMMON_ENGLISH_MAP,
      rubric: data.PRESENTATION_RUBRIC,
      syllabus: data.SYLLABUS_24,
      lessons: data.ALL_LESSONS,
      roomState: buildTeacherSyncPayload(),
      teacher,
    });
  }

  if (req.method === "POST" && pathname === "/api/teacher/broadcast") {
    const teacher = await getAuthedTeacher(req);
    if (!teacher) {
      return sendJson(res, 401, { error: "Unauthorized: Yêu cầu đăng nhập vai trò Giảng viên" });
    }
    try {
      const body = await readJsonBody(req);
      if (["live", "frozen", "paused"].includes(body.broadcastMode)) {
        roomState.broadcastMode = body.broadcastMode;
      }
      if (body.liveLessonId !== undefined) {
        const lesson = data.getLessonById(body.liveLessonId);
        roomState.liveLessonId = lesson.id;
        roomState.liveSlideIdx = Math.max(0, Math.min(Number(body.liveSlideIdx || 0), lesson.slides.length - 1));
        roomState.liveSlideState = body.liveSlideState && typeof body.liveSlideState === "object" ? body.liveSlideState : {};
      } else if (body.liveSlideIdx !== undefined) {
        const lesson = data.getLessonById(roomState.liveLessonId);
        roomState.liveSlideIdx = Math.max(0, Math.min(Number(body.liveSlideIdx), lesson.slides.length - 1));
        if (body.liveSlideState !== undefined) {
          roomState.liveSlideState = body.liveSlideState || {};
        }
      } else if (body.liveSlideState !== undefined) {
        roomState.liveSlideState = body.liveSlideState || {};
      }

      if (body.showTimerToStudents !== undefined) {
        roomState.showTimerToStudents = Boolean(body.showTimerToStudents);
      }
      if (body.showStarsToStudents !== undefined) {
        roomState.showStarsToStudents = Boolean(body.showStarsToStudents);
      }
      if (body.stars && typeof body.stars === "object") {
        if (body.stars.tiger !== undefined) roomState.stars.tiger = Math.max(0, Number(body.stars.tiger) || 0);
        if (body.stars.panda !== undefined) roomState.stars.panda = Math.max(0, Number(body.stars.panda) || 0);
      }

      if (body.timerAction === "start") {
        roomState.timer.remainingSec = getEffectiveRemainingSec();
        roomState.timer.running = true;
        roomState.timer.lastTickMs = Date.now();
      } else if (body.timerAction === "pause") {
        roomState.timer.remainingSec = getEffectiveRemainingSec();
        roomState.timer.running = false;
        roomState.timer.lastTickMs = null;
      } else if (body.timerAction === "reset") {
        const dur = Number(body.timerDurationSec || roomState.timer.durationSec || 3600);
        roomState.timer.durationSec = dur;
        roomState.timer.remainingSec = dur;
        roomState.timer.running = false;
        roomState.timer.lastTickMs = null;
      }

      dbStore.saveClassroomState(roomState).catch(() => {});
      broadcastToStudents();
      broadcastToTeachers();
      return sendJson(res, 200, { ok: true, state: buildTeacherSyncPayload() });
    } catch {
      return sendJson(res, 400, { error: "Invalid broadcast body" });
    }
  }

  if (req.method === "POST" && pathname === "/api/teacher/ack-hand") {
    const teacher = await getAuthedTeacher(req);
    if (!teacher) {
      return sendJson(res, 401, { error: "Unauthorized" });
    }
    try {
      const body = await readJsonBody(req);
      if (body.clientId === "all") {
        for (const st of studentsMap.values()) st.handRaised = false;
      } else if (studentsMap.has(body.clientId)) {
        studentsMap.get(body.clientId).handRaised = false;
      }
      broadcastToStudents();
      broadcastToTeachers();
      return sendJson(res, 200, { ok: true, students: getRosterArray() });
    } catch {
      return sendJson(res, 400, { error: "Invalid request" });
    }
  }

  // 6. Student Live Classroom APIs
  if (req.method === "POST" && pathname === "/api/student/join") {
    try {
      const body = await readJsonBody(req);
      const authedStudent = await getAuthedStudent(req);
      const name = String(body.name || authedStudent?.display_name || authedStudent?.displayName || "").trim().slice(0, 40);
      const room = String(body.roomCode || ROOM_CODE).trim().toUpperCase();
      if (!name) return sendJson(res, 400, { ok: false, error: "Vui lòng nhập tên của em." });
      if (room !== ROOM_CODE) {
        return sendJson(res, 404, { ok: false, error: `Không tìm thấy phòng học '${room}' (Mã đúng: ${ROOM_CODE}).` });
      }
      const clientId = body.clientId && studentsMap.has(body.clientId) ? body.clientId : crypto.randomBytes(10).toString("hex");
      studentsMap.set(clientId, {
        clientId,
        name,
        handRaised: false,
        joinedAt: Date.now(),
      });
      broadcastToTeachers();
      return sendJson(res, 200, { ok: true, clientId, name, roomCode: ROOM_CODE });
    } catch {
      return sendJson(res, 400, { ok: false, error: "Lỗi tham gia phòng học" });
    }
  }

  if (req.method === "GET" && pathname === "/api/student/state") {
    const clientId = parsed.searchParams.get("clientId");
    return sendJson(res, 200, buildStudentPayload(clientId));
  }

  if (req.method === "POST" && pathname === "/api/student/raise-hand") {
    try {
      const body = await readJsonBody(req);
      const clientId = String(body.clientId || "");
      if (!studentsMap.has(clientId)) {
        return sendJson(res, 404, { ok: false, error: "Phiên học sinh chưa đăng ký" });
      }
      const st = studentsMap.get(clientId);
      st.handRaised = body.raised !== undefined ? Boolean(body.raised) : !st.handRaised;
      broadcastToTeachers();
      return sendJson(res, 200, { ok: true, handRaised: st.handRaised });
    } catch {
      return sendJson(res, 400, { ok: false, error: "Invalid request" });
    }
  }

  // 7. Server-Sent Events (SSE) Real-Time Stream
  if (req.method === "GET" && pathname === "/api/events") {
    const role = parsed.searchParams.get("role") || "student";
    const clientId = parsed.searchParams.get("clientId") || "";
    const studentName = (parsed.searchParams.get("name") || "").trim();

    if (role === "teacher") {
      const teacher = await getAuthedTeacher(req);
      if (!teacher) {
        return sendJson(res, 401, { error: "Unauthorized SSE teacher stream" });
      }
      res.writeHead(200, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      });
      teacherSseClients.add(res);
      sseSend(res, "teacher_update", buildTeacherSyncPayload());

      const hb = setInterval(() => {
        try { res.write(": ping\n\n"); } catch {}
      }, 20000);
      req.on("close", () => {
        clearInterval(hb);
        teacherSseClients.delete(res);
      });
      return;
    }

    if (clientId && studentName && !studentsMap.has(clientId)) {
      studentsMap.set(clientId, { clientId, name: studentName, handRaised: false, joinedAt: Date.now() });
      broadcastToTeachers();
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    });
    studentSseClients.set(res, { clientId });
    sseSend(res, "student_update", buildStudentPayload(clientId));

    const hb = setInterval(() => {
      try { res.write(": ping\n\n"); } catch {}
    }, 20000);
    req.on("close", () => {
      clearInterval(hb);
      studentSseClients.delete(res);
      if (clientId && studentsMap.has(clientId)) {
        let stillActive = false;
        for (const m of studentSseClients.values()) {
          if (m.clientId === clientId) stillActive = true;
        }
        if (!stillActive) {
          studentsMap.delete(clientId);
          broadcastToTeachers();
        }
      }
    });
    return;
  }

  // 7b. Interactive Games (FlowerQuest / ChibiParty) Real-Time Room Sync APIs
  if (pathname === "/api/rooms" || pathname.startsWith("/api/rooms/")) {
    return handleRoomsRequest(req, res, pathname);
  }

  // 8. Static Assets in /public
  if (req.method === "GET") {
    return serveStatic(res, pathname.replace(/^\/+/, ""));
  }

  res.writeHead(404);
  res.end("Not Found");
});

async function startServer() {
  const dbInit = await dbStore.init();
  const savedRoom = await dbStore.loadClassroomState(ROOM_CODE);
  if (savedRoom) {
    roomState.liveLessonId = Number(savedRoom.live_lesson_id) || 1;
    roomState.liveSlideIdx = Number(savedRoom.live_slide_idx) || 0;
    roomState.broadcastMode = ["live", "frozen", "paused"].includes(savedRoom.broadcast_mode) ? savedRoom.broadcast_mode : "live";
    roomState.stars.tiger = Number(savedRoom.stars_tiger) || 0;
    roomState.stars.panda = Number(savedRoom.stars_panda) || 0;
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log("=================================================================");
    console.log("  ESmart-Learning · Starter 1 Classroom & Self-Practice Web App");
    console.log("=================================================================");
    console.log(`  Local URL   : http://localhost:${PORT}`);
    for (const url of getLanUrls()) {
      console.log(`  LAN URL     : ${url}`);
    }
    console.log(`  Room Code   : ${ROOM_CODE}`);
    console.log(`  Center Admin: ${CENTER_ADMIN_USER}`);
    console.log(`  Database    : ${dbInit.mode}${dbInit.connected ? " (MySQL Connected)" : " (Fallback JSON — cấu hình .env để nối MySQL)"}`);
    console.log("=================================================================");
  });
}

startServer().catch((err) => {
  console.error("[ESmart-Learning] Lỗi khởi động máy chủ:", err);
  process.exit(1);
});
