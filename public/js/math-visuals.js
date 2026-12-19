(function (global) {
  "use strict";

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCount(v) {
    const emoji = v.emoji || "🍎";
    const count = Math.max(1, Math.min(20, Number(v.count) || 1));
    const countB = Number(v.countB) || 0;
    const cols = count <= 5 ? count : 5;
    const makeGrid = (n, em, color) => {
      const items = [];
      for (let i = 0; i < n; i++) {
        items.push(`<span class="mv-dot-item" style="border-color:${color}">${esc(em)}</span>`);
      }
      return `<div class="mv-count-group">${items.join("")}</div>`;
    };
    if (countB > 0) {
      return `
        <div class="mv-count-split">
          ${makeGrid(count, emoji, "#0284C7")}
          <span class="mv-op-sign">${esc(v.op || "+")}</span>
          ${makeGrid(countB, v.emojiB || emoji, "#EA580C")}
        </div>`;
    }
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push(`<span class="mv-dot-item">${esc(emoji)}</span>`);
    }
    return `<div class="mv-count-group" style="max-width:${cols * 44}px;margin:0 auto;">${items.join("")}</div>`;
  }

  function renderClock(v) {
    const h = Number(v.hour) || 12;
    const m = Number(v.minute) || 0;
    const mAngle = (m / 60) * 360 - 90;
    const hAngle = (((h % 12) + m / 60) / 12) * 360 - 90;
    const rad = (deg) => (deg * Math.PI) / 180;
    const mx = 70 + 38 * Math.cos(rad(mAngle));
    const my = 70 + 38 * Math.sin(rad(mAngle));
    const hx = 70 + 26 * Math.cos(rad(hAngle));
    const hy = 70 + 26 * Math.sin(rad(hAngle));

    let ticks = "";
    for (let i = 1; i <= 12; i++) {
      const a = rad(i * 30 - 90);
      const tx = 70 + 47 * Math.cos(a);
      const ty = 70 + 47 * Math.sin(a) + 4;
      ticks += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">${i}</text>`;
    }

    return `<svg viewBox="0 0 140 140" class="mv-svg" role="img" aria-label="Đồng hồ chỉ ${h} giờ ${m} phút">
      <circle cx="70" cy="70" r="60" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="5"/>
      <circle cx="70" cy="70" r="54" fill="#F0F9FF"/>
      ${ticks}
      <line x1="70" y1="70" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#1E3A8A" stroke-width="5" stroke-linecap="round"/>
      <line x1="70" y1="70" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#EA580C" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="70" cy="70" r="4.5" fill="#1E3A8A"/>
    </svg>`;
  }

  function renderRect(v) {
    const wLabel = v.w || "a";
    const hLabel = v.h || "b";
    return `<svg viewBox="0 0 220 130" class="mv-svg" role="img" aria-label="Hình chữ nhật ${esc(wLabel)} x ${esc(hLabel)}">
      <rect x="38" y="26" width="144" height="72" rx="4" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="3.5"/>
      <text x="110" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="#1E3A8A">${esc(wLabel)}</text>
      <text x="196" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#EA580C">${esc(hLabel)}</text>
      ${v.label ? `<text x="110" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">${esc(v.label)}</text>` : ""}
    </svg>`;
  }

  function renderSquare(v) {
    const sLabel = v.s || "a";
    return `<svg viewBox="0 0 180 130" class="mv-svg" role="img" aria-label="Hình vuông cạnh ${esc(sLabel)}">
      <rect x="48" y="22" width="84" height="84" rx="4" fill="#DCFCE7" stroke="#15803D" stroke-width="3.5"/>
      <text x="90" y="15" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">${esc(sLabel)}</text>
      <text x="148" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">${esc(sLabel)}</text>
      ${v.label ? `<text x="90" y="69" text-anchor="middle" font-size="14" font-weight="800" fill="#14532D">${esc(v.label)}</text>` : ""}
    </svg>`;
  }

  function renderTriangle(v) {
    return `<svg viewBox="0 0 220 135" class="mv-svg" role="img" aria-label="Hình tam giác">
      <polygon points="110,18 34,104 186,104" fill="#FFEDD5" stroke="#EA580C" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="110" y1="18" x2="110" y2="104" stroke="#1E3A8A" stroke-width="2.5" stroke-dasharray="5 4"/>
      <rect x="110" y="94" width="10" height="10" fill="none" stroke="#1E3A8A" stroke-width="2"/>
      <text x="110" y="124" text-anchor="middle" font-size="13" font-weight="800" fill="#EA580C">${esc(v.base || "a")}</text>
      <text x="132" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#1E3A8A">${esc(v.height || "h")}</text>
    </svg>`;
  }

  function renderTrapezoid(v) {
    return `<svg viewBox="0 0 230 135" class="mv-svg" role="img" aria-label="Hình thang">
      <polygon points="72,28 158,28 196,102 34,102" fill="#F3E8FF" stroke="#7E22CE" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="72" y1="28" x2="72" y2="102" stroke="#1E3A8A" stroke-width="2.5" stroke-dasharray="5 4"/>
      <rect x="72" y="92" width="10" height="10" fill="none" stroke="#1E3A8A" stroke-width="2"/>
      <text x="115" y="20" text-anchor="middle" font-size="12" font-weight="800" fill="#7E22CE">${esc(v.top || "a")}</text>
      <text x="115" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#7E22CE">${esc(v.bottom || "b")}</text>
      <text x="90" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A">${esc(v.height || "h")}</text>
    </svg>`;
  }

  function renderCircle(v) {
    return `<svg viewBox="0 0 180 135" class="mv-svg" role="img" aria-label="Hình tròn">
      <circle cx="90" cy="68" r="46" fill="#E0F2FE" stroke="#0284C7" stroke-width="3.5"/>
      <circle cx="90" cy="68" r="3.5" fill="#1E3A8A"/>
      ${
        v.d
          ? `<line x1="44" y1="68" x2="136" y2="68" stroke="#EA580C" stroke-width="3"/>
             <text x="90" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#EA580C">${esc(v.d)}</text>`
          : `<line x1="90" y1="68" x2="136" y2="68" stroke="#EA580C" stroke-width="3"/>
             <text x="113" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#EA580C">${esc(v.r || "r")}</text>`
      }
    </svg>`;
  }

  function renderParallelogram(v) {
    return `<svg viewBox="0 0 230 130" class="mv-svg" role="img" aria-label="Hình bình hành">
      <polygon points="62,24 196,24 166,98 32,98" fill="#CCFBF1" stroke="#0F766E" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="62" y1="24" x2="62" y2="98" stroke="#1E3A8A" stroke-width="2.5" stroke-dasharray="5 4"/>
      <rect x="62" y="88" width="10" height="10" fill="none" stroke="#1E3A8A" stroke-width="2"/>
      <text x="102" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">${esc(v.base || "a")}</text>
      <text x="80" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A">${esc(v.height || "h")}</text>
    </svg>`;
  }

  function renderRhombus(v) {
    return `<svg viewBox="0 0 210 135" class="mv-svg" role="img" aria-label="Hình thoi">
      <polygon points="105,16 178,68 105,120 32,68" fill="#FEF3C7" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="105" y1="16" x2="105" y2="120" stroke="#1E3A8A" stroke-width="2.2" stroke-dasharray="4 3"/>
      <line x1="32" y1="68" x2="178" y2="68" stroke="#EA580C" stroke-width="2.2" stroke-dasharray="4 3"/>
      <text x="142" y="61" text-anchor="middle" font-size="11" font-weight="800" fill="#EA580C">${esc(v.d1 || "m")}</text>
      <text x="122" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#1E3A8A">${esc(v.d2 || "n")}</text>
    </svg>`;
  }

  function renderCuboid(v) {
    return `<svg viewBox="0 0 220 140" class="mv-svg" role="img" aria-label="Hình hộp chữ nhật">
      <polygon points="36,48 134,48 176,22 78,22" fill="#BAE6FD" stroke="#1E3A8A" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="134,48 176,22 176,84 134,110" fill="#7DD3FC" stroke="#1E3A8A" stroke-width="3" stroke-linejoin="round"/>
      <rect x="36" y="48" width="98" height="62" fill="#E0F2FE" stroke="#1E3A8A" stroke-width="3"/>
      <text x="85" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A">${esc(v.l || "a")}</text>
      <text x="166" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#EA580C">${esc(v.w || "b")}</text>
      <text x="20" y="82" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">${esc(v.h || "c")}</text>
    </svg>`;
  }

  function renderFraction(v) {
    const num = Math.max(0, Number(v.num) || 1);
    const den = Math.max(1, Number(v.den) || 2);
    const w = Math.min(200, den * 36);
    const cw = w / den;
    let cells = "";
    for (let i = 0; i < den; i++) {
      cells += `<rect x="${(10 + i * cw).toFixed(1)}" y="18" width="${cw.toFixed(1)}" height="42" fill="${i < num ? "#F97316" : "#FFFFFF"}" stroke="#1E3A8A" stroke-width="2.5"/>`;
    }
    return `<svg viewBox="0 0 ${w + 20} 76" class="mv-svg" role="img" aria-label="Phân số ${num}/${den}">
      ${cells}
    </svg>`;
  }

  function renderAngle(v) {
    const kind = v.kind || "right";
    let pathD = "M 55 96 L 150 96 M 55 96 L 55 24";
    let extra = `<rect x="55" y="82" width="14" height="14" fill="none" stroke="#EA580C" stroke-width="2.5"/>`;
    let label = v.label || "90°";
    if (kind === "acute") {
      pathD = "M 46 96 L 156 96 M 46 96 L 122 28";
      extra = `<path d="M 80 96 A 34 34 0 0 0 71 73" fill="none" stroke="#EA580C" stroke-width="2.5"/>`;
    } else if (kind === "obtuse") {
      pathD = "M 88 96 L 166 96 M 88 96 L 34 34";
      extra = `<path d="M 118 96 A 30 30 0 0 0 68 74" fill="none" stroke="#EA580C" stroke-width="2.5"/>`;
    } else if (kind === "straight") {
      pathD = "M 28 74 L 182 74";
      extra = `<circle cx="105" cy="74" r="4.5" fill="#1E3A8A"/><path d="M 131 74 A 26 26 0 0 0 79 74" fill="none" stroke="#EA580C" stroke-width="2.5"/>`;
    }
    return `<svg viewBox="0 0 210 116" class="mv-svg" role="img" aria-label="Góc ${esc(label)}">
      <path d="${pathD}" fill="none" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>
      ${extra}
      <text x="105" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#EA580C">${esc(label)}</text>
    </svg>`;
  }

  function renderMotion(v) {
    return `<svg viewBox="0 0 240 86" class="mv-svg" role="img" aria-label="Sơ đồ chuyển động đều">
      <line x1="24" y1="54" x2="216" y2="54" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>
      <circle cx="24" cy="54" r="6" fill="#0284C7"/>
      <circle cx="216" cy="54" r="6" fill="#15803D"/>
      <text x="24" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#0284C7">A</text>
      <text x="216" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">B</text>
      <text x="120" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#EA580C">${esc(v.s || "s = ?")} · ${esc(v.v || "")} · ${esc(v.t || "")}</text>
      <text x="64" y="45" font-size="22">🚗</text>
    </svg>`;
  }

  function renderVisual(visual) {
    if (!visual || !visual.type) return "";
    let inner = "";
    switch (visual.type) {
      case "count": inner = renderCount(visual); break;
      case "clock": inner = renderClock(visual); break;
      case "rect": inner = renderRect(visual); break;
      case "square": inner = renderSquare(visual); break;
      case "triangle": inner = renderTriangle(visual); break;
      case "trapezoid": inner = renderTrapezoid(visual); break;
      case "circle": inner = renderCircle(visual); break;
      case "parallelogram": inner = renderParallelogram(visual); break;
      case "rhombus": inner = renderRhombus(visual); break;
      case "cuboid": inner = renderCuboid(visual); break;
      case "fraction": inner = renderFraction(visual); break;
      case "angle": inner = renderAngle(visual); break;
      case "motion": inner = renderMotion(visual); break;
      default: return "";
    }
    return `<div class="math-visual-box">${inner}</div>`;
  }

  global.ESMART_MATH_VISUALS = { renderVisual };
  if (typeof module !== "undefined" && module.exports) module.exports = { renderVisual };
})(typeof window !== "undefined" ? window : globalThis);
