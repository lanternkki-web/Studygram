/* Studygram — single-page app (hash routing). Data lives in /data/*.js; progress in localStorage. */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const app = $("#app");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const slug = w => encodeURIComponent(String(w).toLowerCase().trim().replace(/\s+/g, "-"));
  const cambridge = w => "https://dictionary.cambridge.org/dictionary/english/" + slug(w);
  const cambridgeTH = w => "https://dictionary.cambridge.org/dictionary/english-thai/" + slug(w);
  const longman = w => "https://www.ldoceonline.com/dictionary/" + slug(w);

  /* ---------- progress store ---------- */
  const DB_KEY = "studygram_v1";
  const db = Object.assign({ scores: {}, known: {}, mistakes: [] }, JSON.parse(localStorage.getItem(DB_KEY) || "{}"));
  const save = () => localStorage.setItem(DB_KEY, JSON.stringify(db));
  const setScore = (key, pct) => { db.scores[key] = Math.max(db.scores[key] || 0, pct); save(); };
  const addMistake = (m) => {
    if (!db.mistakes.some(x => x.q === m.q && x.src === m.src)) { db.mistakes.unshift(m); db.mistakes = db.mistakes.slice(0, 300); save(); }
  };
  const removeMistake = (q) => { db.mistakes = db.mistakes.filter(x => x.q !== q); save(); };

  /* ---------- subjects ---------- */
  const SUBJECTS = [
    { id: "english", en: "English", th: "ภาษาอังกฤษ", icon: "Aa", color: "pink", ready: true },
    { id: "math", en: "Math", th: "คณิตศาสตร์", icon: "∑", color: "blue" },
    { id: "biology", en: "Biology", th: "ชีววิทยา", icon: "🧬", color: "mint" },
    { id: "chemistry", en: "Chemistry", th: "เคมี", icon: "⚗", color: "lilac" },
    { id: "physics", en: "Physics", th: "ฟิสิกส์", icon: "⚛", color: "yellow" },
    { id: "thai", en: "Thai", th: "ภาษาไทย", icon: "ก", color: "peach" },
    { id: "social", en: "Social Study", th: "สังคมศึกษา", icon: "🌏", color: "sky" }
  ];

  const crumbs = (list) => `<nav class="crumbs no-print">${list.map((c, i) => i < list.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span>${esc(c[0])}</span>`).join(" › ")}</nav>`;
  const EN = ["English", "#/english"];
  const title = (t, sub) => `<h1 class="title"><span class="hl">${t}</span></h1>${sub ? `<p class="sub">${sub}</p>` : ""}`;
  const speakBtn = (text, label) => `<button class="icon-btn speak" data-say="${esc(text)}" title="ฟังเสียง">🔊${label ? " " + label : ""}</button>`;
  const printBtn = `<button class="btn ghost no-print" data-print>🖨️ พิมพ์ / บันทึก PDF ลง GoodNotes</button>`;
  const scoreBadge = key => db.scores[key] != null ? `<span class="badge ${db.scores[key] >= 80 ? "good" : ""}">best ${db.scores[key]}%</span>` : "";

  /* ---------- generic quiz engine ---------- */
  function runQuiz(el, questions, key, opts) {
    opts = opts || {};
    let i = 0, right = 0;
    /* shuffle answer options every time so the correct letter is never predictable */
    const qs = (opts.shuffle ? shuffle(questions) : questions.slice()).map(q => {
      const order = shuffle(q.o.map((_, k) => k));
      return Object.assign({}, q, { o: order.map(k => q.o[k]), a: order.indexOf(q.a) });
    });
    function show() {
      if (i >= qs.length) {
        const pct = Math.round(right / qs.length * 100);
        if (key) setScore(key, pct);
        el.innerHTML = `<div class="card result"><h3>ผลคะแนน ${right}/${qs.length} (${pct}%)</h3>
          <p>${pct >= 85 ? "เยี่ยมมาก! 🎉" : pct >= 60 ? "ดีแล้ว ทบทวนข้อที่ผิดอีกนิดนะ 💪" : "ไม่เป็นไร ลองอ่านบทเรียนอีกรอบแล้วทำใหม่ 🌱"}</p>
          <p class="muted">ข้อที่ตอบผิดถูกเก็บไว้ใน <a href="#/english/mistakes">สมุดข้อผิด</a> แล้ว</p>
          <button class="btn" data-again>ทำใหม่อีกครั้ง</button></div>`;
        $("[data-again]", el).onclick = () => { i = 0; right = 0; show(); };
        if (opts.onDone) opts.onDone(pct);
        return;
      }
      const q = qs[i];
      el.innerHTML = `<div class="card quiz">
        <div class="qmeta">ข้อ ${i + 1}/${qs.length}${q.t ? ` · <span class="chip">${esc(q.t)}</span>` : ""}</div>
        <div class="qtext">${esc(q.q)}${q.say ? " " + speakBtn(q.say) : ""}</div>
        <div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${String.fromCharCode(65 + k)}. ${esc(o)}</button>`).join("")}</div>
        <div class="explain"></div></div>`;
      bindSpeak();
      el.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const k = +b.dataset.k;
        el.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); addMistake({ src: opts.src || key || "quiz", q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        $(".explain", el).innerHTML = `<p class="${k === q.a ? "ok" : "no"}">${k === q.a ? "✓ ถูกต้อง" : "✗ ยังไม่ถูก — คำตอบคือ " + esc(q.o[q.a])}</p>${q.e ? `<p class="muted">${esc(q.e)}</p>` : ""}<button class="btn" data-next>${i + 1 < qs.length ? "ข้อต่อไป →" : "ดูผลคะแนน"}</button>`;
        $("[data-next]", el).onclick = () => { i++; show(); };
      });
    }
    show();
  }

  /* ---------- pages ---------- */
  function home() {
    return `<header class="hero"><h1 class="logo">Studygram<span>.</span></h1>
      </header>
      <div class="grid subjects">${SUBJECTS.map(s => `<a class="subject ${s.color} ${s.ready ? "" : "soon"}" href="#/${s.ready ? s.id : "s/" + s.id}">
        <div class="sicon">${s.icon}</div><div><b>${s.en}</b><small>${s.th}</small></div>${s.ready ? "" : '<span class="badge">เร็วๆ นี้</span>'}</a>`).join("")}</div>
      <section class="card tiny no-print"><h3>💾 ข้อมูลความคืบหน้า</h3>
      <p class="muted">คะแนนและคำที่จำแล้วเก็บในเครื่องนี้ (localStorage) — สำรองไฟล์ไว้ย้ายไปอุปกรณ์อื่นได้</p>
      <button class="btn ghost" id="exp">⬇️ ส่งออก (backup)</button> <label class="btn ghost">⬆️ นำเข้า<input type="file" id="imp" accept=".json" hidden></label></section>`;
  }
  function homeAfter() {
    $("#exp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(db)], { type: "application/json" })); a.download = "studygram-backup.json"; a.click(); };
    $("#imp").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { Object.assign(db, JSON.parse(t)); save(); alert("นำเข้าข้อมูลเรียบร้อย"); } catch (_) { alert("ไฟล์ไม่ถูกต้อง"); } }); };
  }

  function soon(id) {
    const s = SUBJECTS.find(x => x.id === id) || { en: id, th: "" };
    return crumbs([["Home", "#/"], [s.en, ""]]) + title(s.en, s.th) + `<div class="card"><p>วิชานี้ยังไม่มีเนื้อหา — โครงสร้างพร้อมแล้ว ส่งเนื้อหา/ชีทมาได้เลยเมื่อพร้อม 📚</p></div>`;
  }

  function english() {
    const secs = [
      ["plan", "🗺️", "Study Plan & CEFR", "แผนการเรียน 8 สัปดาห์ + ระดับ CEFR"],
      ["vocab", "📚", "Vocabulary", "B1–C1 decks + Longman 3000 database"],
      ["grammar", "🧩", "Grammar", "14 บท · 71 หัวข้อย่อย + แบบฝึกหัด"],
      ["reading", "📖", "Reading", "5 บทอ่าน B1–C1 + ทักษะการอ่าน"],
      ["listening", "🎧", "Listening", "บทสนทนา ประกาศ เลคเชอร์ + Dictation"],
      ["speaking", "🎙️", "Speaking", "ออกเสียง role-play พูดยาว — เว็บฟังเสียงเราได้"],
      ["transitions", "🔗", "Transitions (Writing)", "โน้ตคำเชื่อมของเรา (ตรวจแก้แล้ว) + quiz"],
      ["test", "📝", "Mixed Test", "สุ่มข้อสอบรวมทุกพาร์ท"],
      ["mistakes", "📒", "สมุดข้อผิด", `ข้อที่เคยตอบผิด (${db.mistakes.length})`]
    ];
    return crumbs([["Home", "#/"], ["English", ""]]) + title("English") +
      `<div class="grid sections">${secs.map(s => `<a class="section" href="#/english/${s[0]}"><span class="sicon">${s[1]}</span><b>${s[2]}</b><small>${esc(s[3])}</small></a>`).join("")}</div>` +
      settingsBox();
  }

  function settingsBox() {
    const st = Speech.settings();
    return `<section class="card tiny no-print"><h3>🔈 ตั้งค่าเสียง</h3>
      <label>สำเนียง <select id="acc"><option value="en-GB" ${st.accent === "en-GB" ? "selected" : ""}>British (en-GB)</option><option value="en-US" ${st.accent === "en-US" ? "selected" : ""}>American (en-US)</option></select></label>
      <label>ความเร็ว <select id="rate">${[0.7, 0.8, 0.95, 1.1].map(r => `<option value="${r}" ${st.rate == r ? "selected" : ""}>${r}×</option>`).join("")}</select></label>
      ${speakBtn("This is how the voice sounds. Practice makes perfect.", "ทดสอบ")}
      <p class="muted">${Speech.recSupported ? "✓ เบราว์เซอร์นี้ฟังเสียงพูดของเราได้" : "⚠️ เบราว์เซอร์นี้ยังฟังเสียงพูดไม่ได้ — ใช้ Safari (iPad) หรือ Chrome"}</p></section>`;
  }
  function settingsAfter() {
    const a = $("#acc"), r = $("#rate");
    if (a) a.onchange = () => Speech.save({ accent: a.value });
    if (r) r.onchange = () => Speech.save({ rate: +r.value });
  }

  /* ----- plan ----- */
  function plan() {
    const P = window.PLAN;
    return crumbs([["Home", "#/"], EN, ["Study Plan", ""]]) + title("Study Plan & CEFR", P.intro) + printBtn +
      `<section class="card"><h3>⏱️ กิจวัตรประจำวัน (~60 นาที)</h3><table class="tbl">${P.daily.map(d => `<tr><th>${d[0]}</th><td>${esc(d[1])}</td></tr>`).join("")}</table></section>
      <section class="card"><h3>📅 แผน 8 สัปดาห์</h3><table class="tbl">${P.weeks.map(d => `<tr><th>${d[0]}</th><td>${esc(d[1])}</td></tr>`).join("")}</table></section>
      <section class="card"><h3>🎯 ระดับ CEFR (Common European Framework of Reference)</h3><table class="tbl">${window.CEFR.map(c => `<tr><th>${c.lv}<br><small>${c.name}</small></th><td>${esc(c.d)}</td></tr>`).join("")}</table>
      <p class="muted">ระดับคำศัพท์รายคำ: กดลิงก์ Cambridge ที่แต่ละคำ — Cambridge Dictionary แสดงป้าย A1–C2 ของคำ (จาก English Vocabulary Profile)</p></section>
      <section class="card"><h3>✏️ สิ่งที่ปรับจากเอกสารเดิม</h3><ul>${P.changes.map(c => `<li>${esc(c)}</li>`).join("")}</ul></section>`;
  }

  /* ----- vocabulary ----- */
  function vocabHome() {
    const D = window.VOCAB_DECKS;
    return crumbs([["Home", "#/"], EN, ["Vocabulary", ""]]) + title("Vocabulary", "เลือก deck → ดูคำศัพท์ / Flashcards / Quiz") +
      `<div class="grid sections">${D.map(d => {
        const k = d.words.filter(w => db.known[w.w]).length;
        return `<a class="section" href="#/english/vocab/${d.id}"><span class="chip">${d.band}</span><b>${esc(d.title)}</b><small>${esc(d.th)}</small>
          <div class="bar"><i style="width:${Math.round(k / d.words.length * 100)}%"></i></div><small>จำแล้ว ${k}/${d.words.length} ${scoreBadge("vocab-" + d.id)}</small></a>`;
      }).join("")}
      <a class="section" href="#/english/longman"><span class="chip">A1–B2 core</span><b>Longman Communication 3000</b><small>ฐานข้อมูล ${window.LONGMAN3000.length.toLocaleString()} รายการ ค้นหา/กรองได้</small></a>
      <a class="section" href="#/english/vocab/wordform"><span class="chip">B1–B2</span><b>Word Formation</b><small>Prefix / Suffix / Word families + quiz</small></a></div>`;
  }

  function wordCard(w) {
    return `<article class="word ${db.known[w.w] ? "known" : ""}">
      <header><h3>${esc(w.w)} <small>${esc(w.pos)}</small></h3>${speakBtn(w.w)}</header>
      <p class="th">${esc(w.th)}</p><p>${esc(w.def)}</p>
      <p class="ex">“${esc(w.ex)}” ${speakBtn(w.ex)}</p>
      ${w.col && w.col.length ? `<p><b>Collocations:</b> ${w.col.map(esc).join(" · ")}</p>` : ""}
      ${w.fam && w.fam !== "—" ? `<p><b>Word family:</b> ${esc(w.fam)}</p>` : ""}
      ${w.note ? `<p class="note">💡 ${esc(w.note)}</p>` : ""}
      <footer class="no-print"><a href="${cambridge(w.w)}" target="_blank" rel="noopener">Cambridge</a> · <a href="${cambridgeTH(w.w)}" target="_blank" rel="noopener">Cambridge EN–TH</a> · <a href="${longman(w.w)}" target="_blank" rel="noopener">Longman</a>
      <label class="known-toggle"><input type="checkbox" data-known="${esc(w.w)}" ${db.known[w.w] ? "checked" : ""}> จำได้แล้ว</label></footer></article>`;
  }

  function deck(id) {
    const d = window.VOCAB_DECKS.find(x => x.id === id);
    if (!d) return notFound();
    return crumbs([["Home", "#/"], EN, ["Vocabulary", "#/english/vocab"], [d.title, ""]]) + title(d.title, `${esc(d.th)} · ${d.band} · ${d.words.length} คำ`) +
      `<div class="toolbar no-print"><a class="btn" href="#/english/vocab/${id}/flash">🃏 Flashcards</a><a class="btn" href="#/english/vocab/${id}/quiz">📝 Quiz ${scoreBadge("vocab-" + id)}</a>${printBtn}</div>
      <div class="words">${d.words.map(wordCard).join("")}</div>`;
  }
  function bindKnown() {
    document.querySelectorAll("[data-known]").forEach(c => c.onchange = () => {
      if (c.checked) db.known[c.dataset.known] = true; else delete db.known[c.dataset.known]; save();
      const art = c.closest(".word"); if (art) art.classList.toggle("known", c.checked);
    });
  }

  function flash(id) {
    const d = window.VOCAB_DECKS.find(x => x.id === id);
    if (!d) return notFound();
    setTimeout(() => {
      let cards = shuffle(d.words.filter(w => !db.known[w.w])); if (!cards.length) cards = shuffle(d.words);
      let i = 0, flipped = false;
      const box = $("#flash");
      const draw = () => {
        const w = cards[i];
        box.innerHTML = `<div class="flashcard ${flipped ? "flipped" : ""}" id="fc">
          ${!flipped ? `<div class="front"><h2>${esc(w.w)}</h2><small>${esc(w.pos)}</small><p class="muted">แตะเพื่อดูความหมาย</p></div>`
            : `<div class="back"><h3>${esc(w.w)}</h3><p class="th">${esc(w.th)}</p><p>${esc(w.def)}</p><p class="ex">“${esc(w.ex)}”</p></div>`}</div>
          <div class="toolbar"><button class="btn ghost" id="say">🔊 ฟัง</button><button class="btn ghost" id="prev">←</button><span>${i + 1}/${cards.length}</span><button class="btn ghost" id="next">→</button>
          <button class="btn" id="know">✓ จำได้แล้ว</button></div>`;
        $("#fc").onclick = () => { flipped = !flipped; draw(); };
        $("#say").onclick = () => Speech.speak(flipped ? w.ex : w.w);
        $("#prev").onclick = () => { i = (i - 1 + cards.length) % cards.length; flipped = false; draw(); };
        $("#next").onclick = () => { i = (i + 1) % cards.length; flipped = false; draw(); };
        $("#know").onclick = () => { db.known[w.w] = true; save(); i = (i + 1) % cards.length; flipped = false; draw(); };
      };
      draw();
    });
    return crumbs([["Home", "#/"], EN, ["Vocabulary", "#/english/vocab"], [d.title, "#/english/vocab/" + id], ["Flashcards", ""]]) + title("Flashcards", d.title + " — ขึ้นคำที่ยังไม่ได้ติ๊ก 'จำได้แล้ว' ก่อน") + `<div id="flash"></div>`;
  }

  function makeVocabQuiz(words, pool) {
    pool = pool || words;
    const out = [];
    shuffle(words).forEach((w, n) => {
      const others = shuffle(pool.filter(x => x.w !== w.w)).slice(0, 3);
      const type = n % 3;
      if (type === 0) {
        const o = shuffle([w, ...others]);
        out.push({ t: "Meaning", q: `"${w.w}" (${w.pos}) แปลว่าอะไร?`, say: w.w, o: o.map(x => x.th), a: o.indexOf(w), e: `${w.w} = ${w.th} — ${w.ex}` });
      } else if (type === 1) {
        const o = shuffle([w, ...others]);
        out.push({ t: "Definition", q: `Which word matches: "${w.def}"?`, o: o.map(x => x.w), a: o.indexOf(w), e: `${w.w}: ${w.th}` });
      } else {
        const re = new RegExp("\\b" + w.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
        if (re.test(w.ex)) {
          const o = shuffle([w, ...others]);
          out.push({ t: "Fill in the blank", q: w.ex.replace(re, "______"), o: o.map(x => x.w), a: o.indexOf(w), e: w.ex });
        } else {
          const o = shuffle([w, ...others]);
          out.push({ t: "Meaning", q: `"${w.w}" (${w.pos}) แปลว่าอะไร?`, say: w.w, o: o.map(x => x.th), a: o.indexOf(w), e: `${w.w} = ${w.th}` });
        }
      }
    });
    return out;
  }
  function vquiz(id) {
    const d = window.VOCAB_DECKS.find(x => x.id === id);
    if (!d) return notFound();
    setTimeout(() => runQuiz($("#qz"), makeVocabQuiz(d.words).slice(0, 15), "vocab-" + id, { src: "Vocab: " + d.title }));
    return crumbs([["Home", "#/"], EN, ["Vocabulary", "#/english/vocab"], [d.title, "#/english/vocab/" + id], ["Quiz", ""]]) + title("Vocabulary Quiz", d.title + " · สุ่ม 15 ข้อ (ความหมาย / นิยาม / เติมคำ)") + `<div id="qz"></div>`;
  }

  /* ----- word formation ----- */
  const WORDFORM = {
    rows: [
      ["un- / in- / im- / il- / ir- / dis-", "ไม่, ตรงข้าม", "unhappy, inaccurate, impossible, illegal, irrelevant, disagree"],
      ["mis-", "ผิด", "misunderstand, misuse"],
      ["re-", "อีกครั้ง", "rewrite, rebuild"],
      ["pre- / post-", "ก่อน / หลัง", "preview, postgraduate"],
      ["over- / under-", "มากเกินไป / น้อยเกินไป", "overweight, underestimate"],
      ["-tion / -sion / -ment / -ness / -ity / -ance / -ence", "→ คำนาม", "development, awareness, ability, importance, difference"],
      ["-er / -or / -ist / -ian", "→ คำนาม (คน)", "researcher, doctor, scientist, physician"],
      ["-ful / -less / -ous / -ive / -al / -able / -ible", "→ คุณศัพท์", "careful, useless, dangerous, active, medical, reliable, visible"],
      ["-ise / -ize / -ify / -en", "→ กริยา", "prioritise, clarify, strengthen"],
      ["-ly", "→ กริยาวิเศษณ์", "carefully, rapidly"]
    ],
    families: [["care", "care (n/v)", "careful / careless", "carefully"], ["act", "action, activity", "active", "actively"], ["develop", "development", "developed / developing", "—"], ["succeed", "success", "successful", "successfully"], ["analyse", "analysis (pl. analyses)", "analytical", "analytically"], ["diagnose", "diagnosis (pl. diagnoses)", "diagnostic", "—"]],
    quiz: [
      { q: "The ______ of the new drug was tested on 500 patients. (EFFECTIVE)", o: ["effective", "effectiveness", "effectively", "effect"], a: 1, e: "หลัง The ... of ต้องเป็นคำนาม → effectiveness" },
      { q: "It is ______ to drive without a licence. (LEGAL)", o: ["unlegal", "illegal", "inlegal", "dislegal"], a: 1, e: "คำที่ขึ้นต้นด้วย l ใช้ il- → illegal" },
      { q: "She answered the question very ______. (CONFIDENT)", o: ["confident", "confidence", "confidently", "confide"], a: 2, e: "ขยายกริยา answered → adverb" },
      { q: "His argument was completely ______ to the topic. (RELEVANT)", o: ["unrelevant", "irrelevant", "inrelevant", "disrelevant"], a: 1, e: "คำที่ขึ้นต้นด้วย r ใช้ ir- → irrelevant" },
      { q: "Many people ______ how much sugar they eat. (ESTIMATE — คิดว่าน้อยกว่าความจริง)", o: ["overestimate", "underestimate", "misestimate", "reestimate"], a: 1, e: "under- = น้อยเกินไป" },
      { q: "The doctor made a quick ______ of the problem. (DIAGNOSE)", o: ["diagnose", "diagnostic", "diagnosis", "diagnosed"], a: 2, e: "หลัง a quick ต้องเป็นคำนาม → diagnosis" },
      { q: "Smoking is ______ to your health. (HARM)", o: ["harmful", "harmless", "harming", "harmed"], a: 0, e: "เป็นอันตราย → harmful (harmless = ไม่เป็นอันตราย)" },
      { q: "We need to ______ our efforts to reduce pollution. (STRONG)", o: ["strong", "strength", "strengthen", "strongly"], a: 2, e: "ต้องการกริยาหลัง to → strengthen" }
    ]
  };
  function wordform() {
    setTimeout(() => runQuiz($("#qz"), WORDFORM.quiz, "wordform", { src: "Word Formation" }));
    return crumbs([["Home", "#/"], EN, ["Vocabulary", "#/english/vocab"], ["Word Formation", ""]]) + title("Word Formation", "การสร้างคำด้วย prefix / suffix") + printBtn +
      `<section class="card"><table class="tbl"><tr><th>Affix</th><th>ความหมาย/หน้าที่</th><th>ตัวอย่าง</th></tr>${WORDFORM.rows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table>
      <p class="note">💡 il- ใช้หน้าคำขึ้นต้นด้วย l, ir- หน้า r, im- หน้า m/p/b (ส่วนใหญ่) — แต่มีข้อยกเว้น เช็กพจนานุกรมเสมอ</p></section>
      <section class="card"><h3>Word families</h3><table class="tbl"><tr><th>Verb</th><th>Noun</th><th>Adjective</th><th>Adverb</th></tr>${WORDFORM.families.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></section>
      <h2 class="h2 no-print">📝 Quiz ${scoreBadge("wordform")}</h2><div id="qz" class="no-print"></div>`;
  }

  /* ----- Longman database ----- */
  function longmanPage() {
    setTimeout(() => {
      const L = window.LONGMAN3000;
      const st = { q: "", band: "", pos: "", show: "all", page: 0 };
      const per = 50;
      const draw = () => {
        const q = st.q.toLowerCase().trim();
        const rows = L.filter(([w, p, f]) => (!q || w.toLowerCase().includes(q)) && (!st.band || f.includes(st.band)) && (!st.pos || p.split(/[ ,]+/).includes(st.pos))
          && (st.show === "all" || (st.show === "known" ? db.known[w] : !db.known[w])));
        const pages = Math.max(1, Math.ceil(rows.length / per)); st.page = Math.min(st.page, pages - 1);
        const slice = rows.slice(st.page * per, st.page * per + per);
        $("#lmcount").textContent = `${rows.length.toLocaleString()} รายการ · หน้า ${st.page + 1}/${pages}`;
        $("#lmrows").innerHTML = slice.map(([w, p, f]) => `<tr class="${db.known[w] ? "known" : ""}"><td><b>${esc(w)}</b></td><td>${esc(p)}</td><td>${f.map(x => `<span class="freq ${x[0]}">${x}</span>`).join(" ")}</td>
          <td class="no-print">${speakBtn(w)} <a href="${cambridge(w)}" target="_blank" rel="noopener">Camb.</a> <a href="${longman(w)}" target="_blank" rel="noopener">LDOCE</a></td>
          <td class="no-print"><input type="checkbox" data-known="${esc(w)}" ${db.known[w] ? "checked" : ""}></td></tr>`).join("");
        bindKnown(); bindSpeak();
      };
      $("#lmq").oninput = e => { st.q = e.target.value; st.page = 0; draw(); };
      $("#lmband").onchange = e => { st.band = e.target.value; st.page = 0; draw(); };
      $("#lmpos").onchange = e => { st.pos = e.target.value; st.page = 0; draw(); };
      $("#lmshow").onchange = e => { st.show = e.target.value; st.page = 0; draw(); };
      $("#lmprev").onclick = () => { st.page = Math.max(0, st.page - 1); draw(); };
      $("#lmnext").onclick = () => { st.page++; draw(); };
      draw();
    });
    const opt = (v, t) => `<option value="${v}">${t}</option>`;
    return crumbs([["Home", "#/"], EN, ["Vocabulary", "#/english/vocab"], ["Longman 3000", ""]]) +
      title("Longman Communication 3000", "คำที่ใช้บ่อยที่สุด 3000 คำทั้งในภาษาพูดและเขียน (ครอบคลุม ~86% ของภาษาอังกฤษตามข้อมูล Longman)") +
      `<section class="card tiny"><p><span class="freq S">S1</span>/<span class="freq S">S2</span>/<span class="freq S">S3</span> = อยู่ใน 1000 / 2000 / 3000 คำที่ใช้บ่อยที่สุดใน <b>ภาษาพูด</b> · <span class="freq W">W1</span>/<span class="freq W">W2</span>/<span class="freq W">W3</span> = ใน <b>ภาษาเขียน</b></p>
      <p class="muted">หมายเหตุ: ลิสต์นี้บอก "ความถี่" ไม่ได้บอกระดับ CEFR — คำที่เป็น W1/S1 ส่วนใหญ่เป็นคำพื้นฐาน ส่วน W3/S3 มักเป็นคำระดับกลาง-สูง</p></section>
      <div class="toolbar filters no-print"><input id="lmq" placeholder="🔍 ค้นหาคำ..." autocomplete="off">
      <select id="lmband">${opt("", "ทุกความถี่")}${["S1", "S2", "S3", "W1", "W2", "W3"].map(x => opt(x, x)).join("")}</select>
      <select id="lmpos">${opt("", "ทุกชนิดคำ")}${[["n", "noun"], ["v", "verb"], ["adj", "adjective"], ["adv", "adverb"], ["prep", "preposition"], ["conj", "conjunction"], ["pron", "pronoun"]].map(x => opt(x[0], x[1])).join("")}</select>
      <select id="lmshow">${opt("all", "ทั้งหมด")}${opt("unknown", "ยังไม่จำ")}${opt("known", "จำแล้ว")}</select></div>
      <p class="muted" id="lmcount"></p>
      <table class="tbl db"><thead><tr><th>Word</th><th>POS</th><th>Freq.</th><th class="no-print">ฟัง / พจนานุกรม</th><th class="no-print">จำแล้ว</th></tr></thead><tbody id="lmrows"></tbody></table>
      <div class="toolbar no-print"><button class="btn ghost" id="lmprev">← ก่อนหน้า</button><button class="btn ghost" id="lmnext">ถัดไป →</button></div>`;
  }

  /* ----- transitions ----- */
  function transitions() {
    const T = window.TRANSITIONS;
    const label = { argue: "Transitions (−) “argue”", support: "Transitions (+) “support”", order: "Transitions “Order / Other”", time: "Transitions “Time”" };
    const groups = ["argue", "support", "order", "time"].map(t => `<section class="card"><h2 class="h2"><span class="hl">${label[t]}</span></h2><div class="tgrid">${T.groups.filter(g => g.type === t).map(g => `
      <div class="tgroup"><span class="mint">${esc(g.th)}</span><ul>${g.items.map(i => `<li>${esc(i)} ${speakBtn(i.replace(/\(.*?\)|\+.*$/g, ""))}</li>`).join("")}</ul>${g.note ? `<p class="note">💡 ${esc(g.note)}</p>` : ""}</div>`).join("")}</div></section>`).join("");
    setTimeout(() => runQuiz($("#qz"), T.quiz, "transitions", { shuffle: true, src: "Transitions" }));
    return crumbs([["Home", "#/"], EN, ["Transitions", ""]]) + title("Transitions / Linking Words", "จากโน้ตของเรา — ตรวจแก้และเพิ่มคำอธิบายการใช้แล้ว") + printBtn +
      `<section class="card fixes"><h3>✏️ สิ่งที่แก้จากโน้ตเดิม</h3><table class="tbl"><tr><th>เดิม</th><th>แก้เป็น</th><th>เหตุผล</th></tr>${T.fixes.map(f => `<tr><td>${esc(f.from)}</td><td><b>${esc(f.to)}</b></td><td>${esc(f.why)}</td></tr>`).join("")}</table></section>` +
      groups + `<h2 class="h2 no-print">📝 Quiz ${scoreBadge("transitions")}</h2><div id="qz" class="no-print"></div>`;
  }

  /* ----- grammar ----- */
  /* compact quiz rows [q, [correct, ...wrong], explanation] → engine format */
  const toQ = r => Array.isArray(r) ? { q: r[0], o: r[1], a: 0, e: r[2] } : r;
  const subsOf = id => (window.GRAMMAR_SUBS && window.GRAMMAR_SUBS[id]) || [];
  const subDone = (id, subs) => subs.filter(s => db.scores["gsub-" + id + "-" + s.id] != null).length;

  function grammarHome() {
    return crumbs([["Home", "#/"], EN, ["Grammar", ""]]) + title("Grammar", "แต่ละบทแยกเป็นหัวข้อย่อย — อ่านทีละหัวข้อแล้วทำแบบฝึกหัดย่อย") +
      `<div class="grid sections">${window.GRAMMAR.map((g, n) => { const subs = subsOf(g.id); return `<a class="section" href="#/english/grammar/${g.id}"><span class="chip">${g.level}</span><b>${n + 1}. ${esc(g.title)}</b><small>${esc(g.th)}</small>
        ${subs.length ? `<div class="bar"><i style="width:${Math.round(subDone(g.id, subs) / subs.length * 100)}%"></i></div><small>หัวข้อย่อย ${subDone(g.id, subs)}/${subs.length} ${scoreBadge("grammar-" + g.id)}</small>` : `<small>${scoreBadge("grammar-" + g.id)}</small>`}</a>`; }).join("")}</div>`;
  }
  function grammarTopic(id) {
    const g = window.GRAMMAR.find(x => x.id === id);
    if (!g) return notFound();
    const subs = subsOf(id);
    setTimeout(() => runQuiz($("#qz"), g.quiz, "grammar-" + id, { src: "Grammar: " + g.title }));
    return crumbs([["Home", "#/"], EN, ["Grammar", "#/english/grammar"], [g.title, ""]]) + title(g.title, g.th + " · " + g.level) +
      (subs.length ? `<h2 class="h2">📚 หัวข้อย่อย (เรียนตามลำดับ)</h2><div class="sublist">${subs.map((s, n) => `<a class="subitem" href="#/english/grammar/${id}/${s.id}"><span class="num">${n + 1}</span><span>${esc(s.title)}</span>${scoreBadge("gsub-" + id + "-" + s.id)}</a>`).join("")}</div>` : "") +
      `<details class="card lesson"${subs.length ? "" : " open"}><summary><b>📄 สรุปภาพรวมทั้งบท</b> ${subs.length ? "(ไว้ทบทวนหลังเรียนครบ)" : ""}</summary>${g.html}</details>` + printBtn +
      `<h2 class="h2 no-print">📝 ข้อสอบรวมท้ายบท ${scoreBadge("grammar-" + id)}</h2><div id="qz" class="no-print"></div>`;
  }
  function grammarSub(id, sid) {
    const g = window.GRAMMAR.find(x => x.id === id);
    const subs = subsOf(id); const i = subs.findIndex(s => s.id === sid);
    if (!g || i < 0) return notFound();
    const s = subs[i], key = "gsub-" + id + "-" + sid;
    setTimeout(() => runQuiz($("#qz"), s.quiz.map(toQ), key, { src: g.title + " › " + s.title }));
    const prev = subs[i - 1], next = subs[i + 1];
    const nav = `<div class="toolbar subnav no-print">${prev ? `<a class="btn ghost" href="#/english/grammar/${id}/${prev.id}">← ${esc(prev.title)}</a>` : `<a class="btn ghost" href="#/english/grammar/${id}">← กลับหน้าบท</a>`}
      ${next ? `<a class="btn" href="#/english/grammar/${id}/${next.id}">${esc(next.title)} →</a>` : `<a class="btn" href="#/english/grammar/${id}">ทำข้อสอบรวมท้ายบท →</a>`}</div>`;
    return crumbs([["Home", "#/"], EN, ["Grammar", "#/english/grammar"], [g.title, "#/english/grammar/" + id], [s.title, ""]]) +
      title(s.title, `${esc(g.title)} · หัวข้อย่อย ${i + 1}/${subs.length}`) + printBtn +
      `<section class="card lesson">${s.html}</section><h2 class="h2 no-print">✏️ แบบฝึกหัด ${scoreBadge(key)}</h2><div id="qz" class="no-print"></div>` + nav;
  }

  /* ----- reading ----- */
  function readingHome() {
    return crumbs([["Home", "#/"], EN, ["Reading", ""]]) + title("Reading", "ทักษะที่ต้องรู้ + บทอ่านพร้อมข้อสอบ") + printBtn +
      `<section class="card"><h3>🧠 Reading Skills</h3><table class="tbl">${window.READING_SKILLS.map(r => `<tr><th>${r[0]}</th><td>${esc(r[1])}</td></tr>`).join("")}</table></section>
      <div class="grid sections">${window.READING.map(r => `<a class="section" href="#/english/reading/${r.id}"><span class="chip">${r.level}</span><b>${esc(r.title)}</b><small>${esc(r.type)} ${scoreBadge("reading-" + r.id)}</small></a>`).join("")}</div>`;
  }
  function readingPassage(id) {
    const r = window.READING.find(x => x.id === id);
    if (!r) return notFound();
    setTimeout(() => runQuiz($("#qz"), r.qs, "reading-" + id, { src: "Reading: " + r.title }));
    return crumbs([["Home", "#/"], EN, ["Reading", "#/english/reading"], [r.title, ""]]) + title(r.title, `${r.type} · ${r.level}`) + printBtn +
      `<section class="card passage">${r.paras.map((p, n) => `<p><sup>${n + 1}</sup> ${esc(p)}</p>`).join("")}
      <p class="no-print">${speakBtn(r.paras.join(" "), "ฟังทั้งบท")} <button class="icon-btn" data-stop>⏹</button></p></section>
      <h2 class="h2 no-print">📝 คำถาม ${scoreBadge("reading-" + id)}</h2><div id="qz" class="no-print"></div>`;
  }

  /* ----- listening ----- */
  function listeningHome() {
    return crumbs([["Home", "#/"], EN, ["Listening", ""]]) + title("Listening", "ฟังรอบแรกโดยไม่ดู script → ตอบคำถาม → ค่อยเปิด script") +
      `<div class="grid sections">${window.LISTENING.map(l => `<a class="section" href="#/english/listening/${l.id}"><span class="chip">${l.level}</span><b>${esc(l.title)}</b><small>${esc(l.type)} · ${esc(l.skill)} ${scoreBadge("listen-" + l.id)}</small></a>`).join("")}
      <a class="section" href="#/english/listening/dictation"><span class="chip">B1–B2</span><b>✍️ Dictation</b><small>ฟังแล้วพิมพ์ตาม — เช็กคำต่อคำ ${scoreBadge("dictation")}</small></a></div>` + settingsBox();
  }
  function listeningItem(id) {
    const l = window.LISTENING.find(x => x.id === id);
    if (!l) return notFound();
    setTimeout(() => {
      $("#play").onclick = () => Speech.speakLines(l.lines);
      $("#slow").onclick = () => { const st = Speech.settings(); Speech.save({ rate: 0.75 }); Speech.speakLines(l.lines, () => Speech.save({ rate: st.rate })); };
      $("#script").onclick = () => $("#tx").classList.toggle("hidden");
      runQuiz($("#qz"), l.qs, "listen-" + id, { src: "Listening: " + l.title });
    });
    return crumbs([["Home", "#/"], EN, ["Listening", "#/english/listening"], [l.title, ""]]) + title(l.title, `${l.type} · ${l.level} · ${l.skill}`) +
      `<div class="toolbar"><button class="btn" id="play">▶️ เล่นเสียง</button><button class="btn ghost" id="slow">🐢 ช้า</button><button class="btn ghost" data-stop>⏹ หยุด</button><button class="btn ghost" id="script">📄 แสดง/ซ่อน script</button></div>
      <section class="card hidden" id="tx">${l.lines.map(([s, t]) => `<p><b>${l.lines.length > 1 && new Set(l.lines.map(x => x[0])).size > 1 ? (s === "A" ? "A:" : "B:") : ""}</b> ${esc(t)} ${speakBtn(t)}</p>`).join("")}</section>
      <p class="muted">เสียงอ่านมาจากเสียงสังเคราะห์ของอุปกรณ์ (iPad/คอม) — ใน Safari เลือกเสียงที่เป็นธรรมชาติกว่าได้ที่ Settings › Accessibility › Spoken Content › Voices</p>
      <div id="qz"></div>`;
  }
  function dictation() {
    setTimeout(() => {
      const items = shuffle(window.DICTATION).slice(0, 6);
      let i = 0, total = 0;
      const box = $("#dict");
      const draw = () => {
        if (i >= items.length) { const pct = Math.round(total / items.length); setScore("dictation", pct); box.innerHTML = `<div class="card result"><h3>ความแม่นยำเฉลี่ย ${pct}%</h3><button class="btn" onclick="location.reload()">ทำชุดใหม่</button></div>`; return; }
        box.innerHTML = `<div class="card"><div class="qmeta">ประโยค ${i + 1}/${items.length}</div>
          <div class="toolbar"><button class="btn" id="d-play">▶️ ฟัง</button><button class="btn ghost" id="d-slow">🐢 ช้า</button></div>
          <textarea id="d-in" rows="2" placeholder="พิมพ์สิ่งที่ได้ยิน..." autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
          <button class="btn" id="d-check">ตรวจ</button><div id="d-res"></div></div>`;
        $("#d-play").onclick = () => Speech.speak(items[i]);
        $("#d-slow").onclick = () => Speech.speak(items[i], { rate: 0.7 });
        $("#d-check").onclick = () => {
          const r = Speech.compare(items[i], $("#d-in").value);
          const pct = Math.round(r.score * 100); total += pct;
          $("#d-res").innerHTML = `<p class="marks">${r.marks.map(m => `<span class="${m.ok ? "ok" : "no"}">${esc(m.w)}</span>`).join(" ")}</p>
            <p>เฉลย: <b>${esc(items[i])}</b> — ${pct}%</p><button class="btn" id="d-next">ต่อไป →</button>`;
          if (pct < 100) addMistake({ src: "Dictation", q: "Dictation: " + items[i], o: [items[i]], a: 0, e: "คำสีแดง = พิมพ์ผิด/ตกหล่น" });
          $("#d-check").disabled = true;
          $("#d-next").onclick = () => { i++; draw(); };
        };
      };
      draw();
    });
    return crumbs([["Home", "#/"], EN, ["Listening", "#/english/listening"], ["Dictation", ""]]) + title("Dictation", "ฟังแล้วพิมพ์ตาม — ตัวพิมพ์เล็ก/ใหญ่และเครื่องหมายวรรคตอนไม่นับ") + `<div id="dict"></div>`;
  }

  /* ----- speaking ----- */
  function speakingHome() {
    return crumbs([["Home", "#/"], EN, ["Speaking", ""]]) + title("Speaking", "กด 🔊 ฟังต้นแบบ → กด 🎙️ พูดตาม → เว็บจะแสดงคำที่ได้ยินและให้คะแนน") +
      (Speech.recSupported ? "" : `<div class="card warn">⚠️ เบราว์เซอร์นี้ยังใช้ไมโครโฟนตรวจการพูดไม่ได้ — บน iPad ให้เปิดด้วย <b>Safari</b> และเปิด Settings › Siri › Dictation (หรือใช้ Chrome บนคอม)</div>`) +
      `<h2 class="h2">🗣️ Pronunciation (Shadowing)</h2><div class="grid sections">${window.PRONUNCIATION.map(p => `<a class="section" href="#/english/speaking/pron/${p.id}"><b>${esc(p.title)}</b><small>${esc(p.tip.slice(0, 70))}…</small></a>`).join("")}</div>
      <h2 class="h2">💬 Role-play</h2><div class="grid sections">${window.ROLEPLAYS.map(r => `<a class="section" href="#/english/speaking/role/${r.id}"><b>${esc(r.title)}</b><small>${r.turns.length} turns</small></a>`).join("")}</div>
      <h2 class="h2">🎤 อื่นๆ</h2><div class="grid sections">
      <a class="section" href="#/english/speaking/talk"><b>⏱️ Long turn (1 นาที)</b><small>พูดยาวแบบข้อสอบ — นับคำ, ความเร็ว, คำเชื่อมและคำศัพท์ B2 ที่ใช้</small></a>
      <a class="section" href="#/english/speaking/phrases"><b>📋 Useful phrases</b><small>วลีตามหน้าที่ภาษา 10 หมวด</small></a>
      <a class="section" href="#/english/speaking/quiz"><b>📝 Speaking quiz</b><small>Word stress + การตอบโต้ที่เหมาะสม ${scoreBadge("speak-quiz")}</small></a></div>` + settingsBox();
  }

  /* one "say it" practice row */
  function practiceRow(target, idx) {
    return `<div class="card prac" data-target="${esc(target)}"><p class="target">${esc(target)}</p>
      <div class="toolbar">${speakBtn(target, "ฟัง")}<button class="btn rec" data-rec="${idx}">🎙️ พูด</button></div><div class="recres"></div></div>`;
  }
  function bindPractice(root, onScore) {
    root.querySelectorAll("[data-rec]").forEach(b => b.onclick = () => {
      const card = b.closest(".prac"); const target = card.dataset.target; const out = $(".recres", card);
      Speech.stop();
      b.classList.add("on"); b.textContent = "🔴 กำลังฟัง...";
      Speech.listen(alts => {
        b.classList.remove("on"); b.textContent = "🎙️ พูดอีกครั้ง";
        let best = null, bestT = "";
        alts.forEach(t => { const r = Speech.compare(target, t); if (!best || r.score > best.score) { best = r; bestT = t; } });
        const pct = Math.round(best.score * 100);
        out.innerHTML = `<p class="marks">${best.marks.map(m => `<span class="${m.ok ? "ok" : "no"}">${esc(m.w)}</span>`).join(" ")}</p>
          <p>เว็บได้ยินว่า: “<i>${esc(bestT)}</i>” → <b class="${pct >= 85 ? "ok" : pct >= 60 ? "" : "no"}">${pct}%</b> ${pct >= 85 ? "เยี่ยม!" : "คำสีแดงลองฟังต้นแบบแล้วพูดใหม่"}</p>`;
        if (onScore) onScore(pct, bestT, card);
      }, msg => { b.classList.remove("on"); b.textContent = "🎙️ พูด"; out.innerHTML = `<p class="no">${esc(msg)}</p>`; });
    });
  }
  function pron(id) {
    const p = window.PRONUNCIATION.find(x => x.id === id);
    if (!p) return notFound();
    setTimeout(() => bindPractice(app));
    return crumbs([["Home", "#/"], EN, ["Speaking", "#/english/speaking"], [p.title, ""]]) + title(p.title, "") +
      `<div class="card note">💡 ${esc(p.tip)}${p.note ? "<br>" + esc(p.note) : ""}</div>${p.items.map(practiceRow).join("")}
      <p class="muted">หมายเหตุ: ระบบรู้จำเสียงจะ "เดาคำ" จากเสียงที่ได้ยิน คะแนนจึงสะท้อนความชัดโดยรวม ไม่ใช่การวัดเสียงทีละหน่วยแบบครูสอนออกเสียง — ใช้คู่กับการฟังต้นแบบและอัดเสียงตัวเองเทียบ</p>`;
  }
  function roleplay(id) {
    const r = window.ROLEPLAYS.find(x => x.id === id);
    if (!r) return notFound();
    setTimeout(() => {
      let t = 0;
      const box = $("#rp");
      const draw = () => {
        if (t >= r.turns.length) { box.insertAdjacentHTML("beforeend", `<div class="card result"><h3>จบบทสนทนา 🎉</h3><button class="btn" onclick="location.reload()">เล่นใหม่</button></div>`); return; }
        const turn = r.turns[t];
        box.insertAdjacentHTML("beforeend", `<div class="bubble them">🧑‍🏫 ${esc(turn.say)} ${speakBtn(turn.say)}</div>
          <div class="card you" id="turn${t}"><p class="muted">ตาเราพูด — ตอบเองหรือพูดตามตัวอย่างก็ได้</p>
          <details><summary>ดูตัวอย่างคำตอบ</summary><p>${esc(turn.sample)} ${speakBtn(turn.sample)}</p></details>
          <div class="toolbar"><button class="btn rec">🎙️ ตอบ</button><button class="btn ghost skip">ข้าม →</button></div><div class="recres"></div></div>`);
        bindSpeak();
        Speech.speak(turn.say);
        const card = $("#turn" + t);
        $(".skip", card).onclick = () => { t++; draw(); };
        $(".rec", card).onclick = () => {
          const b = $(".rec", card); b.textContent = "🔴 กำลังฟัง..."; b.classList.add("on");
          Speech.listen(alts => {
            b.textContent = "🎙️ ตอบใหม่"; b.classList.remove("on");
            const said = alts[0] || ""; const low = " " + said.toLowerCase() + " ";
            const hit = turn.keys.filter(k => low.includes(k));
            const sim = Math.round(Speech.compare(turn.sample, said).score * 100);
            $(".recres", card).innerHTML = `<p>เว็บได้ยินว่า: “<i>${esc(said)}</i>”</p>
              <p>${hit.length ? `<span class="ok">✓ ใช้สำนวนที่เหมาะสม: ${hit.map(esc).join(", ")}</span>` : `<span class="no">ลองใช้สำนวนเช่น: ${turn.keys.slice(0, 3).map(esc).join(" / ")}</span>`} · ใกล้เคียงตัวอย่าง ${sim}%</p>
              <button class="btn next">ต่อไป →</button>`;
            $(".next", card).onclick = () => { $(".next", card).remove(); t++; draw(); };
          }, msg => { b.textContent = "🎙️ ตอบ"; b.classList.remove("on"); $(".recres", card).innerHTML = `<p class="no">${esc(msg)}</p>`; });
        };
      };
      draw();
    });
    return crumbs([["Home", "#/"], EN, ["Speaking", "#/english/speaking"], [r.title, ""]]) + title(r.title, "Role-play: ฟังอีกฝ่าย แล้วพูดตอบ") + `<div id="rp" class="chat"></div>`;
  }
  function phrases() {
    return crumbs([["Home", "#/"], EN, ["Speaking", "#/english/speaking"], ["Useful phrases", ""]]) + title("Useful Phrases", "วลีตามหน้าที่ภาษา (จากหัวข้อ Speaking ในเอกสาร)") + printBtn +
      `<div class="grid two">${window.FUNCTIONS.map(f => `<section class="card"><h3>${esc(f.f)}</h3><span class="mint">${esc(f.th)}</span><ul>${f.p.map(p => `<li>${esc(p)} ${speakBtn(p.replace(/\(.*?\)/g, ""))}</li>`).join("")}</ul></section>`).join("")}</div>`;
  }
  function talk() {
    setTimeout(() => {
      const P = window.SPEAK_PROMPTS;
      let pi = Math.floor(Math.random() * P.length), rec = null, timer = null, finalText = "", running = false, sec = 60;
      const linkers = [...new Set(window.TRANSITIONS.groups.flatMap(g => g.items).flatMap(s => s.split("/")).map(s => s.replace(/\(.*?\)|\+.*$/g, "").trim().toLowerCase()).filter(s => s.length > 2))];
      const vocab = window.VOCAB_DECKS.flatMap(d => d.words.map(w => w.w.toLowerCase()));
      const setPrompt = () => { $("#prompt").innerHTML = `<span class="chip">${P[pi].lv}</span> ${esc(P[pi].t)} ${speakBtn(P[pi].t)}`; bindSpeak(); };
      setPrompt();
      $("#newp").onclick = () => { pi = (pi + 1) % P.length; setPrompt(); };
      const analyse = () => {
        const words = Speech.words(finalText); const low = " " + words.join(" ") + " ";
        const usedL = linkers.filter(l => low.includes(" " + l + " "));
        const usedV = vocab.filter(v => low.includes(" " + v + " ") || low.includes(" " + v + "s ") || low.includes(" " + v + "d ") || low.includes(" " + v + "ed "));
        const spent = 60 - sec || 1;
        $("#an").innerHTML = `<div class="card"><h3>สรุปผล</h3><p>${esc(finalText) || "<i>(ไม่ได้ยินเสียง)</i>"}</p>
          <table class="tbl"><tr><th>จำนวนคำ</th><td>${words.length} คำ (${Math.round(words.length / spent * 60)} คำ/นาที — การพูดทั่วไปราว 100–150)</td></tr>
          <tr><th>คำเชื่อมที่ใช้</th><td>${usedL.length ? usedL.map(esc).join(", ") : "— ลองใช้ Firstly, However, For example, In conclusion"}</td></tr>
          <tr><th>คำศัพท์จาก decks</th><td>${usedV.length ? usedV.map(esc).join(", ") : "— ลองใส่คำจาก Vocabulary decks"}</td></tr></table>
          <p class="muted">เคล็ดลับ: โครงสร้าง 1 นาที = ตอบตรงคำถาม → เหตุผล 2 ข้อ + ตัวอย่าง → สรุป</p></div>`;
      };
      const stop = () => { running = false; clearInterval(timer); if (rec) try { rec.stop(); } catch (_) { } $("#go").textContent = "🎙️ เริ่มพูด (60 วินาที)"; analyse(); };
      const startRec = () => {
        rec = Speech.listen(null, msg => { $("#live").innerHTML = `<span class="no">${esc(msg)}</span>`; }, {
          continuous: true, interim: true,
          onResult: e => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) finalText += " " + e.results[i][0].transcript; else interim += e.results[i][0].transcript; } $("#live").textContent = finalText + " " + interim; },
          onend: () => { if (running) startRec(); }
        });
      };
      $("#go").onclick = () => {
        if (running) { stop(); return; }
        if (!Speech.recSupported) { alert("เบราว์เซอร์นี้ไม่รองรับการฟังเสียง"); return; }
        finalText = ""; sec = 60; running = true; $("#an").innerHTML = ""; $("#go").textContent = "⏹ หยุด";
        startRec();
        timer = setInterval(() => { sec--; $("#clock").textContent = sec + "s"; if (sec <= 0) stop(); }, 1000);
      };
    });
    return crumbs([["Home", "#/"], EN, ["Speaking", "#/english/speaking"], ["Long turn", ""]]) + title("Long Turn — 1 Minute", "อ่านโจทย์ คิด 15 วินาที แล้วพูดต่อเนื่อง 1 นาที") +
      `<div class="card"><p id="prompt"></p><button class="btn ghost" id="newp">🔄 เปลี่ยนหัวข้อ</button></div>
      <div class="toolbar"><button class="btn rec" id="go">🎙️ เริ่มพูด (60 วินาที)</button><span id="clock" class="clock">60s</span></div>
      <div class="card live" id="live"></div><div id="an"></div>`;
  }
  function speakQuiz() {
    setTimeout(() => runQuiz($("#qz"), window.SPEAK_QUIZ, "speak-quiz", { shuffle: true, src: "Speaking quiz" }));
    return crumbs([["Home", "#/"], EN, ["Speaking", "#/english/speaking"], ["Quiz", ""]]) + title("Speaking Quiz", "Word stress + เลือกคำตอบที่เหมาะกับสถานการณ์") + `<div id="qz"></div>`;
  }

  /* ----- mixed test & mistakes ----- */
  function test() {
    setTimeout(() => {
      const pool = [
        ...window.GRAMMAR.flatMap(g => g.quiz.map(q => Object.assign({ t: "Grammar" }, q))),
        ...Object.values(window.GRAMMAR_SUBS || {}).flat().flatMap(s => s.quiz.map(r => Object.assign({ t: "Grammar" }, toQ(r)))),
        ...window.TRANSITIONS.quiz.map(q => Object.assign({ t: "Transitions" }, q)),
        ...window.SPEAK_QUIZ.map(q => Object.assign({ t: "Speaking" }, q)),
        ...makeVocabQuiz(window.VOCAB_DECKS.flatMap(d => d.words)).map(q => Object.assign(q, { t: "Vocabulary" }))
      ];
      const r = window.READING[Math.floor(Math.random() * window.READING.length)];
      $("#rp").innerHTML = `<details class="card"><summary><b>📖 บทอ่านสำหรับส่วน Reading: ${esc(r.title)}</b> (แตะเพื่อเปิด)</summary>${r.paras.map((p, n) => `<p><sup>${n + 1}</sup> ${esc(p)}</p>`).join("")}</details>`;
      const qs = [...shuffle(pool).slice(0, 25), ...r.qs.map(q => Object.assign({}, q, { t: "Reading: " + q.t }))];
      runQuiz($("#qz"), qs, "mixed-test", { src: "Mixed Test" });
    });
    return crumbs([["Home", "#/"], EN, ["Mixed Test", ""]]) + title("Mixed Test", `25 ข้อสุ่ม (Grammar/Vocab/Transitions/Speaking) + 1 บทอ่าน ${scoreBadge("mixed-test")}`) + `<div id="rp"></div><div id="qz"></div>`;
  }
  function mistakes() {
    setTimeout(() => {
      document.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { removeMistake(b.dataset.del); route(); });
      const btn = $("#retry"); if (btn) btn.onclick = () => runQuiz($("#qz"), db.mistakes.filter(m => m.o.length > 1).slice(0, 20), null, { shuffle: true, src: "Retry" });
    });
    return crumbs([["Home", "#/"], EN, ["สมุดข้อผิด", ""]]) + title("สมุดข้อผิด (Mistakes)", "ทบทวนข้อที่เคยผิด — ลบออกเมื่อเข้าใจแล้ว") + printBtn +
      (db.mistakes.length ? `<button class="btn no-print" id="retry">🔁 ทำข้อผิดซ้ำ (สูงสุด 20 ข้อ)</button><div id="qz" class="no-print"></div>` +
        db.mistakes.map(m => `<div class="card mistake"><small class="chip">${esc(m.src)}</small><p><b>${esc(m.q)}</b></p><p class="ok">✓ ${esc(m.o[m.a])}</p>${m.e ? `<p class="muted">${esc(m.e)}</p>` : ""}<button class="icon-btn no-print" data-del="${esc(m.q)}">🗑️ เข้าใจแล้ว</button></div>`).join("")
        : `<div class="card">ยังไม่มีข้อผิด — ไปทำข้อสอบกัน! 💪</div>`);
  }

  function notFound() { return `<div class="card"><p>ไม่พบหน้านี้ — <a href="#/">กลับหน้าแรก</a></p></div>`; }

  /* ---------- router ---------- */
  const routes = [
    [/^\/?$/, home, homeAfter],
    [/^\/s\/(\w+)$/, soon],
    [/^\/english$/, english, settingsAfter],
    [/^\/english\/plan$/, plan],
    [/^\/english\/vocab$/, vocabHome],
    [/^\/english\/vocab\/wordform$/, wordform],
    [/^\/english\/vocab\/([\w-]+)$/, deck, bindKnown],
    [/^\/english\/vocab\/([\w-]+)\/flash$/, flash],
    [/^\/english\/vocab\/([\w-]+)\/quiz$/, vquiz],
    [/^\/english\/longman$/, longmanPage],
    [/^\/english\/transitions$/, transitions],
    [/^\/english\/grammar$/, grammarHome],
    [/^\/english\/grammar\/([\w-]+)$/, grammarTopic],
    [/^\/english\/grammar\/([\w-]+)\/([\w-]+)$/, grammarSub],
    [/^\/english\/reading$/, readingHome],
    [/^\/english\/reading\/([\w-]+)$/, readingPassage],
    [/^\/english\/listening$/, listeningHome, settingsAfter],
    [/^\/english\/listening\/dictation$/, dictation],
    [/^\/english\/listening\/([\w-]+)$/, listeningItem],
    [/^\/english\/speaking$/, speakingHome, settingsAfter],
    [/^\/english\/speaking\/pron\/([\w-]+)$/, pron],
    [/^\/english\/speaking\/role\/([\w-]+)$/, roleplay],
    [/^\/english\/speaking\/phrases$/, phrases],
    [/^\/english\/speaking\/talk$/, talk],
    [/^\/english\/speaking\/quiz$/, speakQuiz],
    [/^\/english\/test$/, test],
    [/^\/english\/mistakes$/, mistakes]
  ];

  function bindSpeak() {
    document.querySelectorAll("[data-say]").forEach(b => b.onclick = e => { e.stopPropagation(); Speech.stop(); Speech.speak(b.dataset.say); });
    document.querySelectorAll("[data-stop]").forEach(b => b.onclick = () => Speech.stop());
    document.querySelectorAll("[data-print]").forEach(b => b.onclick = () => window.print());
  }

  function route() {
    Speech.stop();
    const path = (location.hash || "#/").slice(1);
    for (const [re, fn, after] of routes) {
      const m = path.match(re);
      if (m) {
        app.innerHTML = fn(...m.slice(1));
        bindSpeak(); if (after) after(); setTimeout(bindSpeak, 0);
        window.scrollTo(0, 0);
        return;
      }
    }
    app.innerHTML = notFound();
  }
  window.addEventListener("hashchange", route);
  route();
})();
