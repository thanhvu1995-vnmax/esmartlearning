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

  function svg(key) {
    return (global.IGEM_SVGS && global.IGEM_SVGS[key]) || "";
  }

  const COLOURS_L1 = [
    { word: "red", hex: "#EF4444", text: "#FFFFFF", vi: "đỏ" },
    { word: "blue", hex: "#2563EB", text: "#FFFFFF", vi: "xanh dương" },
    { word: "yellow", hex: "#FACC15", text: "#1E293B", vi: "vàng" },
    { word: "green", hex: "#16A34A", text: "#FFFFFF", vi: "xanh lá" },
    { word: "orange", hex: "#F97316", text: "#FFFFFF", vi: "cam" },
    { word: "pink", hex: "#EC4899", text: "#FFFFFF", vi: "hồng" },
    { word: "black", hex: "#1E293B", text: "#FFFFFF", vi: "đen" },
    { word: "white", hex: "#F8FAFC", text: "#1E293B", vi: "trắng" },
  ];

  function renderSlideHTML(lessonMeta, slide, slideState, role) {
    if (!slide) return "";
    const isTeacher = role === "teacher";
    const st = slideState || {};
    const t = slide.type;

    if (t === "cover") {
      return `
        <div class="slide-stage slide-cover">
          <div class="cover-grid">
            <div class="cover-left">
              <span class="cover-badge">${esc(lessonMeta.lessonCode)} · ${esc(lessonMeta.lessonUnit)}</span>
              <h2 class="cover-title">${esc(slide.title)}</h2>
              <p class="cover-sub">${esc(slide.sub)}</p>
              <div class="cover-bullets">
                ${(slide.bullets || []).map((b) => `<div class="cover-bullet">★ ${esc(b)}</div>`).join("")}
              </div>
            </div>
            <div class="cover-right">
              <div class="cover-img-frame">
                ${slide.heroImg ? `<img src="${esc(slide.heroImg)}" alt="${esc(slide.title)}" class="cover-img" />` : svg(slide.svgKey || "farm_scene")}
              </div>
            </div>
          </div>
        </div>`;
    }

    let body = "";

    if (t === "rules") {
      body = `
        <div class="slide-banner-soft">
          <span class="banner-eyebrow">🎵 WARM-UP / REMINDER</span>
          <div class="banner-text">${esc(slide.songBox)}</div>
        </div>
        <div class="grid-3">
          ${(slide.rules || [])
            .map(
              (r) => `
            <div class="rule-card" style="background:${esc(r.bg)};border-color:${esc(r.bd)}">
              <span class="rule-pill" style="background:${esc(r.bd)}">${esc(r.num)}</span>
              <div class="rule-title">${esc(r.title)}</div>
              <div class="rule-desc">${esc(r.desc)}</div>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (t === "alphabet_numbers") {
      const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
      const vowels = new Set(["A", "E", "I", "O", "U"]);
      const words = [
        "one","two","three","four","five","six","seven","eight","nine","ten",
        "eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty",
      ];
      body = `
        <div class="grid-2">
          <div class="panel-box border-sky">
            <div class="panel-head text-sky">ALPHABET A–Z (Nguyên âm tô màu cam!)</div>
            <div class="az-grid">
              ${letters.map((c) => `<div class="az-cell ${vowels.has(c) ? "is-vowel" : ""}">${c}${c.toLowerCase()}</div>`).join("")}
            </div>
          </div>
          <div class="panel-box border-green">
            <div class="panel-head text-green">NUMBERS 1–20</div>
            <div class="num-grid">
              ${words
                .map(
                  (w, i) => `
                <div class="num-cell ${i >= 10 ? "is-teen" : ""}">
                  <div class="num-digit">${i + 1}</div>
                  <div class="num-word">${w}</div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>`;
    } else if (t === "colours") {
      const selIdx = st.selectedCol !== undefined ? Number(st.selectedCol) : null;
      body = `
        <div class="grid-4">
          ${COLOURS_L1.map(
            (c, idx) => `
            <button type="button" ${isTeacher ? `data-slide-act="sel-col" data-idx="${idx}"` : "disabled"}
              class="colour-tile ${selIdx === idx ? "is-active" : ""}"
              style="background:${c.hex};color:${c.text}">
              <div class="colour-en">${c.word.toUpperCase()}</div>
              <div class="colour-vi">(${c.vi})</div>
              <div class="colour-sent">"It is ${c.word}."</div>
            </button>`
          ).join("")}
        </div>
        ${
          selIdx !== null && COLOURS_L1[selIdx]
            ? `<div class="slide-callout-green">Touch something ${COLOURS_L1[selIdx].word.toUpperCase()}! ➔ “It is ${COLOURS_L1[selIdx].word}.” (${COLOURS_L1[selIdx].vi})</div>`
            : ""
        }`;
    } else if (t === "flashcards") {
      const flipped = st.flipped || {};
      const allFlipped = !!st.flipAll;
      body = `
        <div class="slide-toolbar-row">
          <span class="slide-prompt">${esc(slide.prompt || "")}</span>
          ${isTeacher ? `<button type="button" class="btn-slide-action" data-slide-act="flip-all">${allFlipped ? "Úp tất cả thẻ" : "Lật tất cả thẻ"}</button>` : ""}
        </div>
        <div class="flashcards-grid">
          ${(slide.items || [])
            .map((it) => {
              const isOpen = allFlipped || !!flipped[it.word] || (!isTeacher && !!it.pattern);
              return `
                <button type="button" ${isTeacher ? `data-slide-act="flip-card" data-word="${esc(it.word)}"` : "disabled"}
                  class="flashcard-item ${isOpen ? "is-open" : ""}">
                  <div class="flashcard-art">${svg(it.svgKey)}</div>
                  <div class="flashcard-info">
                    <div class="flashcard-word">${esc(it.word)}</div>
                    ${
                      isOpen
                        ? `<div class="flashcard-ipa">${esc(it.ipa || "")} · ${esc(it.vi || "")}</div>
                           <div class="flashcard-pat">${esc(it.pattern || "")}</div>
                           ${it.fact ? `<div class="flashcard-fact">${esc(it.fact)}</div>` : ""}`
                        : `<div class="flashcard-hint">${isTeacher ? "Bấm để lật nghĩa & mẫu câu" : "Listen & repeat!"}</div>`
                    }
                  </div>
                </button>`;
            })
            .join("")}
        </div>`;
    } else if (t === "grammar_pairs") {
      body = `
        <div class="pairs-stack">
          ${(slide.patterns || [])
            .map(
              (p) => `
            <div class="pair-row">
              <div class="pair-q">${esc(p.q)}</div>
              <div class="pair-arrow">➔</div>
              <div class="pair-a">${esc(p.a)}</div>
            </div>`
            )
            .join("")}
        </div>
        ${slide.tip ? `<div class="slide-callout-green">★ GOLDEN TIP: ${esc(slide.tip)}</div>` : ""}`;
    } else if (t === "mingle") {
      body = `
        <div class="grid-mingle">
          <div class="mingle-steps">
            ${(slide.steps || []).map((s) => `<div class="mingle-step">${esc(s)}</div>`).join("")}
          </div>
          <div class="mingle-dialogue">
            <div class="dialogue-head">SAMPLE DIALOGUE</div>
            ${(slide.dialogue || []).map((line) => `<p class="dialogue-line">${esc(line)}</p>`).join("")}
          </div>
        </div>`;
    } else if (t === "sentence_builder") {
      const step = st.builderStep || (isTeacher ? 1 : 3);
      body = `
        <div class="grid-builder">
          <div class="builder-art-box">
            <div class="builder-art">${svg(slide.svgKey)}</div>
            <div class="builder-caption">Step 2 (Col F): Ask 2 questions & combine!</div>
          </div>
          <div class="builder-steps-col">
            ${
              isTeacher
                ? `<div class="builder-controls">
                    <button type="button" class="btn-step ${step >= 1 ? "active-sky" : ""}" data-slide-act="builder-step" data-val="1">1. Question 1</button>
                    <button type="button" class="btn-step ${step >= 2 ? "active-pink" : ""}" data-slide-act="builder-step" data-val="2">2. Question 2</button>
                    <button type="button" class="btn-step ${step >= 3 ? "active-green" : ""}" data-slide-act="builder-step" data-val="3">3. Combine Sentence!</button>
                  </div>`
                : ""
            }
            <div class="builder-box box-sky">
              <div class="b-q">Q1: “${esc(slide.q1)}”</div>
              <div class="b-a">➔ ${esc(slide.a1)}</div>
            </div>
            ${
              step >= 2
                ? `<div class="builder-box box-pink">
                    <div class="b-q">Q2: “${esc(slide.q2)}”</div>
                    <div class="b-a">➔ ${esc(slide.a2)}</div>
                  </div>`
                : `<div class="builder-placeholder">Đang chờ bước 2…</div>`
            }
            ${
              step >= 3
                ? `<div class="builder-combined">
                    <div class="combined-label">COMPLETE SENTENCE</div>
                    <div class="combined-text">“${esc(slide.combined)}”</div>
                    <div class="combined-hint">${esc(slide.ruleHint || "")}</div>
                  </div>`
                : ""
            }
          </div>
        </div>`;
    } else if (t === "patterns") {
      body = `
        <div class="slide-banner-coral">${esc(slide.banner)}</div>
        <div class="grid-2">
          ${(slide.cards || [])
            .map(
              (c) => `
            <div class="pattern-card" style="background:${esc(c.bg)}">
              <div class="pattern-art">${svg(c.svgKey)}</div>
              <div>
                <div class="pattern-lbl">${esc(c.label)}</div>
                <div class="pattern-txt">${esc(c.text)}</div>
              </div>
            </div>`
            )
            .join("")}
        </div>
        ${
          slide.bank && slide.bank.length
            ? `<div class="swap-bank"><strong>${esc(slide.bankTitle || "Swap & Speak:")}</strong> ${slide.bank.map((x) => `<span class="bank-chip">${esc(x)}</span>`).join("")}</div>`
            : ""
        }`;
    } else if (t === "grammar_visual") {
      body = `
        ${slide.svgKey ? `<div class="gv-hero-svg">${svg(slide.svgKey)}</div>` : ""}
        <div class="grid-2">
          <div class="gv-card gv-coral">
            <div class="gv-title">${esc(slide.leftTitle)}</div>
            <div class="gv-body">${esc(slide.leftBody)}</div>
            <div class="gv-note">${esc(slide.leftNote)}</div>
          </div>
          <div class="gv-card gv-sky">
            <div class="gv-title">${esc(slide.rightTitle)}</div>
            <div class="gv-body">${esc(slide.rightBody)}</div>
            <div class="gv-note">${esc(slide.rightNote)}</div>
          </div>
        </div>
        ${
          slide.traps && slide.traps.length
            ? `<div class="traps-wrap">
                <div class="traps-head">${esc(slide.trapTitle)}</div>
                <div class="grid-2">
                  ${slide.traps
                    .map(
                      (tr) => `
                    <div class="trap-box">
                      <div class="trap-svg">${svg(tr.svgKey)}</div>
                      <div>
                        <div class="trap-before">${esc(tr.before)}</div>
                        <div class="trap-after">➔ ${esc(tr.after)}</div>
                        <div class="trap-why">${esc(tr.why)}</div>
                      </div>
                    </div>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }`;
    } else if (t === "interactive_quiz") {
      const picks = st.quizPicks || {};
      const revAll = !!st.quizRevealedAll;
      const items = slide.items || [];
      const opts = slide.options || ["A", "B"];
      let score = 0;
      items.forEach((it, i) => {
        if (it.isCorrect === true || (it.answer && picks[i] === it.answer)) score++;
      });

      body = `
        <div class="slide-toolbar-row">
          <span class="slide-prompt">${esc(slide.prompt || "")} ${slide.mode === "choice" ? `· <strong>Điểm: ${score}/${items.length}</strong>` : ""}</span>
          ${
            isTeacher
              ? `<div class="toolbar-btns">
                  ${slide.mode !== "choice" ? `<button type="button" class="btn-slide-action" data-slide-act="quiz-reveal-all">${revAll ? "Ẩn đáp án" : "Hiện tất cả đáp án"}</button>` : ""}
                  <button type="button" class="btn-slide-muted" data-slide-act="quiz-reset">Làm lại</button>
                </div>`
              : ""
          }
        </div>
        <div class="quiz-grid ${items.length <= 4 ? "cols-2" : "cols-3"}">
          ${items
            .map((it, i) => {
              const p = picks[i];
              const isRevealed = revAll || p !== undefined || !!it.full;
              const ok = it.isCorrect !== undefined ? it.isCorrect : p !== undefined ? p === it.answer : null;
              return `
                <div class="quiz-card ${ok === true ? "is-right" : ok === false ? "is-wrong" : isRevealed && slide.mode !== "choice" ? "is-revealed" : ""}">
                  ${it.svgKey ? `<div class="quiz-mini-svg">${svg(it.svgKey)}</div>` : ""}
                  <div class="quiz-prompt">${esc(it.prompt)}</div>
                  ${
                    slide.mode === "choice" && isTeacher
                      ? `<div class="quiz-opts">
                          ${opts.map((o) => `<button type="button" data-slide-act="quiz-pick" data-idx="${i}" data-val="${esc(o)}" class="quiz-opt-btn ${p === o ? "is-picked" : ""}">${esc(o)}</button>`).join("")}
                        </div>`
                      : ""
                  }
                  ${
                    isRevealed && it.full
                      ? `<div class="quiz-ans">${ok === false ? `Bạn chọn: ${esc(p)} ❌ · Đúng: ` : "✅ "}${esc(it.full)}</div>
                         ${it.reason ? `<div class="quiz-reason">${esc(it.reason)}</div>` : ""}`
                      : `<div class="quiz-wait">${isTeacher && slide.mode !== "choice" ? "Bấm Hiện đáp án khi HS làm xong" : "Think carefully!"}</div>`
                  }
                </div>`;
            })
            .join("")}
        </div>`;
    } else if (t === "error_doctor") {
      const fixed = st.doctorFixed || {};
      body = `
        <div class="doctor-stack">
          ${(slide.items || [])
            .map((it, i) => {
              const isFix = !!fixed[i] || !!it.right;
              return `
                <div class="doctor-row ${isFix ? "is-fixed" : "is-sick"}">
                  <div class="doc-wrong ${isFix ? "struck" : ""}">🩺 #${i + 1}: ${esc(it.wrong)}</div>
                  <div class="doc-mid">
                    ${isTeacher ? `<button type="button" class="btn-doc" data-slide-act="doc-fix" data-idx="${i}">${isFix ? "Đã chữa ✓" : "Chữa bệnh"}</button>` : "➔"}
                  </div>
                  <div class="doc-right">
                    ${isFix ? `✅ ${esc(it.right)} <span class="doc-exp">(${esc(it.explain || "")})</span>` : `<span class="doc-wait">Tìm lỗi sai trong câu này!</span>`}
                  </div>
                </div>`;
            })
            .join("")}
        </div>`;
    } else if (t === "riddles") {
      const rev = !!st.riddlesRevealed;
      body = `
        ${isTeacher ? `<div class="slide-toolbar-row end"><button type="button" class="btn-slide-action" data-slide-act="toggle-riddles">${rev ? "Ẩn đáp án" : "Mở khóa đáp án"}</button></div>` : ""}
        <div class="grid-3">
          ${(slide.items || [])
            .map((it) => {
              const show = rev || !!it.answer;
              return `
                <div class="riddle-card" style="background:${esc(it.bg || "#FEF9C3")}">
                  <div class="riddle-tag">❓ ${esc(it.title)}</div>
                  <div class="riddle-clue">${esc(it.clue)}</div>
                  ${show ? `<div class="riddle-svg">${svg(it.svgKey)}</div><div class="riddle-ans">${esc(it.answer)}</div>` : `<div class="riddle-mystery">? ? ?</div>`}
                </div>`;
            })
            .join("")}
        </div>`;
    } else if (t === "scene_listening") {
      const rev = !!st.listenRevealed;
      body = `
        <div class="scene-split">
          <div class="scene-box">${svg(slide.sceneKey)}</div>
          <div class="scene-side">
            ${isTeacher ? `<div class="slide-toolbar-row end"><button type="button" class="btn-slide-action" data-slide-act="toggle-listen">${rev ? "Ẩn Đáp án Listening" : "Hiện Đáp án cho HS"}</button></div>` : `<div class="student-listen-note">🎧 Listen carefully to your teacher!</div>`}
            ${(slide.items || [])
              .map(
                (it) => `
              <div class="listen-card ${rev || it.answer ? "is-open" : ""}">
                <div class="listen-head">🎧 Audio ${esc(it.id)}: ${esc(it.target)}</div>
                ${isTeacher && it.script ? `<div class="listen-script-gv">🔒 Script GV: “${esc(it.script)}”</div>` : ""}
                ${rev || it.answer ? `<div class="listen-ans">✅ ${esc(it.answer)}</div>` : `<div class="listen-wait">Nghe 2 lần & đánh dấu vào tranh!</div>`}
              </div>`
              )
              .join("")}
          </div>
        </div>`;
    } else if (t === "scene_speaking") {
      body = `
        <div class="scene-split">
          <div class="scene-box">${svg(slide.sceneKey)}</div>
          <div class="scene-side">
            ${(slide.questions || [])
              .map(
                (q) => `
              <div class="speak-q-card">
                <div class="sq-tag">${esc(q.tag)}</div>
                <div class="sq-q">${esc(q.q)}</div>
                <div class="sq-a">➔ ${esc(q.a)}</div>
              </div>`
              )
              .join("")}
            <div class="speak-mini-pair">
              <div><strong>Student A:</strong> ${(slide.roleA || []).map(esc).join(" · ")}</div>
              <div><strong>Student B:</strong> ${(slide.roleB || []).map(esc).join(" · ")}</div>
            </div>
          </div>
        </div>`;
    } else if (t === "scene_yesno") {
      const picks = st.yesNoPicks || {};
      body = `
        <div class="scene-split">
          <div class="scene-box">${svg(slide.sceneKey)}</div>
          <div class="scene-side">
            ${
              isTeacher
                ? `<div class="slide-toolbar-row end"><button type="button" class="btn-slide-muted" data-slide-act="yn-reset">Đặt lại Yes/No</button></div>`
                : ""
            }
            ${(slide.items || [])
              .map((it, i) => {
                const p = picks[i];
                const ok = it.isCorrect !== undefined ? it.isCorrect : p !== undefined ? p === it.answer : null;
                const show = ok !== null || !!it.correction;
                return `
                  <div class="yn-row ${ok === true ? "is-right" : ok === false ? "is-wrong" : ""}">
                    <div class="yn-top">
                      <span class="yn-stmt">${esc(it.id)}. ${esc(it.stmt)}</span>
                      ${
                        isTeacher
                          ? `<div class="yn-btns">
                              <button type="button" data-slide-act="yn-pick" data-idx="${i}" data-val="yes" class="yn-btn ${p === "yes" ? "yes-on" : ""}">YES</button>
                              <button type="button" data-slide-act="yn-pick" data-idx="${i}" data-val="no" class="yn-btn ${p === "no" ? "no-on" : ""}">NO</button>
                            </div>`
                          : ""
                      }
                    </div>
                    ${show ? `<div class="yn-fix">${ok === false ? "❌ " : "✅ "}${esc(it.correction || "")}</div>` : ""}
                  </div>`;
              })
              .join("")}
          </div>
        </div>`;
    } else if (t === "writing_tasks") {
      const revU = !!st.unscrambleRevealed;
      const revC = !!st.countRevealed;
      body = `
        <div class="grid-writing ${slide.sceneKey ? "has-scene" : ""}">
          ${slide.sceneKey ? `<div class="scene-box">${svg(slide.sceneKey)}</div>` : ""}
          <div class="writing-cols">
            <div class="writing-block">
              <div class="slide-toolbar-row">
                <strong>Part A: Unscramble Letters</strong>
                ${isTeacher ? `<button type="button" class="btn-slide-action" data-slide-act="toggle-unscram">${revU ? "Ẩn đáp án" : "Hiện đáp án Part A"}</button>` : ""}
              </div>
              <div class="unscram-grid">
                ${(slide.unscramble || [])
                  .map(
                    (u) => `
                  <div class="unscram-card">
                    <div class="unscram-svg">${svg(u.svgKey)}</div>
                    <div>
                      <div class="unscram-letters">${esc(u.scrambled)}</div>
                      <div class="unscram-ans">${revU || u.answer ? esc(u.answer) : "_______"}</div>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="writing-block">
              <div class="slide-toolbar-row">
                <strong>Part B: Write Words & Numbers</strong>
                ${isTeacher ? `<button type="button" class="btn-slide-action" data-slide-act="toggle-count">${revC ? "Ẩn đáp án" : "Hiện đáp án Part B"}</button>` : ""}
              </div>
              <div class="count-stack">
                ${(slide.countOrWrite || [])
                  .map(
                    (c) => `
                  <div class="count-row">
                    <div>${esc(c.prompt)}</div>
                    ${revC || c.answer ? `<div class="count-ans">✅ ${esc(c.answer)}</div>` : ""}
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>`;
    } else if (t === "voice_warmup") {
      body = `
        <div class="grid-3">
          ${(slide.levels || [])
            .map(
              (lv, idx) => `
            <div class="voice-card level-${idx + 1}" style="background:${esc(lv.bg)};border-color:${esc(lv.bd)}">
              <div class="voice-lbl" style="color:${esc(lv.bd)}">${esc(lv.label)}</div>
              <div class="voice-txt">${esc(lv.text)}</div>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (t === "speech_frame") {
      const def = slide.defaultVars || { name: "Minh", age: "eight", item1: "...", item2: "..." };
      const vars = {
        name: st.speechName !== undefined ? st.speechName : def.name,
        age: st.speechAge !== undefined ? st.speechAge : def.age,
        item1: st.speechItem1 !== undefined ? st.speechItem1 : def.item1,
        item2: st.speechItem2 !== undefined ? st.speechItem2 : def.item2,
      };
      body = `
        <div class="grid-speech">
          <div class="frame-list">
            ${(slide.frame || [])
              .map(
                (f) => `
              <div class="frame-row">
                <span class="frame-step">${esc(f.step)}</span>
                <span class="frame-tpl">${esc(f.template)}</span>
              </div>`
              )
              .join("")}
          </div>
          <div class="frame-builder">
            <div class="fb-title">🎤 Khung lắp ghép mẫu trực tiếp:</div>
            ${
              isTeacher
                ? `<div class="fb-inputs">
                    <input type="text" data-slide-input="speechName" value="${esc(vars.name)}" placeholder="Name" />
                    <input type="text" data-slide-input="speechAge" value="${esc(vars.age)}" placeholder="Age" />
                    <input type="text" class="span-2" data-slide-input="speechItem1" value="${esc(vars.item1)}" placeholder="Item 1" />
                    <input type="text" class="span-2" data-slide-input="speechItem2" value="${esc(vars.item2)}" placeholder="Item 2" />
                  </div>`
                : ""
            }
            <div class="fb-preview">
              “Hello everyone! My name is <strong>${esc(vars.name)}</strong>. I’m <strong>${esc(vars.age)}</strong> years old. Today I want to talk about <strong>${esc(vars.item1)}</strong> and <strong>${esc(vars.item2)}</strong>! Thank you for listening!”
            </div>
          </div>
        </div>`;
    } else if (t === "model_talk") {
      body = `
        <div class="grid-model">
          <div class="model-img-wrap">
            ${slide.heroImg ? `<img src="${esc(slide.heroImg)}" alt="Model talk" class="cover-img" />` : ""}
          </div>
          <div class="model-bubble">
            <div class="model-lbl">${esc(slide.label || "TEACHER'S MODEL")}</div>
            ${(slide.lines || []).map((l) => `<p class="model-line">${esc(l)}</p>`).join("")}
          </div>
        </div>`;
    } else if (t === "tips_grid") {
      body = `
        <div class="grid-2">
          ${(slide.cards || [])
            .map(
              (c) => `
            <div class="tip-card" style="background:${esc(c.bg)};border-color:${esc(c.bd)}">
              <div class="tip-title" style="color:${esc(c.bd)}">${esc(c.title)}</div>
              <div class="tip-desc">${esc(c.desc)}</div>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (t === "rehearsal_stage") {
      body = `
        <div class="stage-banner">${esc(slide.stageBanner)}</div>
        <div class="grid-2">
          <div class="stage-col col-left">
            <div class="stage-col-head">${esc(slide.leftTitle)}</div>
            ${(slide.leftItems || []).map((x) => `<div class="stage-item">${esc(x)}</div>`).join("")}
          </div>
          <div class="stage-col col-right">
            <div class="stage-col-head">${esc(slide.rightTitle)}</div>
            ${(slide.rightItems || []).map((x) => `<div class="stage-item">${esc(x)}</div>`).join("")}
          </div>
        </div>`;
    } else if (t === "rubric_interactive") {
      const scores = st.rubricScores || [3, 3, 3, 3];
      const total = scores.reduce((a, b) => a + b, 0);
      body = `
        <div class="slide-toolbar-row">
          <span class="slide-prompt">${isTeacher ? "Bấm vào ô điểm để chấm sao trực tiếp cho học sinh:" : "Bảng tiêu chí chấm sao thuyết trình:"}</span>
          <span class="rubric-total-badge">Tổng điểm: ${total} / 12 ★</span>
        </div>
        <div class="table-scroll">
          <table class="rubric-table">
            <thead>
              <tr>
                <th>Tiêu chí đánh giá</th>
                <th>★★★ (3 sao)</th>
                <th>★★ (2 sao)</th>
                <th>★ (1 sao)</th>
              </tr>
            </thead>
            <tbody>
              ${(slide.rubric || [])
                .map(
                  (r, ri) => `
                <tr>
                  <td class="rub-crit">${esc(r.criterion)}</td>
                  ${[3, 2, 1]
                    .map((sc) => {
                      const txt = sc === 3 ? r.star3 : sc === 2 ? r.star2 : r.star1;
                      const sel = scores[ri] === sc;
                      return `<td ${isTeacher ? `data-slide-act="rubric-pick" data-ri="${ri}" data-sc="${sc}"` : ""} class="rub-cell ${isTeacher ? "is-clickable" : ""} ${sel ? "is-selected" : ""}">${esc(txt)}</td>`;
                    })
                    .join("")}
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`;
    } else if (t === "exam_guide") {
      body = `
        <div class="exam-top">
          <span class="exam-badge">${esc(slide.titleBadge || "Cambridge Starters")}</span>
          ${isTeacher && slide.url ? `<a href="${esc(slide.url)}" target="_blank" rel="noopener" class="btn-flipbuilder">Mở Bộ đề Flipbuilder (Tab mới) ↗</a>` : ""}
        </div>
        <div class="exam-sections">
          ${(slide.sections || [])
            .map(
              (sec) => `
            <div class="exam-sec-card">
              <div class="exam-sec-head"><strong>${esc(sec.part)}</strong> <span>(${esc(sec.time)})</span></div>
              <div class="exam-sec-focus">${esc(sec.focus)}</div>
              <div class="exam-sec-tip">💡 ${esc(sec.tip)}</div>
            </div>`
            )
            .join("")}
        </div>`;
    } else if (t === "wrapup") {
      body = `
        <div class="grid-2">
          <div class="wrap-card wrap-green">
            <div class="wrap-head">✅ WHAT WE LEARNED TODAY</div>
            ${(slide.takeaways || []).map((x) => `<div class="wrap-item">★ ${esc(x)}</div>`).join("")}
          </div>
          <div class="wrap-card wrap-coral">
            <div class="wrap-head">📚 HOMEWORK & NEXT LESSON</div>
            <p class="wrap-hw">${esc(slide.hw)}</p>
            ${
              slide.nextTitle
                ? `<div class="wrap-next"><strong>🚀 ${esc(slide.nextTitle)}</strong><div>${esc(slide.nextPreview || "")}</div></div>`
                : ""
            }
          </div>
        </div>`;
    }

    return `
      <div class="slide-stage">
        <div class="slide-header">
          <div class="slide-header-left">
            <div class="slide-pills">
              <span class="slide-code-pill">${esc(lessonMeta.lessonCode)}</span>
              <span class="slide-stage-tag">${esc(slide.tag)}</span>
            </div>
            <h2 class="slide-title">${esc(slide.title)}</h2>
            ${slide.sub ? `<p class="slide-sub">${esc(slide.sub)}</p>` : ""}
          </div>
          <div class="slide-counter-badge">Slide ${esc(slide.num)} / ${esc(lessonMeta.totalSlides)}</div>
        </div>
        <div class="slide-body">${body}</div>
      </div>`;
  }

  global.IGEM_RENDER_SLIDE = renderSlideHTML;
  global.IGEM_ESC = esc;
})(window);
