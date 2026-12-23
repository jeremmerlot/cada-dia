/* ===================== Utilitaires ===================== */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, props, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "style") e.style.cssText = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return e;
};
const svgEl = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };
const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const pad2 = (n) => String(n).padStart(2, "0");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

const ymd = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const dnum = (s) => { const [y, m, d] = s.split("-").map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const today = () => dnum(ymd());
const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number); return ymd(new Date(y, m - 1, d + n)); };
const fmtClock = (secs) => `${Math.floor(secs / 60)}:${pad2(Math.floor(secs % 60))}`;
const fmtDate = (s, opt) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("fr-FR", opt); };

/* Mini-Markdown : **gras** et *italique* */
function md(str) {
  return String(str).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean).map((p) =>
    p.startsWith("**") ? el("strong", null, p.slice(2, -2)) : p.startsWith("*") ? el("em", null, p.slice(1, -1)) : p);
}

/* ===================== Texte : normalisation et comparaison ===================== */
function normStrict(s) {
  return String(s).normalize("NFC").toLowerCase().replace(/[’‘`]/g, "'")
    .replace(/[¿?¡!.,;:«»"“”()—–]/g, " ").replace(/\s*-\s*/g, " ").replace(/\s+/g, " ").trim();
}
function norm(s) {
  return normStrict(s).replace(/ñ/g, "\u0001").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0001/g, "ñ").normalize("NFC");
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
/* Évalue une réponse tapée. answers[0] = réponse principale. */
function evalTyped(input, answers, opts = {}) {
  const art = (s) => (opts.article ? s.replace(/^(el|la|los|las|un|una) /, "") : s);
  const inS = art(normStrict(input)), inL = art(norm(input));
  if (!inL) return { ok: false, empty: true };
  let accentOnly = false;
  for (const a of answers) {
    if (art(normStrict(a)) === inS) return { ok: true, exact: true };
    if (art(norm(a)) === inL) { if (opts.strictAcc) accentOnly = true; else return { ok: true, exact: false, accent: true }; }
  }
  if (accentOnly) return { ok: false, accentOnly: true };
  for (const a of answers) { const al = art(norm(a)); if (al.length >= 5 && lev(al, inL) <= 1) return { ok: false, near: true }; }
  return { ok: false };
}
/* Comparaison mot à mot (plus longue sous-suite commune) pour surligner les erreurs */
function diffWords(input, target) {
  const A = target.trim().split(/\s+/), B = input.trim().split(/\s+/);
  const ka = A.map((t) => norm(t) || t), kb = B.map((t) => norm(t) || t);
  const m = A.length, n = B.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = ka[i] === kb[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const missA = new Set(A.keys()), wrongB = new Set(B.keys());
  let i = 0, j = 0;
  while (i < m && j < n) {
    if (ka[i] === kb[j]) { missA.delete(i); wrongB.delete(j); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return { A, B, missA, wrongB };
}

/* ===================== Programme : index ===================== */
const LEVELS = ["A1", "A2", "B1", "B2"];
const LEVEL_START = [0, 4, 8];
const LEVEL_NAME = { A1: "Découverte", A2: "Élémentaire", B1: "Seuil", B2: "Avancé" };
const W = {}, SENT = {}, GX = {}, ALLW = [];
UNITS.forEach((u, ui) => {
  u.idx = ui;
  u.words = u.w.map((a, i) => ({ id: `${u.id}_w${i}`, u: ui, es: a[0], fr: a[1], ex: a[2], exfr: a[3], alt: a[4] || [] }));
  u.sents = u.s.map((a, i) => ({ id: `${u.id}_s${i}`, u: ui, fr: a[0], es: a[1], alt: a[2] || [] }));
  u.xs = u.x.map((x, i) => Object.assign({ id: `${u.id}_x${i}`, u: ui }, x));
  u.words.forEach((w) => { W[w.id] = w; ALLW.push(w); });
  u.sents.forEach((s) => (SENT[s.id] = s));
  u.xs.forEach((x) => (GX[x.id] = x));
});
const unitsOfLevel = (lvl) => UNITS.filter((u) => u.lvl === lvl);

/* ===================== État et sauvegarde ===================== */
const LS_KEY = "cadadia.v1";
const blank = () => ({ v: 1, t: 0, placement: null, skipped: false, history: [], cards: {}, sents: {}, gram: {}, days: {}, units: {}, seenG: {}, plan: null, set: { goal: 30, voice: true } });
function loadLocal() {
  try { const r = localStorage.getItem(LS_KEY); if (r) { const o = JSON.parse(r); return Object.assign(blank(), o, { set: Object.assign(blank().set, o.set || {}) }); } } catch (e) { /* stockage indisponible */ }
  return blank();
}
let S = loadLocal();
const remote = { doc: null, ready: false, status: "local", timer: null, pending: null };

function persist() {
  S.t = Date.now();
  try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { /* ignoré */ }
  if (remote.doc && remote.ready) { clearTimeout(remote.timer); remote.timer = setTimeout(pushRemote, 2500); }
}
async function pushRemote() {
  try { await remote.doc.set(JSON.parse(JSON.stringify(S))); remote.status = "sync"; } catch (e) { remote.status = "error"; }
  onSyncChange();
}
function mergeState(a, b) {
  const newer = (a.t || 0) >= (b.t || 0) ? a : b, older = newer === a ? b : a;
  const out = JSON.parse(JSON.stringify(newer));
  for (const k of ["cards", "sents", "gram", "units", "seenG"]) {
    out[k] = out[k] || {};
    for (const id in older[k] || {}) {
      const o = older[k][id], m = out[k][id];
      if (m === undefined) out[k][id] = o;
      else if (o && typeof o === "object" && (o.t || 0) > (m.t || 0)) out[k][id] = o;
      else if (typeof o === "number" && o > m) out[k][id] = o;
    }
  }
  out.days = out.days || {};
  for (const d in older.days || {}) {
    const o = older.days[d], m = out.days[d];
    out.days[d] = m ? { s: Math.max(o.s || 0, m.s || 0), n: Math.max(o.n || 0, m.n || 0), c: Math.max(o.c || 0, m.c || 0), w: Math.max(o.w || 0, m.w || 0) } : o;
  }
  const hist = new Map();
  for (const h of [].concat(older.history || [], out.history || [])) hist.set(h.date + h.level, h);
  out.history = [...hist.values()].sort((x, y) => (x.date < y.date ? -1 : 1));
  if (!out.placement && older.placement) out.placement = older.placement;
  return out;
}
async function bootRemote() {
  try {
    if (!window.claude || !window.claude.use) return;
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    if (!db || !user) return;
    const id = await user.id();
    const doc = db.doc("data/users/" + id + "/state");
    let snap = await withTimeout(doc.get(), 10000);
    if (!snap.exists && snap.metadata && snap.metadata.fromCache) { await sleep(2500); snap = await withTimeout(doc.get(), 10000); }
    if (snap.exists) {
      const merged = mergeState(S, JSON.parse(JSON.stringify(snap.data())));
      if (R) remote.pending = merged; else { Object.assign(S, merged); }
    }
    remote.doc = doc; remote.ready = true; remote.status = "sync";
    persist(); onSyncChange(); if (!R) refreshIdleView();
  } catch (e) { remote.status = "local"; onSyncChange(); }
}
let ttsCap = null;
async function bootTts() { try { if (window.claude && window.claude.use) ttsCap = await window.claude.use("tts"); } catch (e) { ttsCap = null; } }

/* ===================== Voix ===================== */
let esVoice = null;
function pickVoice() {
  try {
    const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    esVoice = vs.find((v) => /^es[-_]ES/i.test(v.lang)) || vs.find((v) => /^es/i.test(v.lang)) || null;
  } catch (e) { esVoice = null; }
}
pickVoice();
try { if (window.speechSynthesis) speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { /* ignoré */ }
setTimeout(pickVoice, 1200);
const canSpeak = () => !!(esVoice || ttsCap);
function speak(text, rate) {
  if (!S.set.voice) return;
  rate = rate || 0.95;
  try {
    if (esVoice) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = esVoice; u.lang = esVoice.lang; u.rate = rate; speechSynthesis.speak(u); return; }
    if (ttsCap) { ttsCap.speak(text, { language: "es-ES", rate: Math.max(0.7, Math.min(1.5, rate)) }).catch(() => {}); }
  } catch (e) { /* ignoré */ }
}

/* ===================== Mémoire espacée (boîtes de Leitner) ===================== */
const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
const SOLID = 3, MASTERED = 5;
function introduce(id) {
  if (S.cards[id]) return;
  S.cards[id] = { b: 0, d: today() + 1, r: 0, l: 0, ld: today(), t: Date.now() };
}
function srsUpdate(store, id, ok) {
  const t = today();
  let c = store[id];
  if (!c) c = store[id] = { b: 0, d: t, r: 0, l: 0, ld: t, t: 0 };
  if (c.ld === t && c.r > 0) { if (!ok) { c.b = 1; c.d = t + 1; c.l++; } }
  else if (ok) { c.b = Math.min(6, c.b + 1); c.d = t + INTERVALS[c.b]; }
  else { c.b = 1; c.d = t + 1; c.l++; }
  c.r++; c.ld = t; c.t = Date.now();
  return c;
}
function gramUpdate(id, ok) {
  const g = S.gram[id] || (S.gram[id] = { h: "", n: 0, k: 0, t: 0 });
  g.h = (g.h + (ok ? "1" : "0")).slice(-5); g.n++; if (ok) g.k++; g.t = Date.now();
}
const stageOf = (c) => (!c ? "new" : c.b <= 2 ? "learning" : c.b < MASTERED ? "solid" : "mastered");

/* ===================== Journées, séries, objectif ===================== */
const goalSecs = () => S.set.goal * 60;
function dayRec(date) { date = date || ymd(); return S.days[date] || (S.days[date] = { s: 0, n: 0, c: 0, w: 0 }); }
const todaySecs = () => (S.days[ymd()] ? S.days[ymd()].s : 0);
function streak() {
  const ok = (d) => (S.days[d] ? S.days[d].s : 0) >= 600;
  let cur = ymd(), n = 0;
  if (!ok(cur)) cur = addDays(cur, -1);
  while (ok(cur)) { n++; cur = addDays(cur, -1); }
  return n;
}

/* ===================== Progression par unité ===================== */
function unitStats(u) {
  const ids = u.words.map((w) => w.id);
  let intro = 0, solid = 0, mastered = 0;
  for (const id of ids) { const c = S.cards[id]; if (c) { intro++; if (c.b >= SOLID) solid++; if (c.b >= MASTERED) mastered++; } }
  let gn = 0, gk = 0;
  for (const x of u.xs) { const g = S.gram[x.id]; if (g) { gn += Math.min(g.n, 5); gk += g.h.split("").filter((c) => c === "1").length; } }
  const rec = S.units[u.id] || {};
  const total = u.words.length, need = Math.ceil(total * 0.7);
  const placed = !!rec.p, best = rec.best || 0;
  const validated = placed || best >= 0.8;
  const gOk = gn >= 10 && gk / gn >= 0.8;
  const prog = validated ? 1 : Math.min(0.95, (intro / total) * 0.3 + (Math.min(solid, need) / need) * 0.4 + (gOk ? 0.15 : Math.min(0.15, (gn / 10) * 0.15 * (gn ? gk / gn : 0))) + best * 0.15);
  return { total, intro, solid, mastered, need, gn, gk, gOk, best, placed, validated, prog, attempts: rec.att || 0 };
}
const startUnit = () => (S.placement ? S.placement.startUnit : 0);
function currentUnit() {
  for (let i = startUnit(); i < UNITS.length; i++) if (!unitStats(UNITS[i]).validated) return UNITS[i];
  return null;
}
function levelProgress(lvl) {
  const us = unitsOfLevel(lvl); const done = us.filter((u) => unitStats(u).validated).length;
  return { done, total: us.length };
}
function nextStep(u) {
  const st = unitStats(u);
  if (st.intro < st.total) return { text: `Apprendre ${st.total - st.intro} mot${st.total - st.intro > 1 ? "s" : ""} de plus`, detail: `${st.intro} sur ${st.total} mots découverts`, key: "words" };
  if (st.solid < st.need) return { text: `Rendre ${st.need - st.solid} mot${st.need - st.solid > 1 ? "s" : ""} solide${st.need - st.solid > 1 ? "s" : ""}`, detail: "Ils reviennent en révision aux bons jours. Un rappel réussi à chaque fois les fait monter.", key: "solid" };
  if (!st.gOk) return { text: "Atteindre 80 % en grammaire", detail: st.gn < 10 ? `Encore ${10 - st.gn} réponse${10 - st.gn > 1 ? "s" : ""} pour mesurer votre niveau` : `Actuellement ${Math.round((st.gk / st.gn) * 100)} %`, key: "gram" };
  return { text: "Passer le contrôle de l’unité", detail: "12 questions, 10 bonnes réponses pour valider.", key: "check" };
}
const weeksLeft = () => {
  const u = currentUnit(); if (!u) return 0;
  const left = unitsOfLevel(u.lvl).filter((x) => !unitStats(x).validated).length;
  return Math.max(1, Math.round((left * 5) / 7));
};
