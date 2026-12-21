"use strict";

// Real-time Room & Slot Sync Engine (Zero external dependencies)
// Ported from FlowerQuest (ChibiParty!) roomServerPlugin.js

const rooms = new Map();

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function sanitizeRoom(room) {
  return {
    code: room.code,
    gameType: room.gameType, // 'kahoot' | 'blitz'
    maxSlots: room.maxSlots,
    hostId: room.hostId,
    phase: room.phase, // lobby | question | reveal | leaderboard | podium
    packId: room.packId,
    questions: room.questions,
    qIndex: room.qIndex,
    questionStartedAt: room.questionStartedAt,
    questionDuration: room.questionDuration,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      slot: p.slot,
      isBot: !!p.isBot,
      score: p.score,
      streak: p.streak,
      answered: p.answered,
      lastCorrect: p.lastCorrect,
      lastPoints: p.lastPoints,
      selectedOpt: p.selectedOpt,
      steps: p.steps || 0,
    })),
    serverNow: Date.now(),
  };
}

function broadcast(room) {
  const payload = `data: ${JSON.stringify(sanitizeRoom(room))}\n\n`;
  for (const res of room.clients) {
    try {
      res.write(payload);
    } catch {
      room.clients.delete(res);
    }
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 500_000) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
}

function cleanupOldRooms() {
  const now = Date.now();
  for (const [code, room] of rooms.entries()) {
    if (now - room.updatedAt > 1000 * 60 * 60 * 2 && room.clients.size === 0) {
      rooms.delete(code);
    }
  }
}

function resolveReveal(room) {
  const q = room.questions[room.qIndex];
  room.players.forEach((p) => {
    if (p.isBot && !p.answered) {
      const botCorrect = Math.random() < 0.68;
      p.answered = true;
      p.lastCorrect = botCorrect;
      if (botCorrect) {
        p.streak += 1;
        p.steps = (p.steps || 0) + 1;
        const pts =
          room.gameType === "blitz"
            ? Math.round(120 + Math.random() * 140)
            : Math.round(520 + Math.random() * 440);
        p.lastPoints = pts;
        p.score += pts;
        p.selectedOpt = q ? q.answer : 0;
      } else {
        p.streak = 0;
        p.lastPoints = 0;
        p.selectedOpt = null;
      }
    } else if (!p.answered) {
      p.streak = 0;
      p.lastCorrect = false;
      p.lastPoints = 0;
    }
  });
  room.phase = "reveal";
}

function advanceQuestion(room) {
  room.qIndex += 1;
  room.phase = "question";
  room.questionStartedAt = Date.now();
  const q = room.questions[room.qIndex];
  room.questionDuration = q?.time || (room.gameType === "blitz" ? 7 : 15);
  room.players.forEach((p) => {
    p.answered = false;
    p.lastCorrect = null;
    p.lastPoints = 0;
    p.selectedOpt = null;
  });
}

async function handleRoomsRequest(req, res, pathname) {
  cleanupOldRooms();
  const parts = pathname.replace(/^\/+|\/+$/g, "").split("/");
  // parts: ['api', 'rooms', code?, action?]

  try {
    // POST /api/rooms -> Create room
    if (req.method === "POST" && parts.length === 2) {
      const body = await readJson(req);
      let code = makeCode();
      while (rooms.has(code)) code = makeCode();

      const hostId = body.playerId || `p_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const maxSlots = Math.min(10, Math.max(2, Number(body.maxSlots) || 6));

      const room = {
        code,
        gameType: body.gameType === "blitz" ? "blitz" : "kahoot",
        maxSlots,
        hostId,
        phase: "lobby",
        packId: body.packId || "general",
        questions: Array.isArray(body.questions) ? body.questions : [],
        qIndex: 0,
        questionStartedAt: 0,
        questionDuration: 15,
        players: [
          {
            id: hostId,
            name: String(body.playerName || "Chủ Phòng").trim().slice(0, 18),
            slot: 0,
            isBot: false,
            score: 0,
            streak: 0,
            answered: false,
            lastCorrect: null,
            lastPoints: 0,
            selectedOpt: null,
            steps: 0,
          },
        ],
        clients: new Set(),
        updatedAt: Date.now(),
      };

      rooms.set(code, room);
      return sendJson(res, 200, { playerId: hostId, room: sanitizeRoom(room) });
    }

    const code = (parts[2] || "").toUpperCase();
    const room = rooms.get(code);
    if (!room) {
      return sendJson(res, 404, { error: "Không tìm thấy phòng với mã này!" });
    }
    room.updatedAt = Date.now();

    // GET /api/rooms/:code/events -> SSE stream
    if (req.method === "GET" && parts[3] === "events") {
      res.writeHead(200, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      });
      room.clients.add(res);
      res.write(`data: ${JSON.stringify(sanitizeRoom(room))}\n\n`);

      const keepAlive = setInterval(() => {
        try {
          res.write(": ping\n\n");
        } catch {
          clearInterval(keepAlive);
        }
      }, 20000);

      req.on("close", () => {
        clearInterval(keepAlive);
        room.clients.delete(res);
      });
      return;
    }

    // GET /api/rooms/:code -> Fetch room state
    if (req.method === "GET" && parts.length === 3) {
      return sendJson(res, 200, { room: sanitizeRoom(room) });
    }

    // POST /api/rooms/:code/join -> Join next open slot
    if (req.method === "POST" && parts[3] === "join") {
      const body = await readJson(req);
      if (body.gameType && room.gameType !== body.gameType) {
        return sendJson(res, 400, {
          error: `Mã phòng ${code} thuộc trò chơi khác (${room.gameType === "kahoot" ? "Đố Vui Tốc Độ" : "Nhanh Như Chớp"})!`,
        });
      }
      const existing = body.playerId
        ? room.players.find((p) => p.id === body.playerId)
        : null;
      if (existing) {
        return sendJson(res, 200, { playerId: existing.id, room: sanitizeRoom(room) });
      }

      const usedSlots = new Set(room.players.map((p) => p.slot));
      let freeSlot = -1;
      for (let s = 0; s < room.maxSlots; s++) {
        if (!usedSlots.has(s)) {
          freeSlot = s;
          break;
        }
      }
      if (freeSlot === -1) {
        return sendJson(res, 400, { error: "Phòng đã đầy tất cả slot!" });
      }

      const playerId = body.playerId || `p_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      room.players.push({
        id: playerId,
        name: String(body.playerName || `Người chơi ${freeSlot + 1}`).trim().slice(0, 18),
        slot: freeSlot,
        isBot: !!body.isBot,
        score: 0,
        streak: 0,
        answered: false,
        lastCorrect: null,
        lastPoints: 0,
        selectedOpt: null,
        steps: 0,
      });
      broadcast(room);
      return sendJson(res, 200, { playerId, room: sanitizeRoom(room) });
    }

    // POST /api/rooms/:code/leave -> Leave or kick slot
    if (req.method === "POST" && parts[3] === "leave") {
      const body = await readJson(req);
      room.players = room.players.filter((p) => p.id !== body.playerId);
      if (room.players.length === 0) {
        rooms.delete(code);
        return sendJson(res, 200, { ok: true });
      }
      if (room.hostId === body.playerId) {
        const nextHuman = room.players.find((p) => !p.isBot) || room.players[0];
        room.hostId = nextHuman.id;
      }
      broadcast(room);
      return sendJson(res, 200, { room: sanitizeRoom(room) });
    }

    // POST /api/rooms/:code/config -> Host updates pack / questions / maxSlots
    if (req.method === "POST" && parts[3] === "config") {
      const body = await readJson(req);
      if (body.packId) room.packId = body.packId;
      if (Array.isArray(body.questions)) room.questions = body.questions;
      if (body.maxSlots) {
        room.maxSlots = Math.min(10, Math.max(room.players.length, Number(body.maxSlots)));
      }
      broadcast(room);
      return sendJson(res, 200, { room: sanitizeRoom(room) });
    }

    // POST /api/rooms/:code/start -> Host starts match
    if (req.method === "POST" && parts[3] === "start") {
      const body = await readJson(req);
      if (Array.isArray(body.questions) && body.questions.length > 0) {
        room.questions = body.questions;
      }
      if (!room.questions.length) {
        return sendJson(res, 400, { error: "Chưa có câu hỏi trong phòng!" });
      }
      room.qIndex = 0;
      room.phase = "question";
      room.questionStartedAt = Date.now();
      room.questionDuration = room.questions[0].time || (room.gameType === "blitz" ? 7 : 15);
      room.players.forEach((p) => {
        p.score = 0;
        p.streak = 0;
        p.steps = 0;
        p.answered = false;
        p.lastCorrect = null;
        p.lastPoints = 0;
        p.selectedOpt = null;
      });
      broadcast(room);
      return sendJson(res, 200, { room: sanitizeRoom(room) });
    }

    // POST /api/rooms/:code/answer -> Player submits answer for current question
    if (req.method === "POST" && parts[3] === "answer") {
      const body = await readJson(req);
      if (room.phase !== "question") {
        return sendJson(res, 200, { room: sanitizeRoom(room) });
      }
      const player = room.players.find((p) => p.id === body.playerId);
      const q = room.questions[room.qIndex];
      if (!player || !q || player.answered) {
        return sendJson(res, 200, { room: sanitizeRoom(room) });
      }

      const elapsedSec = (Date.now() - room.questionStartedAt) / 1000;
      const remaining = Math.max(0, room.questionDuration - elapsedSec);
      const isCorrect = body.answer === q.answer;

      player.answered = true;
      player.selectedOpt = body.answer;
      player.lastCorrect = isCorrect;

      if (isCorrect) {
        player.streak += 1;
        player.steps = (player.steps || 0) + 1;
        const speedRatio = Math.max(0, remaining / room.questionDuration);
        const pts =
          room.gameType === "blitz"
            ? Math.round(100 * Math.min(5, 1 + Math.floor(player.streak / 2)) + speedRatio * 100)
            : Math.round(500 + speedRatio * 500 + (player.streak > 1 ? (player.streak - 1) * 120 : 0));
        player.lastPoints = pts;
        player.score += pts;
      } else {
        player.streak = 0;
        player.lastPoints = 0;
      }

      // Check if all human players have answered -> auto-resolve bots & reveal!
      const allHumansAnswered = room.players
        .filter((p) => !p.isBot)
        .every((p) => p.answered);

      if (allHumansAnswered) {
        resolveReveal(room);
      }

      broadcast(room);
      return sendJson(res, 200, { room: sanitizeRoom(room) });
    }

    // POST /api/rooms/:code/reveal -> Force reveal when timer expires
    if (req.method === "POST" && parts[3] === "reveal") {
      if (room.phase === "question") {
        resolveReveal(room);
        broadcast(room);
      }
      return sendJson(res, 200, { room: sanitizeRoom(room) });
    }

    // POST /api/rooms/:code/next -> Advance reveal -> leaderboard -> next question / podium
    if (req.method === "POST" && parts[3] === "next") {
      const body = await readJson(req);
      if (body.targetPhase === "lobby") {
        room.phase = "lobby";
        broadcast(room);
        return sendJson(res, 200, { room: sanitizeRoom(room) });
      }

      if (room.phase === "reveal") {
        if (room.qIndex + 1 >= room.questions.length) {
          room.phase = "podium";
        } else if (room.gameType === "blitz") {
          advanceQuestion(room);
        } else {
          room.phase = "leaderboard";
        }
      } else if (room.phase === "leaderboard") {
        advanceQuestion(room);
      }
      broadcast(room);
      return sendJson(res, 200, { room: sanitizeRoom(room) });
    }

    return sendJson(res, 404, { error: "Unknown room endpoint" });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || "Server error" });
  }
}

module.exports = { handleRoomsRequest };
