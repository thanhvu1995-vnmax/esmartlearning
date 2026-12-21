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

  function toDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function buildDaySeries(dailyMap, daysCount) {
    const list = [];
    const now = new Date();
    for (let i = daysCount - 1; i >= 0; i--) {
      const dt = new Date(now);
      dt.setDate(now.getDate() - i);
      const dk = toDateKey(dt);
      const entry = dailyMap[dk] || {};
      const dd = String(dt.getDate()).padStart(2, "0");
      const mm = String(dt.getMonth() + 1).padStart(2, "0");
      list.push({
        dateKey: dk,
        shortLabel: `${dd}/${mm}`,
        dayLabel: `${dd}`,
        learned: Number(entry.learned) || 0,
        reviewed: Number(entry.reviewed) || 0,
        stars: Number(entry.stars) || 0,
        exercises: Number(entry.exercises) || 0,
      });
    }
    return list;
  }

  function renderDailyBarChartSVG(series, dailyGoal, selectedDateKey) {
    const n = series.length;
    const width = Math.max(340, n <= 7 ? 620 : n <= 14 ? 680 : 760);
    const height = 250;
    const padL = 36;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;

    const maxValData = series.reduce((m, d) => Math.max(m, d.learned, d.reviewed), 0);
    const maxY = Math.max(10, Math.ceil(Math.max(maxValData, dailyGoal) / 5) * 5);

    const gridSteps = 4;
    let gridHtml = "";
    for (let s = 0; s <= gridSteps; s++) {
      const val = Math.round((maxY / gridSteps) * s);
      const y = padT + chartH - (val / maxY) * chartH;
      gridHtml += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#E2E8F0" stroke-width="1" />`;
      gridHtml += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" font-weight="700" fill="#64748B">${val}</text>`;
    }

    // Daily goal dashed line
    const goalY = padT + chartH - (Math.min(dailyGoal, maxY) / maxY) * chartH;
    const goalLine = `
      <line x1="${padL}" y1="${goalY}" x2="${width - padR}" y2="${goalY}" stroke="#EA580C" stroke-width="1.5" stroke-dasharray="5 4" />
      <text x="${width - padR - 4}" y="${goalY - 4}" text-anchor="end" font-size="10" font-weight="800" fill="#EA580C">Mục tiêu: ${dailyGoal} từ</text>
    `;

    const slotW = chartW / n;
    const barGap = n > 14 ? 2 : 4;
    const barW = Math.max(4, Math.min(18, (slotW - (n > 14 ? 5 : 12)) / 2));

    let barsHtml = "";
    series.forEach((d, idx) => {
      const cx = padL + idx * slotW + slotW / 2;
      const isSel = d.dateKey === selectedDateKey;
      const hL = (d.learned / maxY) * chartH;
      const hR = (d.reviewed / maxY) * chartH;
      const yL = padT + chartH - hL;
      const yR = padT + chartH - hR;

      const showXLabel = n <= 14 || idx % 3 === 0 || idx === n - 1;
      const xLabel = n <= 7 ? d.shortLabel : n <= 14 ? d.shortLabel : d.dayLabel;

      barsHtml += `
        <g data-act="chart-pick-day" data-date="${esc(d.dateKey)}" style="cursor:pointer;">
          <rect x="${padL + idx * slotW + 1}" y="${padT}" width="${Math.max(8, slotW - 2)}" height="${chartH}" rx="6"
            fill="${isSel ? "#F1F5F9" : "transparent"}" stroke="${isSel ? "#1E3A8A" : "none"}" stroke-width="1.2" />
          <rect x="${cx - barW - barGap / 2}" y="${hL > 0 ? yL : padT + chartH - 2}" width="${barW}" height="${Math.max(2, hL)}" rx="3" fill="#0284C7" />
          <rect x="${cx + barGap / 2}" y="${hR > 0 ? yR : padT + chartH - 2}" width="${barW}" height="${Math.max(2, hR)}" rx="3" fill="#15803D" />
          ${hL >= 12 && n <= 14 ? `<text x="${cx - barW / 2 - barGap / 2}" y="${yL - 3}" text-anchor="middle" font-size="9" font-weight="800" fill="#0284C7">${d.learned}</text>` : ""}
          ${hR >= 12 && n <= 14 ? `<text x="${cx + barW / 2 + barGap / 2}" y="${yR - 3}" text-anchor="middle" font-size="9" font-weight="800" fill="#15803D">${d.reviewed}</text>` : ""}
          ${showXLabel ? `<text x="${cx}" y="${height - 10}" text-anchor="middle" font-size="10" font-weight="${isSel ? "800" : "700"}" fill="${isSel ? "#1E3A8A" : "#475569"}">${esc(xLabel)}</text>` : ""}
        </g>
      `;
    });

    return `
      <svg viewBox="0 0 ${width} ${height}" class="daily-chart-svg" role="img" aria-label="Biểu đồ số từ mới học và học lại theo ngày">
        ${gridHtml}
        ${goalLine}
        ${barsHtml}
      </svg>
    `;
  }

  function formatTimeLabel(isoStr) {
    try {
      const dt = new Date(isoStr);
      const hh = String(dt.getHours()).padStart(2, "0");
      const mi = String(dt.getMinutes()).padStart(2, "0");
      const dd = String(dt.getDate()).padStart(2, "0");
      const mm = String(dt.getMonth() + 1).padStart(2, "0");
      return `${dd}/${mm} ${hh}:${mi}`;
    } catch {
      return "";
    }
  }

  const MODE_LABELS = {
    flashcard: "Lật thẻ",
    flip: "Lật thẻ",
    quiz: "Đố nhanh",
    letters: "Điền chữ",
    sentence: "Điền câu",
  };

  function renderStatsDashboard(userState, topics, opts) {
    const rangeDays = opts.rangeDays || 7;
    const selectedDate = opts.selectedDate || toDateKey();
    const historyFilter = opts.historyFilter || "all";
    const historyTopic = opts.historyTopic || "all";

    const dailyMap = userState.daily || {};
    const wordsMap = userState.words || {};
    const stats = userState.stats || {};
    const todayKey = toDateKey();
    const todayEntry = dailyMap[todayKey] || { learned: 0, reviewed: 0, stars: 0 };
    const dailyGoal = userState.dailyGoal || 15;
    const todayTotal = (todayEntry.learned || 0) + (todayEntry.reviewed || 0);
    const goalPct = Math.min(100, Math.round((todayTotal / dailyGoal) * 100));

    const series = buildDaySeries(dailyMap, rangeDays);
    const activeDay = series.find((d) => d.dateKey === selectedDate) || series[series.length - 1];

    // Topic lookup
    const topicMap = {};
    topics.forEach((t) => {
      topicMap[t.id] = t;
    });

    // History filtering
    const historyAll = userState.history || [];
    const filteredHistory = historyAll.filter((h) => {
      if (historyFilter !== "all" && h.eventType !== historyFilter) return false;
      if (historyTopic !== "all" && h.topic !== historyTopic) return false;
      return true;
    });

    const rangeLearnedTotal = series.reduce((s, d) => s + d.learned, 0);
    const rangeReviewedTotal = series.reduce((s, d) => s + d.reviewed, 0);

    const totalTopics = topics.length;
    const totalTargetWords = (totalTopics * 100).toLocaleString("vi-VN");

    return `
      <div class="stats-dashboard">
        <!-- KPI Cards -->
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">📚 Tổng từ đã học</div>
            <div class="kpi-val">${stats.totalLearned || 0} <span class="kpi-sub">/ ${totalTargetWords}</span></div>
            <div class="kpi-foot">Đã ghi nhận vào kho nhớ cá nhân</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">🔁 Tổng lượt học lại</div>
            <div class="kpi-val" style="color:var(--green);">${stats.totalReviewedCount || 0}</div>
            <div class="kpi-foot">${stats.reviewQueueCount || 0} từ đang cần ôn thêm</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">🎯 Hôm nay (${todayEntry.learned || 0} mới · ${todayEntry.reviewed || 0} ôn)</div>
            <div class="kpi-val" style="color:var(--coral);">${todayTotal} <span class="kpi-sub">/ ${dailyGoal} mục tiêu</span></div>
            <div class="topic-progress-bar" style="margin-top:6px;">
              <div class="topic-progress-fill" style="width:${goalPct}%;background:var(--coral);"></div>
            </div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">⭐ Sao &amp; Chuỗi ngày</div>
            <div class="kpi-val" style="color:#B45309;">⭐ ${stats.totalStars || 0}</div>
            <div class="kpi-foot">🔥 Chuỗi ngày học: <strong>${stats.dailyStreak || 0} ngày</strong></div>
          </div>
        </div>

        <!-- Daily Learned vs Reviewed SVG Bar Chart -->
        <div class="stats-panel">
          <div class="stats-panel-head">
            <div>
              <h3 class="stats-panel-title">📊 Biểu đồ từ vựng đã học &amp; học lại từng ngày</h3>
              <p class="stats-panel-sub">Chạm vào từng cột ngày để xem chi tiết số từ mới học và số từ được ôn lại (${rangeDays} ngày qua: <strong>${rangeLearnedTotal} mới</strong> · <strong>${rangeReviewedTotal} học lại</strong>).</p>
            </div>
            <div class="submode-bar" role="group" aria-label="Khoảng thời gian biểu đồ">
              <button type="button" data-act="chart-range" data-days="7" class="submode-btn ${rangeDays === 7 ? "is-active" : ""}">7 ngày</button>
              <button type="button" data-act="chart-range" data-days="14" class="submode-btn ${rangeDays === 14 ? "is-active" : ""}">14 ngày</button>
              <button type="button" data-act="chart-range" data-days="30" class="submode-btn ${rangeDays === 30 ? "is-active" : ""}">30 ngày</button>
            </div>
          </div>

          <div class="chart-legend-row">
            <span class="legend-chip"><span class="legend-swatch" style="background:#0284C7;"></span> Từ mới học (${activeDay.learned})</span>
            <span class="legend-chip"><span class="legend-swatch" style="background:#15803D;"></span> Từ đã học lại (${activeDay.reviewed})</span>
            <span class="chart-day-tooltip">📅 Ngày <strong>${esc(activeDay.shortLabel)}</strong>: ${activeDay.learned} mới · ${activeDay.reviewed} học lại · ⭐ +${activeDay.stars} sao</span>
          </div>

          <div class="chart-scroll-wrap">
            ${renderDailyBarChartSVG(series, dailyGoal, activeDay.dateKey)}
          </div>
        </div>

        <!-- Topic Mastery Breakdown -->
        <div class="stats-panel">
          <div class="stats-panel-head">
            <div>
              <h3 class="stats-panel-title">🗂️ Tiến độ theo ${totalTopics} chủ đề từ vựng</h3>
              <p class="stats-panel-sub">Mỗi chủ đề gồm 100 từ chia thành 10 bài nhỏ.</p>
            </div>
          </div>
          <div class="topic-breakdown-grid">
            ${topics
              .map((t) => {
                const list = Object.values(wordsMap).filter((w) => w && w.topic === t.id && w.firstLearnedDate);
                const revSum = list.reduce((s, w) => s + (Number(w.reviewCount) || 0), 0);
                const pct = Math.min(100, list.length);
                return `
                  <div class="tb-row">
                    <div class="tb-top">
                      <span><strong>${esc(t.icon)} ${esc(t.title)}</strong></span>
                      <span class="tb-nums">${list.length}/100 từ · 🔁 ${revSum}</span>
                    </div>
                    <div class="topic-progress-bar">
                      <div class="topic-progress-fill" style="width:${pct}%;background:${esc(t.accent)};"></div>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </div>

        <!-- Detailed Learning History Log -->
        <div class="stats-panel">
          <div class="stats-panel-head">
            <div>
              <h3 class="stats-panel-title">🕒 Lịch sử học tập chi tiết (${filteredHistory.length})</h3>
              <p class="stats-panel-sub">Lưu tự động mọi lượt lật thẻ, đố nhanh và điền từ của tài khoản <strong>${esc(userState.displayName)}</strong>.</p>
            </div>
            <div class="history-filters">
              <select data-act="hist-filter-type" aria-label="Lọc theo loại hoạt động" class="compact-select">
                <option value="all" ${historyFilter === "all" ? "selected" : ""}>Tất cả hoạt động</option>
                <option value="learn" ${historyFilter === "learn" ? "selected" : ""}>📘 Từ mới học</option>
                <option value="review" ${historyFilter === "review" ? "selected" : ""}>🔁 Từ đã học lại</option>
              </select>
              <select data-act="hist-filter-topic" aria-label="Lọc theo chủ đề" class="compact-select">
                <option value="all" ${historyTopic === "all" ? "selected" : ""}>Tất cả ${totalTopics} chủ đề</option>
                ${topics.map((t) => `<option value="${esc(t.id)}" ${historyTopic === t.id ? "selected" : ""}>${esc(t.icon)} ${esc(t.title)}</option>`).join("")}
              </select>
            </div>
          </div>

          ${
            filteredHistory.length === 0
              ? `<div class="empty-history-box">Chưa có lịch sử phù hợp bộ lọc. Hãy mở một chủ đề bất kỳ để bắt đầu ôn luyện nhé!</div>`
              : `<div class="history-list">
                  ${filteredHistory
                    .slice(0, 60)
                    .map((h) => {
                      const tMeta = topicMap[h.topic] || { icon: "📖", title: h.topic };
                      const typeBadge =
                        h.eventType === "learn"
                          ? `<span class="hist-badge learn">Mới học</span>`
                          : h.eventType === "review"
                          ? `<span class="hist-badge review">Học lại</span>`
                          : `<span class="hist-badge practice">Luyện tập</span>`;
                      return `
                        <div class="history-item">
                          <div class="history-item-main">
                            <span class="history-word">${esc(h.word)}</span>
                            ${typeBadge}
                            <span class="hist-topic">${esc(tMeta.icon)} ${esc(tMeta.title)}</span>
                          </div>
                          <div class="history-item-meta">
                            <span>${esc(MODE_LABELS[h.mode] || h.mode)}</span>
                            <span>${h.correct ? "✅ Đúng" : "🔄 Cần ôn"}</span>
                            ${h.stars ? `<span style="color:#B45309;font-weight:800;">+${h.stars}⭐</span>` : ""}
                            <span class="history-time">${esc(formatTimeLabel(h.at))}</span>
                          </div>
                        </div>`;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </div>
    `;
  }

  global.IGEM_PRACTICE_CHARTS = {
    renderStatsDashboard,
    toDateKey,
  };
})(window);
