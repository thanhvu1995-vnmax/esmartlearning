(function (global) {
  "use strict";

  const GRADES = [
    { grade: 1, label: "Lớp 1", age: "6–7 tuổi", icon: "🐣", accent: "#0284C7", softBg: "#E0F2FE", desc: "Số 0–100, cộng trừ cơ bản, hình phẳng, cm & giờ đúng." },
    { grade: 2, label: "Lớp 2", age: "7–8 tuổi", icon: "🌱", accent: "#15803D", softBg: "#DCFCE7", desc: "Cộng trừ có nhớ đến 1.000, nhân chia 2 & 5, m/dm/kg/l." },
    { grade: 3, label: "Lớp 3", age: "8–9 tuổi", icon: "🚀", accent: "#EA580C", softBg: "#FFEDD5", desc: "Bảng nhân chia 3–9, biểu thức, chu vi & diện tích, phân số." },
    { grade: 4, label: "Lớp 4", age: "9–10 tuổi", icon: "💎", accent: "#7E22CE", softBg: "#F3E8FF", desc: "Lớp triệu, trung bình cộng, Tổng–Hiệu, phân số & góc." },
    { grade: 5, label: "Lớp 5", age: "10–12 tuổi", icon: "🏆", accent: "#1E3A8A", softBg: "#DBEAFE", desc: "Số thập phân, tỉ số %, tam giác/tròn/3D & chuyển động đều." },
  ];

  function loadGradePack(gradeNum) {
    if (typeof module !== "undefined" && typeof require === "function") {
      try {
        return require("./math-packs/grade" + gradeNum + ".js");
      } catch {
        return [];
      }
    }
    return (global.ESMART_MATH_PACKS && global.ESMART_MATH_PACKS[gradeNum]) || [];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const UNITS = [];
  for (const g of GRADES) {
    const pack = loadGradePack(g.grade);
    pack.forEach((u) => UNITS.push(u));
  }

  const ALL_QUESTIONS = [];
  for (const u of UNITS) {
    (u.mcq || []).forEach((q) => ALL_QUESTIONS.push({ ...q, kind: "mcq", grade: u.grade, unitId: u.id, unitTitle: u.title }));
    (u.formula || []).forEach((q) => ALL_QUESTIONS.push({ ...q, kind: "formula", grade: u.grade, unitId: u.id, unitTitle: u.title }));
  }

  function getUnitsByGrade(gradeNum) {
    return UNITS.filter((u) => u.grade === Number(gradeNum)).sort((a, b) => a.order - b.order);
  }

  function getUnitById(unitId) {
    return UNITS.find((u) => u.id === unitId) || null;
  }

  function buildUnitTest(unitId, count = 10) {
    const u = getUnitById(unitId);
    if (!u) return [];
    const mcqs = shuffle((u.mcq || []).map((q) => ({ ...q, kind: "mcq", grade: u.grade, unitId: u.id, unitTitle: u.title })));
    const forms = shuffle((u.formula || []).map((q) => ({ ...q, kind: "formula", grade: u.grade, unitId: u.id, unitTitle: u.title })));
    const takeMcq = Math.min(mcqs.length, Math.ceil(count * 0.6));
    const takeForm = Math.min(forms.length, count - takeMcq);
    return shuffle([...mcqs.slice(0, takeMcq), ...forms.slice(0, takeForm)]);
  }

  function buildGradeTest(gradeNum, count = 15) {
    const units = getUnitsByGrade(gradeNum);
    const mcqs = [];
    const forms = [];
    for (const u of units) {
      (u.mcq || []).forEach((q) => mcqs.push({ ...q, kind: "mcq", grade: u.grade, unitId: u.id, unitTitle: u.title }));
      (u.formula || []).forEach((q) => forms.push({ ...q, kind: "formula", grade: u.grade, unitId: u.id, unitTitle: u.title }));
    }
    const takeMcq = Math.min(mcqs.length, 9);
    const takeForm = Math.min(forms.length, count - takeMcq);
    return shuffle([...shuffle(mcqs).slice(0, takeMcq), ...shuffle(forms).slice(0, takeForm)]);
  }

  function normalizeMathToken(raw) {
    return String(raw || "")
      .trim()
      .toLowerCase()
      .replace(/,/g, ".")
      .replace(/\s+/g, "")
      .replace(/[×x]/g, "*")
      .replace(/[−–]/g, "-")
      .replace(/:/g, "/");
  }

  const DATA = {
    GRADES,
    UNITS,
    ALL_QUESTIONS,
    getUnitsByGrade,
    getUnitById,
    buildUnitTest,
    buildGradeTest,
    normalizeMathToken,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = DATA;
  } else {
    global.ESMART_MATH_DATA = DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
