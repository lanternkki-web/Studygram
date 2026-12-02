/* Speech helpers: text-to-speech (listen) and speech recognition (check your speaking). */
(function () {
  const S = {};
  const synth = window.speechSynthesis;
  let voices = [];

  function loadVoices() { voices = synth ? synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : []; }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  S.settings = function () {
    const st = JSON.parse(localStorage.getItem("sg_speech") || "{}");
    return { accent: st.accent || "en-GB", rate: st.rate || 0.95 };
  };
  S.save = function (obj) { localStorage.setItem("sg_speech", JSON.stringify(Object.assign(S.settings(), obj))); };

  S.ttsSupported = !!synth;
  S.voicesFor = function (lang) {
    if (!voices.length) loadVoices();
    const exact = voices.filter(v => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase());
    return exact.length ? exact : voices;
  };

  /* speak(text, {speaker: 0|1, onend}) — speaker 1 uses a different voice when one exists */
  S.speak = function (text, opt) {
    opt = opt || {};
    if (!synth) { alert("อุปกรณ์นี้ไม่รองรับการอ่านออกเสียง (Text-to-Speech)"); return; }
    const st = S.settings();
    const clean = String(text).replace(/[↗↘]/g, "");
    const u = new SpeechSynthesisUtterance(clean);
    const list = S.voicesFor(st.accent);
    if (list.length) u.voice = list[(opt.speaker || 0) % list.length];
    u.lang = (u.voice && u.voice.lang) || st.accent;
    u.rate = opt.rate || st.rate;
    if (opt.speaker === 1 && list.length < 2) u.pitch = 1.25; // only one voice: change pitch so speakers sound different
    if (opt.onend) u.onend = opt.onend;
    synth.speak(u);
    return u;
  };
  S.stop = function () { if (synth) synth.cancel(); };

  /* speak a list of [speaker, text] lines one after another */
  S.speakLines = function (lines, onDone) {
    S.stop();
    const st = S.settings();
    const ids = {}; let n = 0;
    lines.forEach(([who]) => { if (!(who in ids)) ids[who] = n++; });
    lines.forEach(([who, text], i) => S.speak(text, { speaker: ids[who], onend: i === lines.length - 1 ? onDone : null, rate: st.rate }));
  };

  /* ---- Speech recognition ---- */
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  S.recSupported = !!Rec;

  /* listen once; cb(transcripts[]) ; err(msg) */
  S.listen = function (cb, err, opts) {
    if (!Rec) { err && err("เบราว์เซอร์นี้ไม่รองรับการฟังเสียง — แนะนำ Chrome (คอม/Android) หรือ Safari (iPad/iPhone, เปิด Siri & Dictation)"); return null; }
    opts = opts || {};
    const r = new Rec();
    r.lang = S.settings().accent;
    r.interimResults = !!opts.interim;
    r.continuous = !!opts.continuous;
    r.maxAlternatives = 3;
    r.onresult = e => {
      if (opts.onResult) { opts.onResult(e); return; }
      const res = e.results[0]; const alts = [];
      for (let i = 0; i < res.length; i++) alts.push(res[i].transcript);
      cb(alts);
    };
    r.onerror = e => {
      const m = { "not-allowed": "ยังไม่ได้อนุญาตให้ใช้ไมโครโฟน — กดอนุญาตในเบราว์เซอร์ก่อนนะ", "no-speech": "ไม่ได้ยินเสียง ลองใหม่อีกครั้ง พูดใกล้ไมค์ขึ้นหน่อย", "network": "ต้องต่ออินเทอร์เน็ตเพื่อใช้ระบบฟังเสียง" };
      err && err(m[e.error] || ("เกิดข้อผิดพลาด: " + e.error));
    };
    if (opts.onend) r.onend = opts.onend;
    r.start();
    return r;
  };

  /* ---- Text comparison (word-level LCS) ---- */
  S.words = function (t) {
    return String(t).toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9' -]/g, " ")
      .replace(/-/g, " ")
      .split(/\s+/).filter(Boolean);
  };
  /* returns {score 0..1, marks:[{w, ok}] for target words} */
  S.compare = function (target, said) {
    const a = S.words(target), b = S.words(said);
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const marks = []; let i = 0, j = 0;
    while (i < a.length) {
      if (j < b.length && a[i] === b[j]) { marks.push({ w: a[i], ok: true }); i++; j++; }
      else if (j < b.length && dp[i][j + 1] >= dp[i + 1][j]) { j++; }
      else { marks.push({ w: a[i], ok: false }); i++; }
    }
    const extra = b.length - dp[0][0];
    const score = a.length ? dp[0][0] / Math.max(a.length, a.length + extra * 0.5) : 0;
    return { score, marks, extra };
  };

  window.Speech = S;
})();
