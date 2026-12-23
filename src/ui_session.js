/* ===================== Interface : briques communes ===================== */
const ICONS = {
  check: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cross: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  near: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 9.5c2.4-2 4.6-2 7 0s4.6 2 7 0M5 15.5c2.4-2 4.6-2 7 0s4.6 2 7 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 010 6M17.8 6.6a7.5 7.5 0 010 10.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  slow: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 15c2.2 0 2.2-6 4.5-6S9.8 15 12 15s2.2-6 4.5-6S18.8 15 21 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};
const icon = (n) => svgEl(ICONS[n]);

function speakBtn(text, opts) {
  opts = opts || {};
  if (!canSpeak()) return null;
  return el("button", { class: "btn round" + (opts.small ? " small" : ""), type: "button", "aria-label": opts.slow ? "Écouter lentement" : "Écouter la prononciation", onclick: () => speak(text, opts.slow ? 0.6 : 0.95) }, icon(opts.slow ? "slow" : "speaker"));
}
function tileSVG(p, validated, size) {
  const op = (0.12 + 0.88 * p).toFixed(2);
  return svgEl(`<svg class="tile${validated ? " done" : ""}" viewBox="0 0 100 100" width="${size || 64}" height="${size || 64}" aria-hidden="true">
    <rect x="3" y="3" width="94" height="94" rx="12" class="t-frame"/>
    <g class="t-petals"><circle cx="19" cy="19" r="7"/><circle cx="81" cy="19" r="7"/><circle cx="19" cy="81" r="7"/><circle cx="81" cy="81" r="7"/></g>
    <g class="t-motif" style="opacity:${op}"><path d="M50 12C57 31 69 43 88 50 69 57 57 69 50 88 43 69 31 57 12 50 31 43 43 31 50 12Z"/></g>
    <circle cx="50" cy="50" r="${validated ? 9 : 6}" class="t-core"/></svg>`);
}
function confirmBox(o) {
  return new Promise((resolve) => {
    const layer = $("#layer");
    const done = (v) => { layer.replaceChildren(); document.body.classList.remove("modal"); resolve(v); };
    const box = el("div", { class: "modal", role: "dialog", "aria-modal": "true", "aria-label": o.title },
      el("h2", null, o.title), o.text ? el("p", null, o.text) : null,
      el("div", { class: "btnrow" }, el("button", { class: "btn ghost", type: "button", onclick: () => done(false) }, o.cancel || "Annuler"),
        el("button", { class: "btn " + (o.danger ? "danger" : "primary"), type: "button", onclick: () => done(true) }, o.ok || "Confirmer")));
    layer.replaceChildren(el("div", { class: "scrim", onclick: (e) => { if (e.target === e.currentTarget) done(false); } }, box));
    document.body.classList.add("modal");
    box.querySelector(".btn.ghost").focus();
  });
}
function renderGrammar(blocks) {
  return blocks.map((b) => {
    if (typeof b === "string") return el("p", { class: "gp" }, md(b));
    if (b.conj) return el("div", { class: "conj" }, el("div", { class: "conj-t" }, b.conj),
      el("dl", null, b.rows.map(([p, f]) => el("div", null, el("dt", null, p), el("dd", null, f)))));
    if (b.tip) return el("aside", { class: "tip" }, el("span", { class: "tip-k" }, "Attention"), el("p", null, md(b.tip)));
    return null;
  });
}

/* ===================== Séance ===================== */
function showItem(it) { R.item = it; R.screen = "item"; R.counting = true; R.fb = null; route = "session"; render(); }
function showBlockIntro(i) { R.screen = "intro"; R.introIdx = i; R.counting = false; route = "session"; render(); }

function sessionBar(i) {
  const P = S.plan, goal = goalSecs();
  const left = R.extra ? todaySecs() - R.t0 : Math.max(0, goal - todaySecs());
  const segs = BLOCKS.slice(0, NB).map((b, k) => {
    const cap = P.cap[k] || blockBase(k);
    const fill = k < P.blk && !R.extra ? 1 : k === P.blk && !R.extra ? Math.min(1, P.bs[k] / Math.max(1, cap)) : R.extra ? 1 : 0;
    return el("div", { class: "seg" + (k === i && !R.extra ? " cur" : ""), style: `flex-grow:${Math.max(1, blockBase(k))}` }, el("i", { style: `width:${Math.round(fill * 100)}%` }));
  });
  return el("header", { class: "sbar" },
    el("div", { class: "sbar-row" },
      el("button", { class: "icon", type: "button", "aria-label": "Quitter la séance", onclick: quitSession }, icon("close")),
      el("div", { class: "sbar-mid" }, el("strong", null, BLOCKS[i].name), R.extra ? el("span", null, "Pratique libre") : el("span", null, `Bloc ${Math.min(i + 1, NB)} sur ${NB}`)),
      el("div", { class: "clock", id: "clock", title: R.extra ? "Temps de pratique en plus" : "Temps restant" }, fmtClock(left))),
    el("div", { class: "segs", id: "segs" }, segs),
    el("p", { class: "idle", id: "idle", hidden: !R.idle }, "En pause : aucune activité depuis un moment. Touchez l’écran pour reprendre."));
}
function updateTimerUI() {
  const c = $("#clock"); if (!c || !R || R.mode !== "session") return;
  c.textContent = fmtClock(R.extra ? todaySecs() - R.t0 : Math.max(0, goalSecs() - todaySecs()));
  const idle = $("#idle"); if (idle) idle.hidden = !R.idle;
  const P = S.plan, segs = $("#segs"); if (!segs) return;
  [...segs.children].forEach((s, k) => {
    const cap = P.cap[k] || blockBase(k);
    const fill = k < P.blk && !R.extra ? 1 : k === P.blk && !R.extra ? Math.min(1, P.bs[k] / Math.max(1, cap)) : R.extra ? 1 : 0;
    s.firstChild.style.width = Math.round(fill * 100) + "%";
  });
}
async function quitSession() {
  const wasCounting = R.counting; R.counting = false;
  const ok = await confirmBox({ title: "Quitter la séance ?", text: "Votre progression du jour est enregistrée. Vous pourrez reprendre à ce bloc.", ok: "Quitter", cancel: "Continuer" });
  if (ok) { persist(); R = null; route = "home"; applyPending(); render(); } else { R.counting = wasCounting; }
}
function applyPending() { if (remote.pending && !R) { Object.assign(S, remote.pending); remote.pending = null; } }

function viewSession() {
  const P = S.plan, i = R.extra ? 5 : Math.min(P.blk, 5);
  const root = el("div", { class: "sess" });
  root.append(sessionBar(i));
  const body = el("div", { class: "sbody" });
  root.append(body);
  if (R.screen === "intro") body.append(introView(R.introIdx));
  else buildItem(body, R.item, { exam: false });
  return root;
}
function introView(i) {
  const b = BLOCKS[i], P = S.plan;
  const prev = R.justDone != null ? R.justDone : null;
  const mins = Math.max(1, Math.round(P.cap[i] / 60));
  const box = el("section", { class: "intro" });
  if (prev != null) { const st = R.st[prev]; box.append(el("p", { class: "recap" }, `${BLOCKS[prev].name} terminé : ${st.ok} réponse${st.ok > 1 ? "s" : ""} juste${st.ok > 1 ? "s" : ""} sur ${st.n}.`)); R.justDone = null; }
  box.append(el("p", { class: "eyebrow" }, `Bloc ${i + 1} sur ${NB} · environ ${mins} min`), el("h2", null, b.name), el("p", { class: "lead" }, b.desc));
  if (b.id === "review") box.append(el("p", { class: "note" }, R.q.dueCount ? `${R.q.dueCount} mot${R.q.dueCount > 1 ? "s" : ""} à réviser aujourd’hui.` : "Rien n’est dû aujourd’hui : on révise quelques mots à l’avance."));
  if (b.id === "listen") box.append(el("p", { class: "note" }, "Réglez le son. Vous pouvez réécouter autant de fois que nécessaire."));
  box.append(el("button", { class: "btn primary wide", type: "button", id: "go", onclick: () => stepSession() }, "C’est parti"));
  setTimeout(() => { const g = $("#go"); if (g) g.focus(); }, 30);
  return box;
}

/* ---------- Dispatch des exercices ---------- */
function buildItem(body, item, ctx) {
  ctx.item = item;
  if (item.kind === "learn") return buildLearn(body, item);
  if (item.kind === "gintro") return buildGIntro(body, item);
  if (item.kind === "mc") return buildMC(body, item, ctx);
  if (item.kind === "typed" || item.kind === "dict") return buildTyped(body, item, ctx);
  if (item.kind === "tiles") return buildTiles(body, item, ctx);
}
function promptBlock(item) {
  const box = el("div", { class: "qprompt" });
  if (item.sub) box.append(el("p", { class: "qsub" }, item.sub));
  const p = el("p", { class: "qtext" + (item.cloze ? " cloze" : "") + (item.sentence ? " sent" : "") });
  if (item.cloze && item.prompt.includes("___")) { const parts = item.prompt.split("___"); p.append(parts[0], el("span", { class: "blank", id: "blank" }, "\u00a0\u00a0\u00a0\u00a0\u00a0"), parts.slice(1).join("___")); }
  else if (item.prompt) p.append(item.prompt);
  if (item.prompt) box.append(p);
  if (item.speak) { const b = speakBtn(item.speak); if (b) box.append(el("div", { class: "qaudio" }, b)); }
  return box;
}
function fillBlank(text, ok) {
  const b = $("#blank"); if (!b) return;
  b.textContent = text; b.classList.add("filled", ok ? "ok" : "bad");
}

/* ---------- Retour d’information ---------- */
function buildFeedback(item, res) {
  const kind = res.ok ? "ok" : res.near || res.accentOnly ? "near" : "bad";
  const head = res.ok ? (res.accent ? "Juste, aux accents près" : res.overridden ? "Noté comme juste" : "Correct") : res.idk ? "Voici la réponse" : res.near ? "Presque" : res.accentOnly ? "Presque : l’accent change tout" : "Pas tout à fait";
  const box = el("div", { class: "fb " + kind, role: "status" }, el("div", { class: "fb-h" }, icon(kind === "ok" ? "check" : kind === "near" ? "near" : "cross"), el("strong", null, head)));
  const model = item.model || (item.answers ? item.answers[0] : item.correct);
  if (item.kind === "mc") {
    if (!res.ok) box.append(el("p", { class: "fb-line" }, "Bonne réponse : ", el("strong", null, item.correct)));
  } else {
    if (item.sentence && res.input && !res.idk) {
      const d = diffWords(res.input, model);
      if (!res.ok) box.append(el("p", { class: "fb-label" }, "Votre réponse"), el("p", { class: "diff" }, d.B.map((t, k) => el("span", { class: d.wrongB.has(k) ? "bad" : null }, t, " "))));
      box.append(el("p", { class: "fb-label" }, "Modèle"), el("p", { class: "diff model" }, d.A.map((t, k) => el("span", { class: !res.ok && d.missA.has(k) ? "miss" : null }, t, " "))));
    } else if (!res.ok || res.accent) {
      box.append(el("p", { class: "fb-line" }, res.accent ? "Écrivez " : "Réponse attendue : ", el("strong", null, model)));
    }
    if (res.ok && res.accent) box.append(el("p", { class: "fb-note" }, "En espagnol, un accent peut changer le sens ou le temps du verbe."));
    if (res.near) box.append(el("p", { class: "fb-note" }, "Il manque ou il y a une lettre en trop."));
    if (item.sentence && item.answers.length > 1 && !res.ok) box.append(el("p", { class: "fb-note" }, "Autre formulation acceptée : " + item.answers.slice(1, 3).join(" · ")));
  }
  if (item.why) box.append(el("p", { class: "fb-why" }, md(item.why)));
  if (item.ex && item.ex.es) {
    const sp = speakBtn(item.ex.es, { small: true });
    box.append(el("div", { class: "fb-ex" }, el("div", null, el("p", { class: "ex-es" }, item.ex.es), el("p", { class: "ex-fr" }, item.ex.fr)), sp));
  }
  return box;
}
function sessionAnswer(body, item, res, controls) {
  /* Affiche le retour d’information et le bouton « Continuer » ; la note est enregistrée au clic. */
  R.fb = res;
  controls.forEach((c) => { if (c) c.hidden = true; });
  const wrap = el("div", { class: "fbwrap" });
  body.append(wrap);
  const draw = () => {
    wrap.replaceChildren();
    const fb = buildFeedback(item, res);
    wrap.append(fb);
    if (!res.ok && !res.idk && item.kind !== "mc" && (item.sentence || item.article) && !res.overridden) {
      wrap.append(el("button", { class: "btn link", type: "button", onclick: () => { res.ok = true; res.overridden = true; draw(); } }, "Ma réponse était juste (autre formulation)"));
    }
    const next = el("button", { class: "btn primary wide", type: "button", id: "next", onclick: () => { onAnswered(item, res); stepSession(); } }, "Continuer");
    wrap.append(next); next.focus();
  };
  draw();
  if (item.speakAfter) speak(item.speakAfter);
  if (item.cloze) fillBlank(item.kind === "mc" ? item.correct : item.answers[0], res.ok);
}

/* ---------- Mots nouveaux et rappel de grammaire ---------- */
function buildLearn(body, item) {
  const w = item.w;
  if (R.learnShown !== w.id) { R.learnShown = w.id; introduce(w.id); R.newWords++; persist(); setTimeout(() => speak(w.es), 250); }
  const sp = speakBtn(w.es);
  body.append(el("section", { class: "learn" },
    el("p", { class: "qsub" }, "Nouveau mot"),
    el("h2", { class: "bigword" }, w.es), sp ? el("div", { class: "qaudio" }, sp) : null,
    el("p", { class: "gloss" }, w.fr),
    el("div", { class: "fb-ex" }, el("div", null, el("p", { class: "ex-es" }, w.ex), el("p", { class: "ex-fr" }, w.exfr)), speakBtn(w.ex, { small: true })),
    el("button", { class: "btn primary wide", type: "button", id: "next", onclick: () => stepSession() }, "J’ai compris")));
  setTimeout(() => { const n = $("#next"); if (n) n.focus(); }, 30);
}
function buildGIntro(body, item) {
  const u = item.u; S.seenG[u.id] = today(); persist();
  body.append(el("section", { class: "gintro" },
    el("p", { class: "qsub" }, `Rappel · unité ${u.idx + 1}`), el("h2", null, u.g.t),
    el("div", { class: "gbody" }, renderGrammar(u.g.b)),
    el("button", { class: "btn primary wide", type: "button", id: "next", onclick: () => stepSession() }, "Aux exercices")));
}

/* ---------- Choix multiple ---------- */
function buildMC(body, item, ctx) {
  body.append(promptBlock(item));
  const opts = item._opts || (item._opts = shuffle(item.options));
  let chosen = null;
  const list = el("div", { class: "opts", role: "group", "aria-label": "Réponses possibles" });
  const btns = opts.map((o, k) => {
    const b = el("button", { class: "opt", type: "button", "aria-pressed": "false", onclick: () => choose(o, b) }, el("span", { class: "k" }, String(k + 1)), el("span", { class: "t" }, o));
    return b;
  });
  btns.forEach((b) => list.append(b));
  body.append(list);
  const row = el("div", { class: "btnrow" });
  const idk = el("button", { class: "btn ghost", type: "button", onclick: () => finish(null) }, "Je ne sais pas");
  const ok = el("button", { class: "btn primary", type: "button", disabled: true, onclick: () => finish(chosen) }, "Valider");
  if (ctx.exam) { row.append(idk, ok); body.append(row); }
  function choose(o, b) {
    if (ctx.exam) { chosen = o; btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); btns.forEach((x) => x.classList.toggle("sel", x === b)); ok.disabled = false; ok.focus(); return; }
    finish(o);
  }
  function finish(o) {
    if (R.fb && !ctx.exam) return;
    const good = o !== null && o === item.correct;
    btns.forEach((b) => { b.disabled = true; const t = b.querySelector(".t").textContent; if (t === item.correct) b.classList.add("right"); else if (t === o) b.classList.add("wrong"); });
    const res = { ok: good, input: o || "", idk: o === null };
    if (ctx.exam) return ctx.onDone(res);
    sessionAnswer(body, item, res, [row]);
  }
  ctx.keys = (n) => { if (!R.fb && btns[n - 1] && !btns[n - 1].disabled) btns[n - 1].click(); };
  window.__keys = ctx.keys;
}

/* ---------- Saisie (mots, phrases, dictée, conjugaison) ---------- */
function accentRow(input) {
  const row = el("div", { class: "accents", role: "group", "aria-label": "Caractères spéciaux" });
  for (const ch of ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"]) {
    row.append(el("button", { type: "button", class: "ak", tabindex: "-1", "aria-label": `Insérer ${ch}`,
      onpointerdown: (e) => e.preventDefault(),
      onclick: () => { const s = input.selectionStart ?? input.value.length, e2 = input.selectionEnd ?? s; input.setRangeText(ch, s, e2, "end"); input.focus(); } }, ch));
  }
  return row;
}
function buildTyped(body, item, ctx) {
  if (item.kind === "dict") {
    body.append(el("div", { class: "qprompt" }, el("p", { class: "qsub" }, item.sub),
      el("div", { class: "dict-ctl" }, speakBtn(item.text), speakBtn(item.text, { slow: true }), el("span", { class: "dict-h" }, "Écouter · lentement"))));
    setTimeout(() => speak(item.text), 300);
  } else body.append(promptBlock(item));
  const input = el("input", { id: "ans", class: "inp", type: "text", autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", lang: "es", "aria-label": "Votre réponse en espagnol", placeholder: item.sentence ? "Votre phrase" : "Votre réponse" });
  const keys = accentRow(input);
  const idk = el("button", { class: "btn ghost", type: "button", onclick: () => finish({ ok: false, idk: true, input: "" }) }, "Je ne sais pas");
  const sub = el("button", { class: "btn primary", type: "submit" }, "Valider");
  const row = el("div", { class: "btnrow" }, idk, sub);
  const form = el("form", { class: "tform", onsubmit: (e) => { e.preventDefault(); if (R.fb && !ctx.exam) return; if (!input.value.trim()) return; const res = evalTyped(input.value, item.answers, { article: item.article, strictAcc: item.strictAcc }); res.input = input.value; finish(res); } }, input, keys, row);
  body.append(form);
  setTimeout(() => input.focus(), 40);
  function finish(res) {
    input.disabled = true;
    if (ctx.exam) return ctx.onDone(res);
    sessionAnswer(body, item, res, [form.querySelector(".accents"), row]);
  }
}

/* ---------- Mots à replacer ---------- */
function buildTiles(body, item, ctx) {
  body.append(promptBlock(item));
  const placed = [];
  const line = el("div", { class: "tline", "aria-label": "Votre phrase", "aria-live": "polite" });
  const bank = el("div", { class: "tbank", role: "group", "aria-label": "Mots disponibles" });
  const row = el("div", { class: "btnrow" });
  const clear = el("button", { class: "btn ghost", type: "button", onclick: () => { placed.length = 0; draw(); } }, "Effacer");
  const idk = el("button", { class: "btn ghost", type: "button", onclick: () => finish({ ok: false, idk: true, input: "" }) }, "Je ne sais pas");
  const sub = el("button", { class: "btn primary", type: "button", disabled: true, onclick: () => { const text = placed.map((t) => t.t).join(" "); const res = evalTyped(text, item.answers, {}); res.input = text; finish(res); } }, "Vérifier");
  row.append(ctx.exam ? idk : clear, sub);
  body.append(line, bank, row);
  function draw() {
    line.replaceChildren(...placed.map((t) => el("button", { class: "tile-w placed", type: "button", onclick: () => { placed.splice(placed.indexOf(t), 1); draw(); } }, t.t)));
    if (!placed.length) line.append(el("span", { class: "tph" }, "Touchez les mots dans l’ordre"));
    bank.replaceChildren(...item.tiles.filter((t) => !placed.includes(t)).map((t) => el("button", { class: "tile-w", type: "button", onclick: () => { placed.push(t); draw(); } }, t.t)));
    sub.disabled = !placed.length;
  }
  draw();
  function finish(res) {
    if (R.fb && !ctx.exam) return;
    bank.querySelectorAll("button").forEach((b) => (b.disabled = true)); line.querySelectorAll("button").forEach((b) => (b.disabled = true));
    if (ctx.exam) return ctx.onDone(res);
    sessionAnswer(body, item, res, [row, bank]);
  }
}

/* ---------- Résumé de séance ---------- */
function viewSummary() {
  const n = R.st.reduce((a, s) => a + s.n, 0), ok = R.st.reduce((a, s) => a + s.ok, 0);
  const mins = Math.round((todaySecs() - R.t0) / 60), total = Math.round(todaySecs() / 60);
  const t = today();
  const dueTomorrow = Object.values(S.cards).filter((c) => c.d <= t + 1).length;
  const cu = currentUnit(), ns = cu ? nextStep(cu) : null;
  const goalMet = todaySecs() >= goalSecs();
  return el("div", { class: "page summary" },
    el("p", { class: "eyebrow" }, goalMet ? "Objectif du jour atteint" : "Séance enregistrée"),
    el("h1", { class: "display" }, goalMet ? `${S.set.goal} minutes faites.` : `${total} minutes aujourd’hui.`),
    el("div", { class: "stats3" },
      statTile(String(n), "réponses"), statTile(n ? Math.round((ok / n) * 100) + " %" : "–", "de réussite"), statTile(String(R.newWords), R.newWords > 1 ? "mots nouveaux" : "mot nouveau")),
    el("div", { class: "card" }, el("p", { class: "eyebrow" }, "Demain"), el("p", { class: "lead" }, dueTomorrow ? `${dueTomorrow} mot${dueTomorrow > 1 ? "s" : ""} reviendront en révision.` : "Rien n’est dû : continuez avec de nouveaux mots."),
      streak() ? el("p", { class: "note" }, `Série en cours : ${streak()} jour${streak() > 1 ? "s" : ""}.`) : null),
    ns ? el("div", { class: "card" }, el("p", { class: "eyebrow" }, `Prochaine étape · unité ${cu.idx + 1}`), el("p", { class: "lead" }, ns.text), el("p", { class: "note" }, ns.detail)) : null,
    el("div", { class: "btnrow stack" },
      el("button", { class: "btn primary wide", type: "button", onclick: () => { R = null; route = "home"; applyPending(); render(); } }, "Terminer"),
      el("button", { class: "btn ghost wide", type: "button", onclick: () => startSession(true) }, "Pratiquer encore")));
}
const statTile = (v, l) => el("div", { class: "stat" }, el("strong", null, v), el("span", null, l));

/* ===================== Examens ===================== */
const SKILL = { v: "Vocabulaire", g: "Grammaire", t: "Traduction" };
function examBar(title, label, frac) {
  return el("header", { class: "sbar" },
    el("div", { class: "sbar-row" },
      el("button", { class: "icon", type: "button", "aria-label": "Abandonner", onclick: async () => { if (await confirmBox({ title: "Abandonner ?", text: "Les réponses de cet examen ne seront pas enregistrées.", ok: "Abandonner", cancel: "Continuer", danger: true })) { const back = R.kind === "check" ? "path" : "home"; R = null; route = back; render(); } } }, icon("close")),
      el("div", { class: "sbar-mid" }, el("strong", null, title), el("span", null, label)), el("div", { class: "clock" }, "")),
    el("div", { class: "segs" }, el("div", { class: "seg", style: "flex-grow:1" }, el("i", { style: `width:${Math.round(frac * 100)}%` }))));
}
function viewExam() {
  const root = el("div", { class: "sess" });
  const body = el("div", { class: "sbody" });
  if (R.kind === "placement") {
    const { q, opts } = placementQuestion();
    const n = R.stage * 6 + R.i + 1;
    root.append(examBar("Test de niveau", `Question ${n}`, (n - 1) / 24));
    const item = { kind: "mc", sub: SKILL[q.k], prompt: q.q, cloze: q.q.includes("___"), options: opts, _opts: opts, correct: q.o[q.a] };
    root.append(body);
    buildMC(body, item, { exam: true, onDone: (res) => placementAnswer(res.idk ? null : res.input) });
  } else {
    const item = R.items[R.i];
    root.append(examBar(`Contrôle · unité ${R.u.idx + 1}`, `Question ${R.i + 1} sur ${R.items.length}`, R.i / R.items.length));
    root.append(body);
    buildItem(body, item, { exam: true, onDone: (res) => checkpointAnswer(res) });
  }
  return root;
}
function viewPlacementResult() {
  const { pl, ans } = R.result;
  const su = UNITS[pl.startUnit];
  const wrong = ans.filter((a) => !a.ok);
  const sk = pl.skills;
  const rows = LEVELS.map((l, i) => {
    const s = pl.scores[i];
    return el("div", { class: "lvlrow" }, el("strong", null, l),
      el("div", { class: "dots", role: "img", "aria-label": s == null ? "non évalué" : `${s} sur 6` }, s == null ? el("span", { class: "dim" }, "non évalué") : Array.from({ length: 6 }, (_, k) => el("i", { class: k < s ? "on" : "" }))),
      el("span", { class: "sc" }, s == null ? "–" : `${s}/6`));
  });
  return el("div", { class: "page" },
    el("p", { class: "eyebrow" }, "Résultat du test de niveau"),
    el("div", { class: "levelhero" }, el("span", { class: "lv" }, pl.level === "A0" ? "A1" : pl.level), el("span", { class: "lvn" }, pl.level === "A0" ? "Vous démarrez" : LEVEL_NAME[pl.level])),
    el("p", { class: "lead" }, pl.level === "A0" ? "Le test place votre départ au tout début. C’est un bon point de départ." : `Estimation basée sur ${ans.length} questions. Les contrôles d’unité la confirmeront.`),
    pl.beyond ? el("p", { class: "note" }, "Vous dépassez le contenu actuel de l’app, qui va jusqu’à B1. Passez les contrôles d’unité pour les valider rapidement.") : null,
    el("section", { class: "card" }, el("h3", null, "Par niveau"), rows),
    el("section", { class: "card" }, el("h3", null, "Par compétence"),
      ["v", "g", "t"].map((k) => el("div", { class: "skillrow" }, el("span", null, SKILL[k]), el("div", { class: "bar" }, el("i", { style: `width:${sk[k].n ? Math.round((sk[k].ok / sk[k].n) * 100) : 0}%` })), el("span", { class: "sc" }, `${sk[k].ok}/${sk[k].n}`)))),
    el("section", { class: "card accent" }, el("p", { class: "eyebrow" }, "Votre départ"), el("h3", null, `Unité ${su.idx + 1} · ${su.fr}`),
      el("p", null, `Niveau ${su.lvl}. À 30 minutes par jour, comptez environ ${Math.max(1, Math.round((unitsOfLevel(su.lvl).length * 5) / 7))} semaines pour valider ${su.lvl}. Refaites ce test dans un mois pour mesurer l’écart.`)),
    wrong.length ? el("details", { class: "card" }, el("summary", null, `Revoir mes ${wrong.length} erreur${wrong.length > 1 ? "s" : ""}`),
      wrong.map((a) => el("div", { class: "rev" }, el("p", { class: "rq" }, a.q.q), el("p", { class: "ra" }, a.chosen ? ["Votre réponse : ", el("s", null, a.chosen)] : "Sans réponse"), el("p", { class: "rc" }, ["Bonne réponse : ", el("strong", null, a.q.o[a.q.a])]), el("p", { class: "rw" }, md(a.q.w))))) : null,
    el("div", { class: "btnrow stack" },
      el("button", { class: "btn primary wide", type: "button", onclick: () => { R = null; startSession(false); } }, "Commencer ma première séance"),
      el("button", { class: "btn ghost wide", type: "button", onclick: () => { R = null; route = "path"; render(); } }, "Voir mon parcours")));
}
function viewCheckResult() {
  const { ok, n, score, passed } = R.result, u = R.u;
  const wrong = R.ans.filter((a) => !a.ok);
  const nextU = UNITS[u.idx + 1];
  return el("div", { class: "page" },
    el("p", { class: "eyebrow" }, `Contrôle · unité ${u.idx + 1}`),
    el("h1", { class: "display" }, passed ? "Unité validée." : "Pas encore."),
    el("div", { class: "levelhero" }, el("span", { class: "lv" }, `${ok}/${n}`), el("span", { class: "lvn" }, `${Math.round(score * 100)} % · seuil 80 %`)),
    el("p", { class: "lead" }, passed ? `« ${u.fr} » est validée. ${nextU ? "La suivante vous attend dans le parcours." : "C’est la dernière unité du programme actuel."}` : "Il manque quelques points. Revoyez les erreurs ci-dessous, faites une séance, puis retentez."),
    wrong.length ? el("section", { class: "card" }, el("h3", null, "À revoir"),
      wrong.map((a) => { const it = a.item; const exp = it.kind === "mc" ? it.correct : it.model || it.answers[0]; return el("div", { class: "rev" }, el("p", { class: "rq" }, it.prompt || ""), el("p", { class: "ra" }, a.input ? ["Votre réponse : ", el("s", null, a.input)] : "Sans réponse"), el("p", { class: "rc" }, ["Attendu : ", el("strong", null, exp)]), it.why ? el("p", { class: "rw" }, md(it.why)) : null); })) : null,
    el("div", { class: "btnrow stack" },
      passed ? el("button", { class: "btn primary wide", type: "button", onclick: () => { R = null; route = "path"; render(); } }, "Retour au parcours") : el("button", { class: "btn primary wide", type: "button", onclick: () => startCheckpoint(u) }, "Retenter le contrôle"),
      !passed ? el("button", { class: "btn ghost wide", type: "button", onclick: () => { R = null; route = "home"; render(); } }, "Retour à l’accueil") : null));
}
