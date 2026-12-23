/* ===================== Séance quotidienne : blocs et génération d’exercices ===================== */
const BLOCKS = [
  { id: "review", name: "Révision", min: 6, desc: "Rappel écrit des mots déjà vus, aux jours prévus par la mémoire espacée." },
  { id: "learn", name: "Mots nouveaux", min: 6, desc: "Découvrir de nouveaux mots, les entendre, les reconnaître puis les écrire." },
  { id: "grammar", name: "Grammaire", min: 7, desc: "Un rappel de règle, puis des exercices ciblés sur vos points faibles." },
  { id: "translate", name: "Traduction", min: 7, desc: "Du français à l’espagnol, phrase par phrase." },
  { id: "listen", name: "Écoute", min: 4, desc: "Écoutez une phrase espagnole et écrivez ce que vous entendez." },
  { id: "mix", name: "Mélange", min: 0, desc: "Exercices variés pour terminer vos minutes." }
];
const NB = 5; // blocs planifiés (le mélange est un complément)
let R = null; // exécution en cours (séance ou examen)
let route = "home";

const blockBase = (i) => Math.round((goalSecs() * BLOCKS[i].min) / 30);
function freshPlan() {
  return { date: ymd(), blk: 0, bs: [0, 0, 0, 0, 0, 0], cap: [0, 0, 0, 0, 0, 0], started: [0, 0, 0, 0, 0, 0], carry: 0 };
}
function ensurePlan() { if (!S.plan || S.plan.date !== ymd()) S.plan = freshPlan(); return S.plan; }

function startedUnits() {
  const su = startUnit();
  return UNITS.filter((u) => u.idx >= su && (u.idx === su || u.words.some((w) => S.cards[w.id])));
}
const isDueCard = (c, t) => c.d <= t && c.ld !== t;

/* ---------- Fabrique d’exercices ---------- */
function gradeWord(w, ok) { introduce(w.id); srsUpdate(S.cards, w.id, ok); }
function gradeSent(s, ok) { srsUpdate(S.sents, s.id, ok); }
function distractors(w, n, key) {
  let pool = UNITS[w.u].words.filter((x) => x.id !== w.id && x[key] !== w[key]);
  if (pool.length < n) pool = pool.concat(ALLW.filter((x) => x.id !== w.id && x.u !== w.u && Math.abs(x.u - w.u) <= 1));
  return shuffle(pool).slice(0, n);
}
function mcWord(w, dir) {
  if (dir === "es2fr") return { kind: "mc", sub: "Que veut dire ce mot ?", prompt: w.es, speak: w.es, options: [w.fr, ...distractors(w, 3, "fr").map((d) => d.fr)], correct: w.fr, ex: { es: w.ex, fr: w.exfr }, grade: (ok) => gradeWord(w, ok) };
  return { kind: "mc", sub: "Comment dit-on en espagnol ?", prompt: w.fr, options: [w.es, ...distractors(w, 3, "es").map((d) => d.es)], correct: w.es, speakAfter: w.es, ex: { es: w.ex, fr: w.exfr }, grade: (ok) => gradeWord(w, ok) };
}
function typedWord(w) {
  return { kind: "typed", sub: "Écrivez en espagnol", prompt: w.fr, answers: [w.es, ...w.alt], article: true, speakAfter: w.es, ex: { es: w.ex, fr: w.exfr }, grade: (ok) => gradeWord(w, ok), retry: true, wid: w.id };
}
function gramItem(x) {
  const common = { cloze: true, why: x.w, grade: (ok) => gramUpdate(x.id, ok), gid: x.id };
  if (x.t === "c") return Object.assign({ kind: "mc", sub: "Complétez la phrase", prompt: x.q, options: x.o, correct: x.o[x.a] }, common);
  return Object.assign({ kind: "typed", sub: "Complétez avec la bonne forme", prompt: x.q, answers: x.a, strictAcc: true }, common);
}
function sentTokens(s) {
  const toks = s.es.split(/\s+/);
  const have = new Set(toks.map((t) => norm(t)));
  const others = UNITS[s.u].sents.filter((o) => o.id !== s.id).flatMap((o) => o.es.split(/\s+/)).map((t) => t.replace(/[¿¡?!.,;:]/g, "").toLowerCase()).filter((t) => t.length > 1 && !have.has(norm(t)));
  const extra = shuffle([...new Set(others)]).slice(0, 2);
  return shuffle(toks.concat(extra).map((t, i) => ({ id: i, t })));
}
function sentItem(s, forceMode) {
  const c = S.sents[s.id];
  const mode = forceMode || (!c || c.b <= 1 ? "tiles" : "typed");
  const base = { prompt: s.fr, sentence: true, answers: [s.es, ...s.alt], model: s.es, speakAfter: s.es, grade: (ok) => gradeSent(s, ok), sid: s.id };
  if (mode === "tiles") return Object.assign({ kind: "tiles", sub: "Reconstituez la phrase en espagnol", tiles: sentTokens(s) }, base);
  return Object.assign({ kind: "typed", sub: "Traduisez en espagnol" }, base);
}
function dictItem(s) { return { kind: "dict", sub: "Écrivez ce que vous entendez", text: s.es, prompt: "", fr: s.fr, answers: [s.es, ...s.alt], sentence: true, model: s.es, ex: { es: s.es, fr: s.fr } }; }

/* ---------- Initialisation de chaque bloc ---------- */
function initBlock(i) {
  const id = BLOCKS[i].id, t = today();
  R.q = { blk: i, recent: [], stash: null };
  if (id === "review") {
    const entries = Object.entries(S.cards);
    const due = entries.filter(([, c]) => isDueCard(c, t)).sort((a, b) => a[1].d - b[1].d).map((e) => e[0]);
    let list = due.slice(0, 40);
    if (list.length < 8) {
      const early = entries.filter(([, c]) => c.d > t && c.ld !== t).sort((a, b) => a[1].d - b[1].d).map((e) => e[0]);
      list = list.concat(early.slice(0, 8 - list.length));
    }
    R.q.list = list; R.q.dueCount = due.length; R.q.retried = new Set();
  } else if (id === "learn") {
    R.q.steps = []; R.q.count = 0;
  } else if (id === "grammar") {
    const su = startedUnits(); const cur = su[su.length - 1];
    R.q.cur = cur;
    R.q.pool = su.flatMap((u) => u.xs.map((x) => ({ x, wt: u === cur ? 3 : u.idx === cur.idx - 1 ? 2 : 1 })));
    R.q.needIntro = (S.seenG[cur.id] || 0) < today() - 4;
  } else if (id === "translate") {
    const su = startedUnits();
    const all = su.flatMap((u) => u.sents);
    const due = all.filter((s) => S.sents[s.id] && isDueCard(S.sents[s.id], t)).sort((a, b) => S.sents[a.id].d - S.sents[b.id].d);
    const fresh = all.filter((s) => !S.sents[s.id]).slice(0, 6);
    const rest = shuffle(all.filter((s) => S.sents[s.id] && !isDueCard(S.sents[s.id], t)));
    R.q.list = [...due, ...fresh, ...rest].map((s) => s.id);
  } else if (id === "listen") {
    const all = startedUnits().flatMap((u) => u.sents);
    const seen = shuffle(all.filter((s) => S.sents[s.id])), unseen = all.filter((s) => !S.sents[s.id]);
    R.q.list = [...seen, ...shuffle(unseen)].map((s) => s.id);
  }
}
function blockAvailable(i) {
  const id = BLOCKS[i].id;
  if (id === "listen") return canSpeak() && R.q.list.length > 0;
  return true;
}

/* ---------- Génération d’un exercice ---------- */
function gen(id) {
  const t = today();
  if (id === "review") {
    while (R.q.list.length) {
      const cid = R.q.list.shift(), w = W[cid]; if (!w) continue;
      return typedWord(w);
    }
    return null;
  }
  if (id === "learn") {
    if (!R.q.steps.length) {
      if (R.q.count >= 15) return null;
      const cand = [];
      for (let ui = startUnit(); ui < UNITS.length && cand.length < 3; ui++) for (const w of UNITS[ui].words) if (!S.cards[w.id] && cand.length < 3) cand.push(w);
      if (!cand.length) return null;
      R.q.count += cand.length;
      R.q.steps = [...cand.map((w) => ({ kind: "learn", w })), ...shuffle(cand).map((w) => mcWord(w, "fr2es")), ...shuffle(cand).map((w) => typedWord(w))];
    }
    return R.q.steps.shift();
  }
  if (id === "grammar") {
    if (R.q.needIntro) { R.q.needIntro = false; return { kind: "gintro", u: R.q.cur }; }
    const pool = R.q.pool.filter((p) => !R.q.recent.includes(p.x.id));
    const cands = pool.length ? pool : R.q.pool;
    const weights = cands.map((p) => {
      const g = S.gram[p.x.id]; let w = p.wt;
      if (!g) w *= 2.5; else { const fails = g.h.split("").filter((c) => c === "0").length; w *= 1 + fails * 0.8; if (g.n >= 3 && g.h.endsWith("11")) w *= 0.6; }
      return w;
    });
    let r = Math.random() * weights.reduce((a, b) => a + b, 0), k = 0;
    for (; k < weights.length - 1; k++) { r -= weights[k]; if (r <= 0) break; }
    const x = cands[k].x;
    R.q.recent.push(x.id); if (R.q.recent.length > Math.min(6, R.q.pool.length - 1)) R.q.recent.shift();
    return gramItem(x);
  }
  if (id === "translate") {
    if (!R.q.list.length) R.q.list = shuffle(startedUnits().flatMap((u) => u.sents).map((s) => s.id)).filter((sid) => !R.done.has(sid));
    while (R.q.list.length) { const sid = R.q.list.shift(); if (R.done.has(sid)) continue; R.done.add(sid); return sentItem(SENT[sid]); }
    return null;
  }
  if (id === "listen") {
    if (!canSpeak()) return null;
    if (!R.q.list.length) R.q.list = shuffle(startedUnits().flatMap((u) => u.sents).map((s) => s.id));
    const sid = R.q.list.shift(); return dictItem(SENT[sid]);
  }
  if (id === "mix") {
    const introduced = ALLW.filter((w) => S.cards[w.id]);
    const su = startedUnits();
    const r = Math.random();
    if (introduced.length >= 4 && r < 0.3) return mcWord(pick(introduced), pick(["es2fr", "fr2es"]));
    if (introduced.length >= 4 && r < 0.55) return typedWord(pick(introduced));
    if (r < 0.8) return gramItem(pick(su.flatMap((u) => u.xs)));
    return sentItem(pick(su.flatMap((u) => u.sents)));
  }
  return null;
}

/* ---------- Déroulement ---------- */
function startSession(extra) {
  const P = ensurePlan();
  const goalDone = todaySecs() >= goalSecs();
  R = { mode: "session", extra: !!extra || (goalDone && P.blk >= NB), q: {}, st: BLOCKS.map(() => ({ n: 0, ok: 0 })), done: new Set(), item: null, counting: false, paused: false, idle: false, newWords: 0, t0: todaySecs() };
  route = "session"; persist(); stepSession();
}
function leaveBlock(i) { if (R.st[i].n > 0) R.justDone = i; }
function stepSession() {
  const P = ensurePlan();
  for (let guard = 0; guard < 24; guard++) {
    if (!R.extra && todaySecs() >= goalSecs()) return finishSession();
    const i = R.extra ? 5 : P.blk;
    if (i >= NB) {
      if (R.q.blk !== 5) { R.q = { blk: 5, recent: [] }; if (!R.extra && P.blk < 5) { P.blk = 5; } }
      const it = gen("mix"); if (!it) return finishSession();
      return showItem(it);
    }
    const blk = BLOCKS[i];
    if (!P.started[i]) {
      P.started[i] = 1; P.cap[i] = blockBase(i) + P.carry; P.carry = 0; initBlock(i);
      if (!blockAvailable(i)) { P.carry += P.cap[i]; P.blk++; continue; }
      R.q.stash = gen(blk.id);
      if (!R.q.stash) { P.carry += P.cap[i]; P.blk++; continue; }
      return showBlockIntro(i);
    }
    if (P.bs[i] >= P.cap[i]) { leaveBlock(i); P.blk++; continue; }
    if (R.q.blk !== i) { initBlock(i); if (!blockAvailable(i)) { P.carry += Math.max(0, P.cap[i] - P.bs[i]); P.blk++; continue; } }
    const it = R.q.stash || gen(blk.id); R.q.stash = null;
    if (!it) { P.carry += Math.max(0, P.cap[i] - P.bs[i]); leaveBlock(i); P.blk++; continue; }
    return showItem(it);
  }
  finishSession();
}
function finishSession() {
  R.counting = false; R.finished = true; persist(); route = "summary"; render();
}
function onAnswered(item, res) {
  /* Enregistre statistiques + SRS après décision finale (appelé au clic sur « Continuer ») */
  const i = R.extra ? 5 : S.plan.blk;
  const st = R.st[Math.min(i, 5)];
  st.n++; if (res.ok) st.ok++;
  const rec = dayRec(); rec.n++; if (res.ok) rec.c++; else rec.w++;
  if (item.grade) item.grade(res.ok);
  if (item.sid) R.done.add(item.sid);
  if (!res.ok && item.retry) {
    if (R.q.steps) R.q.steps.splice(Math.min(2, R.q.steps.length), 0, Object.assign({}, item, { retry: false }));
    else if (R.q.list && R.q.retried && item.wid && !R.q.retried.has(item.wid)) { R.q.retried.add(item.wid); R.q.list.splice(Math.min(2, R.q.list.length), 0, item.wid); }
  }
  persist();
}

/* ---------- Chronomètre (temps actif uniquement) ---------- */
let lastAct = Date.now();
for (const ev of ["pointerdown", "keydown", "touchstart", "input"]) {
  addEventListener(ev, () => { lastAct = Date.now(); if (R && R.idle) { R.idle = false; updateTimerUI(); } }, { passive: true, capture: true });
}
setInterval(() => {
  if (!R || R.mode !== "session" || !R.counting || R.paused || document.hidden) return;
  if (Date.now() - lastAct > 75000) { if (!R.idle) { R.idle = true; updateTimerUI(); } return; }
  const rec = dayRec(); rec.s++;
  const P = S.plan, i = R.extra ? 5 : Math.min(P.blk, 5); P.bs[i]++;
  if (rec.s % 10 === 0) persist();
  updateTimerUI();
}, 1000);

/* ===================== Examens : test de niveau et contrôles d’unité ===================== */
function startPlacement() {
  R = { mode: "exam", kind: "placement", stage: 0, i: 0, ans: [], scores: [], cur: null, done: new Set() };
  route = "exam"; render();
}
function placementQuestion() {
  const qs = PLACEMENT.filter((q) => q.l === LEVELS[R.stage]);
  const q = qs[R.i];
  if (!R.cur || R.cur.q !== q) R.cur = { q, opts: shuffle(q.o) };
  return R.cur;
}
function placementAnswer(choice) {
  const { q } = R.cur;
  const ok = choice !== null && choice === q.o[q.a];
  R.ans.push({ q, chosen: choice, ok });
  R.i++;
  if (R.i >= 6) {
    const sc = R.ans.filter((a) => a.q.l === LEVELS[R.stage] && a.ok).length;
    R.scores.push(sc);
    if (sc >= 4 && R.stage < 3) { R.stage++; R.i = 0; } else return finishPlacement();
  }
  render();
}
function finishPlacement() {
  const sc = R.scores;
  let p = -1, m = -1, mOk = true;
  sc.forEach((s, i) => { if (s >= 4) p = i; if (mOk && s >= 5) m = i; else mOk = false; });
  const startLevel = Math.min(m + 1, 2);
  const skills = { v: { ok: 0, n: 0 }, g: { ok: 0, n: 0 }, t: { ok: 0, n: 0 } };
  R.ans.forEach((a) => { skills[a.q.k].n++; if (a.ok) skills[a.q.k].ok++; });
  const level = p >= 0 ? LEVELS[p] : "A0";
  const pl = { date: ymd(), level, scores: sc.slice(), skills, startUnit: LEVEL_START[startLevel], beyond: p >= 3 };
  S.placement = pl; S.skipped = false;
  S.history = (S.history || []).concat([{ date: pl.date, level, scores: sc.slice() }]).filter((h, i, arr) => arr.findIndex((o) => o.date === h.date && o.level === h.level) === i);
  UNITS.forEach((u) => {
    const rec = S.units[u.id] || (S.units[u.id] = {});
    if (rec.p) delete rec.p;
    if (u.idx < pl.startUnit && !((rec.best || 0) >= 0.8)) rec.p = 1;
    rec.t = Date.now();
  });
  S.plan = null; persist();
  R.result = { pl, ans: R.ans }; route = "placement-result"; render();
}
function skipPlacement() {
  S.placement = { date: ymd(), level: "A0", scores: [], skills: null, startUnit: 0, skipped: true };
  S.skipped = true; persist(); route = "home"; render();
}

function startCheckpoint(u) {
  const words = shuffle(u.words).slice(0, 5).map((w) => Object.assign(typedWord(w), { retry: false, speakAfter: null }));
  const gr = shuffle(u.xs).slice(0, 4).map((x) => gramItem(x));
  const ss = shuffle(u.sents).slice(0, 3).map((s) => sentItem(s, "tiles"));
  R = { mode: "exam", kind: "check", u, items: [...words, ...gr, ...ss], i: 0, ans: [], done: new Set() };
  route = "exam"; render();
}
function checkpointAnswer(res) {
  const item = R.items[R.i];
  R.ans.push({ item, ok: !!res.ok, input: res.input || "" });
  if (item.grade) item.grade(!!res.ok);
  R.i++;
  if (R.i >= R.items.length) return finishCheckpoint();
  render();
}
function finishCheckpoint() {
  const ok = R.ans.filter((a) => a.ok).length, score = ok / R.items.length;
  const rec = S.units[R.u.id] || (S.units[R.u.id] = {});
  rec.best = Math.max(rec.best || 0, score); rec.att = (rec.att || 0) + 1; rec.date = ymd(); rec.t = Date.now();
  if (score >= 0.8) delete rec.p;
  persist();
  R.result = { ok, n: R.items.length, score, passed: score >= 0.8 };
  route = "check-result"; render();
}
