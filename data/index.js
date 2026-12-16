"use strict";

const meta = require("./curriculum-meta");
const part1 = require("./lessons-part1");
const part2 = require("./lessons-part2");
const part3 = require("./lessons-part3");
const part4 = require("./lessons-part4");

const ALL_LESSONS = [...part1, ...part2, ...part3, ...part4];

function getLessonById(id) {
  return ALL_LESSONS.find((l) => l.id === Number(id)) || ALL_LESSONS[0];
}

/**
 * Strictly sanitize a slide before sending to Student clients.
 * Strips ALL teacher notes, lesson plans, other slides, and unrevealed answers/scripts.
 */
function sanitizeSlideForStudent(lesson, slideIdx, liveSlideState) {
  const idx = Math.max(0, Math.min(Number(slideIdx) || 0, lesson.slides.length - 1));
  const raw = lesson.slides[idx];
  const st = liveSlideState || {};

  // Whitelist strictly student-safe metadata
  const safe = {
    num: raw.num,
    tag: raw.tag,
    title: raw.title,
    sub: raw.sub,
    type: raw.type,
    heroImg: raw.heroImg || null,
    bullets: raw.bullets ? [...raw.bullets] : undefined,
    songBox: raw.songBox || undefined,
    rules: raw.rules ? raw.rules.map((r) => ({ ...r })) : undefined,
    prompt: raw.prompt || undefined,
    svgKey: raw.svgKey || undefined,
    leftTitle: raw.leftTitle || undefined,
    leftBody: raw.leftBody || undefined,
    leftNote: raw.leftNote || undefined,
    rightTitle: raw.rightTitle || undefined,
    rightBody: raw.rightBody || undefined,
    rightNote: raw.rightNote || undefined,
    trapTitle: raw.trapTitle || undefined,
    traps: raw.traps ? raw.traps.map((t) => ({ ...t })) : undefined,
    patterns: raw.patterns ? raw.patterns.map((p) => ({ ...p })) : undefined,
    tip: raw.tip || undefined,
    steps: raw.steps ? [...raw.steps] : undefined,
    dialogue: raw.dialogue ? [...raw.dialogue] : undefined,
    q1: raw.q1 || undefined,
    a1: raw.a1 || undefined,
    q2: raw.q2 || undefined,
    a2: raw.a2 || undefined,
    combined: raw.combined || undefined,
    ruleHint: raw.ruleHint || undefined,
    banner: raw.banner || undefined,
    cards: raw.cards ? raw.cards.map((c) => ({ ...c })) : undefined,
    bankTitle: raw.bankTitle || undefined,
    bank: raw.bank ? [...raw.bank] : undefined,
    sceneKey: raw.sceneKey || undefined,
    questions: raw.questions ? raw.questions.map((q) => ({ ...q })) : undefined,
    roleA: raw.roleA ? [...raw.roleA] : undefined,
    roleB: raw.roleB ? [...raw.roleB] : undefined,
    levels: raw.levels ? raw.levels.map((l) => ({ ...l })) : undefined,
    frame: raw.frame ? raw.frame.map((f) => ({ ...f })) : undefined,
    defaultVars: raw.defaultVars ? { ...raw.defaultVars } : undefined,
    label: raw.label || undefined,
    lines: raw.lines ? [...raw.lines] : undefined,
    stageBanner: raw.stageBanner || undefined,
    leftItems: raw.leftItems ? [...raw.leftItems] : undefined,
    rightItems: raw.rightItems ? [...raw.rightItems] : undefined,
    rubric: raw.rubric ? raw.rubric.map((r) => ({ ...r })) : undefined,
    titleBadge: raw.titleBadge || undefined,
    sections: raw.sections ? raw.sections.map((s) => ({ ...s })) : undefined,
    takeaways: raw.takeaways ? [...raw.takeaways] : undefined,
    hw: raw.hw || undefined,
    nextTitle: raw.nextTitle || undefined,
    nextPreview: raw.nextPreview || undefined,
  };

  // Strip unrevealed answers/scripts based on slide type and liveSlideState
  if (raw.type === "flashcards" && Array.isArray(raw.items)) {
    const flipped = st.flipped || {};
    safe.items = raw.items.map((it) => ({
      word: it.word,
      svgKey: it.svgKey,
      ipa: flipped[it.word] ? it.ipa : undefined,
      vi: flipped[it.word] ? it.vi : undefined,
      pattern: flipped[it.word] ? it.pattern : undefined,
      fact: flipped[it.word] ? it.fact : undefined,
    }));
  } else if (raw.type === "interactive_quiz" && Array.isArray(raw.items)) {
    safe.mode = raw.mode;
    safe.options = raw.options ? [...raw.options] : undefined;
    const picks = st.quizPicks || {};
    const revealedAll = !!st.quizRevealedAll;
    safe.items = raw.items.map((it, i) => {
      const picked = picks[i];
      const show = revealedAll || picked !== undefined;
      return {
        prompt: it.prompt,
        svgKey: it.svgKey,
        full: show ? it.full : undefined,
        reason: show ? it.reason : undefined,
        isCorrect: picked !== undefined && it.answer !== undefined ? picked === it.answer : undefined,
      };
    });
  } else if (raw.type === "error_doctor" && Array.isArray(raw.items)) {
    const fixed = st.doctorFixed || {};
    safe.items = raw.items.map((it, i) => ({
      wrong: it.wrong,
      right: fixed[i] ? it.right : undefined,
      explain: fixed[i] ? it.explain : undefined,
    }));
  } else if (raw.type === "riddles" && Array.isArray(raw.items)) {
    const rev = !!st.riddlesRevealed;
    safe.items = raw.items.map((it) => ({
      title: it.title,
      clue: it.clue,
      bg: it.bg,
      svgKey: rev ? it.svgKey : undefined,
      answer: rev ? it.answer : undefined,
    }));
  } else if (raw.type === "scene_listening" && Array.isArray(raw.items)) {
    const rev = !!st.listenRevealed;
    safe.items = raw.items.map((it) => ({
      id: it.id,
      target: it.target,
      answer: rev ? it.answer : undefined,
      // Never leak verbatim audio script to student screen during listening!
    }));
  } else if (raw.type === "scene_yesno" && Array.isArray(raw.items)) {
    const yn = st.yesNoPicks || {};
    safe.items = raw.items.map((it, i) => {
      const picked = yn[i];
      return {
        id: it.id,
        stmt: it.stmt,
        isCorrect: picked !== undefined ? picked === it.answer : undefined,
        correction: picked !== undefined ? it.correction : undefined,
      };
    });
  } else if (raw.type === "writing_tasks") {
    const revU = !!st.unscrambleRevealed;
    const revC = !!st.countRevealed;
    safe.unscramble = (raw.unscramble || []).map((u) => ({
      scrambled: u.scrambled,
      svgKey: u.svgKey,
      answer: revU ? u.answer : undefined,
    }));
    safe.countOrWrite = (raw.countOrWrite || []).map((c) => ({
      prompt: c.prompt,
      answer: revC ? c.answer : undefined,
    }));
  }

  return safe;
}

module.exports = {
  ...meta,
  ALL_LESSONS,
  getLessonById,
  sanitizeSlideForStudent,
};
