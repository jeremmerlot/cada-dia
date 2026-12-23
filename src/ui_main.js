/* ===================== Écrans : accueil, parcours, progrès ===================== */
let ctxUnit = null;
const TABS = [["home", "Aujourd’hui"], ["path", "Parcours"], ["progress", "Progrès"]];
const TAB_ICONS = {
  home: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5l3.5 4.5-3.5 4.500-3.500-4.500z" fill="currentColor"/></svg>',
  path: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3.500" y="3.500" width="7" height="7" rx="1.800" fill="currentColor"/><rect x="13.500" y="3.500" width="7" height="7" rx="1.800" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3.500" y="13.500" width="7" height="7" rx="1.800" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13.500" y="13.500" width="7" height="7" rx="1.800" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  progress: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 19V11M12 19V5M19 19v-9" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>'
};
function buildTabs() {
  const nav = $("#tabs"); nav.replaceChildren();
  TABS.forEach(([id, label]) => nav.append(el("button", { type: "button", "data-tab": id, onclick: () => go(id) }, svgEl(TAB_ICONS[id]), el("span", null, label))));
}
function go(r, u) { if (u) ctxUnit = u; route = r; render(); window.scrollTo(0, 0); }

function render() {
  const v = $("#view"); v.replaceChildren();
  if (R) R.keys = null;
  document.body.dataset.route = route;
  const map = { welcome: viewWelcome, home: viewHome, path: viewPath, unit: viewUnit, progress: viewProgress, session: viewSession, summary: viewSummary, exam: viewExam, "placement-result": viewPlacementResult, "check-result": viewCheckResult };
  v.append((map[route] || viewHome)());
  const tabbed = ["home", "path", "unit", "progress"].includes(route);
  $("#tabs").hidden = !tabbed;
  const cur = route === "unit" ? "path" : route;
  $("#tabs").querySelectorAll("button").forEach((b) => { if (b.dataset.tab === cur) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
}
function refreshIdleView() { if (!R && ["home", "path", "progress", "unit"].includes(route)) render(); }
function onSyncChange() { const b = $("#syncbadge"); if (b) b.replaceWith(syncBadge()); }
function syncBadge() {
  const m = { sync: "Sauvegardé dans votre compte", local: "Sauvegarde locale uniquement (cet appareil)", error: "Échec de la dernière synchronisation, réessai à la prochaine action" };
  return el("p", { id: "syncbadge", class: "note" }, m[remote.status] || m.local);
}
const head = (right) => el("header", { class: "top" }, el("div", { class: "word" }, "cada ", el("em", null, "día")), right || null);
const streakChip = () => { const n = streak(); return el("div", { class: "chip", title: "Jours consécutifs avec au moins 10 minutes" }, tileSVG(n ? 1 : 0.2, !!n, 18), el("span", null, n ? `${n} jour${n > 1 ? "s" : ""} de suite` : "Aucune série")); };

/* ---------- Bienvenue ---------- */
function viewWelcome() {
  return el("div", { class: "page welcome" },
    el("div", { class: "wtiles", "aria-hidden": "true" }, [0.2, 0.55, 1, 0.8].map((p, i) => tileSVG(p, i === 2, 72))),
    el("h1", { class: "display big" }, "30 minutes d’espagnol, ", el("em", null, "chaque jour.")),
    el("p", { class: "lead" }, "Du français vers l’espagnol. Un test place votre niveau, puis une séance quotidienne en cinq blocs vous fait avancer d’unité en unité."),
    el("ol", { class: "steps" },
      el("li", null, el("strong", null, "Test de niveau"), el("span", null, "24 questions au maximum, environ 8 minutes.")),
      el("li", null, el("strong", null, "Séance de 30 minutes"), el("span", null, "Révision, mots nouveaux, grammaire, traduction, écoute.")),
      el("li", null, el("strong", null, "Douze unités, A1 à B1"), el("span", null, "Chacune se valide par un contrôle à 80 %."))),
    el("div", { class: "btnrow stack" },
      el("button", { class: "btn primary wide", type: "button", onclick: startPlacement }, "Faire le test de niveau"),
      el("button", { class: "btn ghost wide", type: "button", onclick: skipPlacement }, "Commencer à zéro, niveau A1")),
    el("p", { class: "note" }, "Votre progression est enregistrée automatiquement."));
}

/* ---------- Accueil ---------- */
function weekStrip() {
  const now = new Date(); const dow = (now.getDay() + 6) % 7;
  const mon = addDays(ymd(), -dow);
  const lbl = ["L", "M", "M", "J", "V", "S", "D"];
  return el("div", { class: "week", role: "list", "aria-label": "Cette semaine" }, lbl.map((l, i) => {
    const d = addDays(mon, i), s = S.days[d] ? S.days[d].s : 0, f = Math.min(1, s / goalSecs()), isT = d === ymd(), fut = d > ymd();
    const C = 2 * Math.PI * 15;
    return el("div", { class: "wd" + (isT ? " today" : "") + (fut ? " fut" : ""), role: "listitem", "aria-label": `${fmtDate(d, { weekday: "long" })} : ${Math.round(s / 60)} minutes` },
      svgEl(`<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><circle cx="20" cy="20" r="15" class="ring-bg"/>${f > 0 ? `<circle cx="20" cy="20" r="15" class="ring" stroke-dasharray="${(f * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 20 20)"/>` : ""}${f >= 1 ? '<path d="M13 20.500l4.500 4.500 9-9.500" class="ring-ok"/>' : ""}</svg>`),
      el("span", null, l));
  }));
}
function viewHome() {
  const t = ymd(), secs = todaySecs(), goal = goalSecs();
  const P = S.plan && S.plan.date === t ? S.plan : null;
  const done = secs >= goal, started = secs > 0 || (P && P.started.some(Boolean));
  const mins = Math.floor(secs / 60), left = Math.max(0, Math.ceil((goal - secs) / 60));
  const cu = currentUnit(), nowT = today();
  const due = Object.values(S.cards).filter((c) => isDueCard(c, nowT)).length;
  const blocks = BLOCKS.slice(0, NB).map((b, i) => {
    const state = done || (P && i < P.blk) ? "done" : P && i === P.blk && started ? "cur" : "todo";
    return el("li", { class: state }, tileSVG(state === "done" ? 1 : state === "cur" ? 0.55 : 0.15, state === "done", 34),
      el("span", { class: "bn" }, b.name), el("span", { class: "bm" }, `${Math.round(blockBase(i) / 60)} min`), state === "done" ? el("span", { class: "sr" }, " (terminé)") : null);
  });
  const level = S.placement && S.placement.level;
  const old = S.placement && !S.placement.skipped && dnum(t) - dnum(S.placement.date) > 28;
  const hero = el("section", { class: "hero" },
    el("p", { class: "eyebrow" }, fmtDate(t, { weekday: "long", day: "numeric", month: "long" })),
    el("h1", { class: "display" }, done ? "Objectif atteint." : `${S.set.goal} minutes d’espagnol.`),
    el("p", { class: "lead" }, done ? `${mins} minutes aujourd’hui. Beau travail.` : started ? `${mins} min faites, ${left} min restantes.` : "Cinq blocs, du français vers l’espagnol."),
    el("div", { class: "bar thick", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(S.set.goal), "aria-valuenow": String(Math.min(mins, S.set.goal)), "aria-label": "Minutes du jour" }, el("i", { style: `width:${Math.min(100, Math.round((secs / goal) * 100))}%` })),
    el("ol", { class: "blocks" }, blocks),
    due ? el("p", { class: "note" }, `${due} mot${due > 1 ? "s" : ""} à réviser aujourd’hui.`) : null,
    el("button", { class: "btn primary wide", type: "button", onclick: () => startSession(done) }, done ? "Pratiquer encore" : started ? "Reprendre la séance" : "Commencer la séance"));
  const next = cu ? (() => { const st = unitStats(cu), ns = nextStep(cu), lp = levelProgress(cu.lvl);
    return el("section", { class: "card next" },
      el("div", { class: "next-h" }, tileSVG(st.prog, false, 56), el("div", null, el("p", { class: "eyebrow" }, `Prochaine étape · unité ${cu.idx + 1} sur ${UNITS.length}`), el("h2", null, cu.fr))),
      el("p", { class: "lead" }, ns.text), el("p", { class: "note" }, ns.detail),
      el("div", { class: "bar", "aria-hidden": "true" }, el("i", { style: `width:${Math.round(st.prog * 100)}%` })),
      el("p", { class: "note" }, `${cu.lvl} : ${lp.done} unité${lp.done > 1 ? "s" : ""} validée${lp.done > 1 ? "s" : ""} sur ${lp.total}. Environ ${weeksLeft()} semaine${weeksLeft() > 1 ? "s" : ""} à ce rythme.`),
      el("div", { class: "btnrow" }, ns.key === "check" ? el("button", { class: "btn primary", type: "button", onclick: () => startCheckpoint(cu) }, "Passer le contrôle") : null,
        el("button", { class: "btn ghost", type: "button", onclick: () => go("unit", cu) }, "Voir l’unité")));
  })() : el("section", { class: "card next" }, el("h2", null, "Programme terminé."), el("p", { class: "lead" }, "Les douze unités sont validées. De nouvelles unités B2 arriveront ensuite."));
  return el("div", { class: "page" }, head(streakChip()), hero, old ? el("section", { class: "card" }, el("p", { class: "eyebrow" }, "Faire le point"), el("p", { class: "lead" }, `Dernier test de niveau : ${level}, il y a ${dnum(t) - dnum(S.placement.date)} jours.`), el("button", { class: "btn ghost", type: "button", onclick: startPlacement }, "Refaire le test")) : null, next, el("section", { class: "card" }, el("p", { class: "eyebrow" }, "Cette semaine"), weekStrip()));
}

/* ---------- Parcours ---------- */
function unitTile(u) {
  const st = unitStats(u), cu = currentUnit();
  const state = st.validated ? "done" : cu && cu.idx === u.idx ? "cur" : u.idx < startUnit() ? "todo" : "todo";
  const label = st.placed ? "Validée par le test" : st.validated ? "Validée" : st.intro ? `${st.intro}/${st.total} mots` : "À débuter";
  return el("button", { class: "unit " + state, type: "button", onclick: () => go("unit", u), "aria-label": `Unité ${u.idx + 1}, ${u.fr}. ${label}` },
    tileSVG(st.prog, st.validated, 64),
    el("span", { class: "u-num" }, `Unité ${u.idx + 1}`), el("span", { class: "u-title" }, u.fr),
    el("span", { class: "u-st" }, state === "cur" ? el("b", null, "En cours · ") : null, label));
}
function viewPath() {
  const wrap = el("div", { class: "page" }, head(), el("h1", { class: "display sm" }, "Parcours"), el("p", { class: "lead" }, "Douze unités, trois niveaux. Une unité est validée quand vous réussissez son contrôle à 80 %."));
  ["A1", "A2", "B1"].forEach((l) => {
    const lp = levelProgress(l), us = unitsOfLevel(l);
    wrap.append(el("section", { class: "level" },
      el("div", { class: "lvl-h" }, el("h2", null, el("span", { class: "lv-s" }, l), " ", LEVEL_NAME[l]), el("span", { class: "note" }, `${lp.done}/${lp.total} validées`)),
      el("div", { class: "bar", "aria-hidden": "true" }, el("i", { style: `width:${Math.round((lp.done / lp.total) * 100)}%` })),
      el("div", { class: "ugrid" }, us.map(unitTile))));
  });
  wrap.append(el("section", { class: "level soon" }, el("div", { class: "lvl-h" }, el("h2", null, el("span", { class: "lv-s" }, "B2"), " ", LEVEL_NAME.B2), el("span", { class: "note" }, "À venir")),
    el("p", { class: "note" }, "Les unités B2 ne sont pas encore dans l’app. Le test de niveau les évalue déjà.")));
  return wrap;
}
function viewUnit() {
  const u = ctxUnit || UNITS[0], st = unitStats(u), ns = nextStep(u);
  const crit = [
    [st.intro >= st.total, `Découvrir les ${st.total} mots`, `${st.intro}/${st.total}`],
    [st.solid >= st.need, `Rendre ${st.need} mots solides`, `${st.solid}/${st.need}`],
    [st.gOk, "Grammaire à 80 % sur 10 réponses", st.gn ? `${Math.round((st.gk / st.gn) * 100)} % sur ${st.gn}` : "0 réponse"],
    [st.best >= 0.8 || st.placed, "Contrôle d’unité à 80 %", st.placed ? "validée par le test" : st.attempts ? `meilleur : ${Math.round(st.best * 100)} %` : "pas encore passé"]
  ];
  return el("div", { class: "page" },
    el("header", { class: "top" }, el("button", { class: "icon", type: "button", "aria-label": "Retour au parcours", onclick: () => go("path") }, icon("back")), el("div", { class: "word" }, `unité ${u.idx + 1}`), el("span", { class: "lv-s" }, u.lvl)),
    el("div", { class: "unit-hero" }, tileSVG(st.prog, st.validated, 84), el("div", null, el("h1", { class: "display sm" }, u.fr), el("p", { class: "note it" }, u.t))),
    el("section", { class: "card" }, el("h3", null, "À la fin de l’unité, vous saurez"), el("ul", { class: "goals" }, u.goals.map((g) => el("li", null, g)))),
    el("section", { class: "card" }, el("h3", null, "Étapes de validation"),
      el("ul", { class: "crit" }, crit.map(([ok, t, v]) => el("li", { class: ok ? "ok" : "" }, el("span", { class: "mk" }, ok ? icon("check") : el("i", null)), el("span", { class: "ct" }, t, ok ? el("span", { class: "sr" }, " (fait)") : null), el("span", { class: "cv" }, v)))),
      el("div", { class: "btnrow stack" },
        el("button", { class: "btn " + (ns.key === "check" || st.validated ? "primary" : "ghost") + " wide", type: "button", onclick: () => startCheckpoint(u) }, st.validated ? "Repasser le contrôle" : "Passer le contrôle (12 questions)"),
        !st.validated && ns.key !== "check" ? el("p", { class: "note" }, "Vous pouvez tenter le contrôle à tout moment pour valider l’unité plus vite.") : null)),
    el("details", { class: "card" }, el("summary", null, `Vocabulaire (${u.words.length} mots)`),
      el("ul", { class: "wlist" }, u.words.map((w) => el("li", null, el("div", null, el("strong", null, w.es), el("span", null, w.fr)), speakBtn(w.es, { small: true }))))),
    el("details", { class: "card" }, el("summary", null, `Grammaire : ${u.g.t}`), el("div", { class: "gbody" }, renderGrammar(u.g.b))));
}

/* ---------- Progrès ---------- */
function minutesChart() {
  const days = Array.from({ length: 14 }, (_, i) => addDays(ymd(), i - 13));
  const vals = days.map((d) => Math.round(((S.days[d] && S.days[d].s) || 0) / 60));
  const goal = S.set.goal, yMax = Math.max(30, Math.ceil(Math.max(goal, ...vals) / 15) * 15);
  const Wd = 340, H = 176, pl = 28, pr = 44, pt = 14, pb = 28, iw = Wd - pl - pr, ih = H - pt - pb, band = iw / 14, bw = Math.min(14, band - 5);
  const y = (v) => pt + ih - (v / yMax) * ih;
  const step = yMax <= 60 ? 15 : 30, ticks = []; for (let tv = 0; tv <= yMax; tv += step) ticks.push(tv);
  let g = "";
  ticks.forEach((tv) => { g += `<line x1="${pl}" x2="${Wd - pr}" y1="${y(tv)}" y2="${y(tv)}" class="gl"/><text x="${pl - 6}" y="${y(tv) + 4}" text-anchor="end" class="ax">${tv}</text>`; });
  let bars = "", hits = "", xl = "";
  days.forEach((d, i) => {
    const x = pl + i * band + (band - bw) / 2, v = vals[i], top = y(v), y0 = y(0), h = y0 - top, isT = i === 13;
    if (v > 0) bars += h > 6 ? `<path d="M${x},${y0}V${top + 4}Q${x},${top} ${x + 4},${top}H${x + bw - 4}Q${x + bw},${top} ${x + bw},${top + 4}V${y0}Z" class="bar-m${isT ? " now" : ""}"/>` : `<rect x="${x}" y="${top}" width="${bw}" height="${h}" class="bar-m${isT ? " now" : ""}"/>`;
    if (i % 2 === 1) xl += `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle" class="ax">${Number(d.slice(8))}</text>`;
    if (isT && v > 0) xl += `<text x="${x + bw / 2}" y="${top - 5}" text-anchor="middle" class="val">${v}</text>`;
    hits += `<rect x="${pl + i * band}" y="${pt}" width="${band}" height="${ih + pb - 6}" class="hit" tabindex="0" data-i="${i}" role="img" aria-label="${fmtDate(d, { weekday: "long", day: "numeric", month: "long" })} : ${v} minutes"/>`;
  });
  const ref = `<line x1="${pl}" x2="${Wd - pr}" y1="${y(goal)}" y2="${y(goal)}" class="ref"/><text x="${Wd - pr + 5}" y="${y(goal) + 4}" class="ax">${goal} min</text>`;
  const svg = svgEl(`<svg viewBox="0 0 ${Wd} ${H}" class="mchart" role="group" aria-label="Minutes par jour sur 14 jours">${g}${bars}${ref}${xl}${hits}</svg>`);
  const tip = el("div", { class: "tip-c", hidden: true, role: "presentation" });
  const wrap = el("div", { class: "chart" }, svg, tip);
  const show = (i) => { tip.hidden = false; tip.textContent = `${fmtDate(days[i], { weekday: "short", day: "numeric", month: "short" })} · ${vals[i]} min`; tip.style.left = `${((pl + i * band + band / 2) / Wd) * 100}%`; tip.style.top = `${(Math.min(y(vals[i]), y(0) - 8) / H) * 100}%`; };
  svg.querySelectorAll(".hit").forEach((h) => { const i = +h.dataset.i; h.addEventListener("pointerenter", () => show(i)); h.addEventListener("focus", () => show(i)); h.addEventListener("pointerleave", () => (tip.hidden = true)); h.addEventListener("blur", () => (tip.hidden = true)); });
  const table = el("details", { class: "tview" }, el("summary", null, "Voir le tableau"), el("table", null, el("thead", null, el("tr", null, el("th", null, "Jour"), el("th", null, "Minutes"))),
    el("tbody", null, days.slice().reverse().map((d, k) => el("tr", null, el("td", null, fmtDate(d, { weekday: "short", day: "numeric", month: "short" })), el("td", null, String(vals[13 - k])))))));
  return el("div", null, wrap, el("p", { class: "note" }, "Ligne pointillée : votre objectif quotidien."), table);
}
function memoryBar() {
  const counts = { new: 0, learning: 0, solid: 0, mastered: 0 };
  ALLW.forEach((w) => counts[stageOf(S.cards[w.id])]++);
  const parts = [["learning", "En cours", "Revus une ou deux fois"], ["solid", "Solides", "Rappel réussi sur plusieurs jours"], ["mastered", "Acquis", "Rappel réussi à plus de deux semaines"]];
  const tot = ALLW.length;
  const bar = el("div", { class: "mem", role: "img", "aria-label": parts.map(([k, n]) => `${n} : ${counts[k]}`).join(", ") + `, pas encore vus : ${counts.new}` },
    parts.map(([k, n, d]) => counts[k] ? el("div", { class: "m-" + k, style: `flex-grow:${counts[k]}`, title: `${n} : ${counts[k]}` }) : null), counts.new ? el("div", { class: "m-new", style: `flex-grow:${counts.new}`, title: `Pas encore vus : ${counts.new}` }) : null);
  const legend = el("ul", { class: "legend" }, [...parts, ["new", "Pas encore vus", "Mots du programme pas encore découverts"]].map(([k, n]) => el("li", null, el("i", { class: "sw m-" + k }), el("span", null, n), el("strong", null, String(counts[k])))));
  return el("div", null, bar, legend, el("p", { class: "note" }, `${tot} mots dans le programme.`));
}
function viewProgress() {
  const wk = Array.from({ length: 7 }, (_, i) => addDays(ymd(), -i)).reduce((a, d) => a + ((S.days[d] && S.days[d].s) || 0), 0);
  const active = Object.values(S.days).filter((d) => d.s >= 600).length;
  const solid = ALLW.filter((w) => (S.cards[w.id] || { b: 0 }).b >= SOLID).length;
  const pl = S.placement;
  const wrap = el("div", { class: "page" }, head(streakChip()), el("h1", { class: "display sm" }, "Progrès"),
    el("div", { class: "stats3" }, statTile(String(Math.round(wk / 60)), "min sur 7 jours"), statTile(String(active), active > 1 ? "jours actifs" : "jour actif"), statTile(String(solid), "mots solides")),
    el("section", { class: "card" }, el("h3", null, "Minutes par jour"), minutesChart()),
    el("section", { class: "card" }, el("h3", null, "Mémoire des mots"), memoryBar()),
    el("section", { class: "card" }, el("h3", null, "Niveaux"),
      ["A1", "A2", "B1"].map((l) => { const lp = levelProgress(l); return el("div", { class: "lvlrow" }, el("strong", null, l), el("div", { class: "bar" }, el("i", { style: `width:${Math.round((lp.done / lp.total) * 100)}%` })), el("span", { class: "sc" }, `${lp.done}/${lp.total}`)); }),
      pl && !pl.skipped ? el("p", { class: "note" }, `Test de niveau du ${fmtDate(pl.date, { day: "numeric", month: "long" })} : ${pl.level === "A0" ? "départ à zéro" : pl.level}.`) : el("p", { class: "note" }, "Aucun test de niveau passé."),
      (S.history || []).length > 1 ? el("p", { class: "note" }, "Historique : " + S.history.map((h) => `${fmtDate(h.date, { day: "numeric", month: "short" })} ${h.level}`).join(" → ")) : null,
      el("button", { class: "btn ghost", type: "button", onclick: startPlacement }, "Refaire le test de niveau")),
    settingsCard());
  return wrap;
}
function settingsCard() {
  const goals = [15, 20, 30, 45, 60];
  const seg = el("div", { class: "segctl", role: "radiogroup", "aria-label": "Objectif quotidien" }, goals.map((g) => el("button", { type: "button", role: "radio", "aria-checked": String(S.set.goal === g), class: S.set.goal === g ? "on" : "", onclick: () => { S.set.goal = g; S.plan = null; persist(); render(); } }, `${g} min`)));
  const voice = el("label", { class: "check" }, el("input", { type: "checkbox", id: "voice", checked: S.set.voice, onchange: (e) => { S.set.voice = e.target.checked; persist(); } }), el("span", null, "Voix espagnole" + (canSpeak() ? "" : " (indisponible sur cet appareil)")));
  const ta = el("textarea", { class: "inp area", id: "bk", rows: "3", "aria-label": "Sauvegarde de votre progression", placeholder: "Collez ici une sauvegarde pour la restaurer" });
  return el("section", { class: "card" }, el("h3", null, "Réglages"),
    el("p", { class: "fb-label" }, "Objectif quotidien"), seg, voice, syncBadge(),
    el("p", { class: "fb-label" }, "Sauvegarde manuelle"), ta,
    el("div", { class: "btnrow" },
      el("button", { class: "btn ghost", type: "button", onclick: async () => { const txt = JSON.stringify(S); ta.value = txt; ta.select(); try { await navigator.clipboard.writeText(txt); } catch (e) { /* copie manuelle */ } } }, "Exporter"),
      el("button", { class: "btn ghost", type: "button", onclick: async () => { try { const o = JSON.parse(ta.value); if (!o || o.v !== 1) throw new Error("format"); if (await confirmBox({ title: "Restaurer cette sauvegarde ?", text: "Elle remplace votre progression actuelle.", ok: "Restaurer", danger: true })) { S = Object.assign(blank(), o); persist(); render(); } } catch (e) { ta.setCustomValidity("Sauvegarde invalide"); ta.reportValidity(); ta.setCustomValidity(""); } } }, "Importer")),
    el("button", { class: "btn danger wide", type: "button", onclick: async () => { if (await confirmBox({ title: "Tout effacer ?", text: "Votre progression, vos minutes et votre niveau seront supprimés. Cette action est définitive.", ok: "Effacer", danger: true })) { const keepSet = S.set; S = Object.assign(blank(), { set: keepSet }); persist(); route = "welcome"; render(); } } }, "Effacer ma progression"));
}

/* ---------- Clavier ---------- */
addEventListener("keydown", (e) => {
  if (!R) return;
  if (e.key === "Enter" && R.mode === "session" && R.fb) { const n = $("#next"); if (n && document.activeElement !== n) { e.preventDefault(); n.click(); } }
  if (/^[1-4]$/.test(e.key) && R.keys && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) R.keys(Number(e.key));
});

/* ---------- Démarrage ---------- */
function boot() {
  buildTabs();
  route = S.placement || S.skipped ? "home" : "welcome";
  render();
  bootRemote(); bootTts();
}
