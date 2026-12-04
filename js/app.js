(function () {
  "use strict";
  const { CHAPTERS, LEVELS, TASKS, SOLUTION_WORD, WORD_BREAKS, DOOR_TO_POS } = window.NV;
  const STORE_KEY = "nv-adventskalender-v1";
  const ORDER = [13, 2, 20, 7, 17, 9, 4, 22, 11, 1, 15, 24, 8, 19, 3, 12, 23, 6, 16, 10, 21, 5, 18, 14];
  const P_HINT_START = "Ergebnis als Dezimalzahl";
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, root = document) => root.querySelector(sel);
  const byId = (id) => TASKS.find((t) => t.id === id);
  const chapter = (id) => CHAPTERS.find((c) => c.id === id);

  /* ---------------- Zustand ---------------- */
  let state = load();
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { doors: {} }; }
    catch (e) { return { doors: {} }; }
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* privat */ } }
  function ds(id) {
    if (!state.doors[id]) state.doors[id] = { seen: false, solved: false, solutionShown: false, hints: 0, ph: {}, tried: false, answers: {} };
    if (!state.doors[id].ph) state.doors[id].ph = {};
    return state.doors[id];
  }
  const isDone = (id) => { const d = state.doors[id]; return !!d && (d.solved || d.solutionShown); };

  /* ---------------- Mathe rendern ---------------- */
  function renderMath(el) {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(el, {
      delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }],
      throwOnError: false
    });
  }

  /* ---------------- Zahlen ---------------- */
  const fmtDE = (x, d = 2) => {
    const s = (Math.round(x * 10 ** d) / 10 ** d).toString();
    return s.replace(".", ",");
  };
  function parseNum(raw) {
    if (raw == null) return NaN;
    let s = String(raw).trim().replace(/\s+/g, "").replace(/−/g, "-").replace(/,/g, ".");
    if (!s) return NaN;
    const pct = s.includes("%");
    s = s.replace(/[^0-9.\-\/]/g, "");
    let v;
    if (s.includes("/")) {
      const [a, b] = s.split("/");
      v = parseFloat(a) / parseFloat(b);
    } else {
      if ((s.match(/\./g) || []).length > 1) return NaN;
      v = parseFloat(s);
    }
    if (!isFinite(v)) return NaN;
    return pct ? v / 100 : v;
  }
  function checkNum(part, raw) {
    const v = parseNum(raw);
    if (isNaN(v)) return { ok: false, msg: "Bitte gib eine Zahl ein (Komma oder Punkt erlaubt)." };
    const isProb = part.hint && part.hint.startsWith(P_HINT_START);
    const cands = [v];
    if (isProb && v > 1 && !String(raw).includes("%")) cands.push(v / 100); // z. B. „10,6“ als Prozent gemeint
    for (const c of cands) if (Math.abs(c - part.ans) <= part.tol + 1e-12) return { ok: true, msg: "Richtig! ✓" };
    for (const c of cands) if (Math.abs(c - part.ans) <= part.tol * 6) return { ok: false, msg: "Fast! Prüfe deine Rundung bzw. die Genauigkeit." };
    return { ok: false, msg: "Leider noch nicht richtig. Schau dir einen Tipp an!" };
  }

  /* ---------------- Funktionsgraphen (SVG) ---------------- */
  function plotSVG(p) {
    const W = 560, H = 300, L = 52, R = 18, T = 16, B = 40;
    const X = (x) => L + ((x - p.xmin) / (p.xmax - p.xmin)) * (W - L - R);
    const Y = (y) => H - B - ((y - p.ymin) / (p.ymax - p.ymin)) * (H - T - B);
    const dec = (v) => (Math.abs(v) < 1e-12 ? "0" : String(+v.toFixed(3)).replace(".", ","));
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Funktionsgraph" font-family="system-ui, sans-serif" font-size="12">`;
    if (p.grid) {
      if (p.xminor) for (let x = Math.ceil(p.xmin / p.xminor) * p.xminor; x <= p.xmax + 1e-9; x += p.xminor)
        s += `<line x1="${X(x)}" y1="${Y(p.ymin)}" x2="${X(x)}" y2="${Y(p.ymax)}" stroke="#e8e2d6" stroke-width="1"/>`;
      if (p.yminor) for (let y = p.ymin + p.yminor; y <= p.ymax + 1e-9; y += p.yminor)
        s += `<line x1="${X(p.xmin)}" y1="${Y(y)}" x2="${X(p.xmax)}" y2="${Y(y)}" stroke="#e8e2d6" stroke-width="1"/>`;
    }
    for (const y of p.yticks || []) {
      s += `<line x1="${X(p.xmin)}" y1="${Y(y)}" x2="${X(p.xmax)}" y2="${Y(y)}" stroke="#d6cdbb" stroke-width="1" stroke-dasharray="${p.grid ? "" : "3 4"}"/>`;
      s += `<text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end" fill="#555">${dec(y)}</text>`;
    }
    const x0 = p.xmin <= 0 && p.xmax >= 0 ? X(0) : L;
    s += `<line x1="${L}" y1="${Y(0)}" x2="${W - R + 6}" y2="${Y(0)}" stroke="#333" stroke-width="1.4"/>`;
    s += `<polygon points="${W - R + 10},${Y(0)} ${W - R + 2},${Y(0) - 4} ${W - R + 2},${Y(0) + 4}" fill="#333"/>`;
    s += `<line x1="${x0}" y1="${H - B}" x2="${x0}" y2="${T - 6}" stroke="#333" stroke-width="1.4"/>`;
    s += `<polygon points="${x0},${T - 10} ${x0 - 4},${T - 2} ${x0 + 4},${T - 2}" fill="#333"/>`;
    for (const x of p.xticks || []) {
      s += `<line x1="${X(x)}" y1="${Y(0) - 4}" x2="${X(x)}" y2="${Y(0) + 4}" stroke="#333"/>`;
      s += `<text x="${X(x)}" y="${Y(0) + 18}" text-anchor="middle" fill="#333">${dec(x)}</text>`;
    }
    if (p.xlabel) s += `<text x="${W - R}" y="${Y(0) - 8}" text-anchor="end" fill="#333" font-style="italic">${p.xlabel}</text>`;
    if (p.ylabel) s += `<text x="${x0 + 8}" y="${T + 4}" fill="#333" font-style="italic">${p.ylabel}</text>`;
    p.fns.forEach((f, i) => {
      const n = 500; let d = "";
      for (let k = 0; k <= n; k++) {
        const x = p.xmin + ((p.xmax - p.xmin) * k) / n;
        const y = Math.min(Math.max(f.fn(x), p.ymin), p.ymax * 1.05);
        d += (k ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1);
      }
      s += `<path d="${d}" fill="none" stroke="${f.color}" stroke-width="2.6" stroke-linejoin="round"/>`;
      if (f.label) s += `<text x="${W - R - 8}" y="${T + 14 + i * 18}" text-anchor="end" fill="${f.color}" font-weight="700">${f.label}</text>`;
    });
    return s + "</svg>";
  }

  /* ---------------- Kalender ---------------- */
  let filter = 0;
  function renderFilters() {
    const nav = $("#filters");
    const btns = [{ id: 0, label: "Alle Türchen" }].concat(CHAPTERS.map((c) => ({ id: c.id, label: `Kapitel ${c.id}: ${c.short}`, color: c.color })));
    nav.innerHTML = btns.map((b) => `<button data-f="${b.id}" class="${b.id === filter ? "active" : ""}">${b.color ? `<span class="dot" style="background:${b.color}"></span>` : ""}${b.label}</button>`).join("");
    nav.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { filter = +b.dataset.f; renderFilters(); renderCalendar(); }));
  }

  function rewardIcon(t) {
    const r = t.reward;
    return r.type === "motif" ? r.emoji : r.type === "joke" ? "😂" : r.type === "fact" ? "💡" : r.type === "snow" ? "❄️" : "🎉";
  }

  function renderCalendar() {
    const cal = $("#calendar");
    const ids = filter ? TASKS.filter((t) => t.ch === filter).map((t) => t.id) : ORDER;
    cal.innerHTML = ids.map((id) => {
      const t = byId(id), c = chapter(t.ch), d = state.doors[id] || {};
      const cls = ["door", d.solved ? "solved" : "", d.seen ? "seen" : ""].join(" ");
      return `<div class="door-wrap"><button class="${cls}" data-id="${id}" style="--dc:${c.color}" aria-label="Türchen ${id}: ${t.title} (${LEVELS[t.level].name}, Kapitel ${c.id})${d.solved ? ", gelöst" : ""}">
        <span class="inside"><span class="in-num">${id}</span>${d.solved ? rewardIcon(t) : "🎁"}</span>
        <span class="front"><span class="num">${id}</span><span class="stars">${LEVELS[t.level].stars}</span><span class="meta">${c.short}</span></span>
      </button></div>`;
    }).join("");
    cal.querySelectorAll(".door").forEach((b) => b.addEventListener("click", () => openDoor(+b.dataset.id, b)));
    renderStatus();
  }

  function renderStatus() {
    const solved = TASKS.filter((t) => state.doors[t.id] && state.doors[t.id].solved);
    $("#progress-text").textContent = `${solved.length} von 24 Türchen gelöst`;
    $("#progress-fill").style.width = (solved.length / 24) * 100 + "%";
    // Lösungswort
    const letters = Array(24).fill("");
    solved.forEach((t) => { const pos = DOOR_TO_POS[t.id]; letters[pos] = SOLUTION_WORD[pos]; });
    let html = `<span class="word">`;
    letters.forEach((l, i) => {
      html += `<span class="slot ${l ? "filled" : ""}" title="Buchstabe ${i + 1}">${l || ""}</span>`;
      if (WORD_BREAKS.includes(i + 1)) html += `</span><span class="word">`;
    });
    html += `</span>`;
    const sw = $("#solution-word");
    sw.innerHTML = html;
    sw.classList.toggle("complete", solved.length === 24);
    // Sammlung
    const col = $("#collection");
    col.innerHTML = solved.length
      ? solved.sort((a, b) => a.id - b.id).map((t) => `<span class="item ${t.reward.type}" data-id="${t.id}" title="Türchen ${t.id}: ${t.reward.name || ({ joke: "Mathewitz", fact: "Wusstest du?", confetti: "Konfetti", snow: "Schneefall" })[t.reward.type]}">${rewardIcon(t)}</span>`).join("")
      : `<span class="small">Noch leer – löse dein erstes Türchen!</span>`;
    col.querySelectorAll(".item").forEach((it) => it.addEventListener("click", () => showReward(byId(+it.dataset.id), true)));
  }

  /* ---------------- Türchen öffnen ---------------- */
  let current = null;
  function openDoor(id, btn) {
    const d = ds(id);
    const first = !d.seen;
    d.seen = true; save();
    if (btn && first && !reduceMotion) {
      btn.classList.add("opening");
      setTimeout(() => showTask(id), 550);
    } else showTask(id);
  }

  function showTask(id) {
    current = id;
    const t = byId(id), c = chapter(t.ch), lv = LEVELS[t.level], d = ds(id);
    const el = $("#task-content");
    el.innerHTML = `
      <div class="task-head">
        <span class="tag" style="background:${c.color}">Kapitel ${c.id}: ${c.title}</span>
        <span class="tag level">${lv.stars} ${lv.name} · ${lv.afb}</span>
        <div class="doorno">Türchen ${t.id}</div>
        <h2 id="task-title">${t.title}</h2>
      </div>
      <div class="intro">${t.intro}</div>
      ${t.plot ? `<div class="plot">${plotSVG(t.plot)}</div>` : ""}
      <form id="answer-form" autocomplete="off" onsubmit="return false">
        ${t.parts.map((p, i) => partHTML(t, p, i, d)).join("")}
      </form>
      <div class="actions">
        <button class="btn green" id="btn-check">✔ Antworten prüfen</button>
        <button class="btn ghost" id="btn-solution">📖 Lösungen anzeigen</button>
        <button class="btn ghost" id="btn-pdf">📄 Aufgabe & Lösung als PDF</button>
      </div>
      <div class="status-line" id="status-line"></div>
`;
    renderMath(el);
    $("#btn-check").addEventListener("click", () => checkAll(t));
    el.querySelectorAll(".btn-phint").forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.part, dd = ds(t.id), n = dd.ph[i] || 0;
      if (n < t.parts[i].hints.length) { dd.ph[i] = n + 1; save(); renderPartHints(t, i); updateButtons(t); }
    }));
    $("#btn-solution").addEventListener("click", () => { const dd = ds(t.id); dd.solutionShown = true; save(); renderSolution(t, true); updateButtons(t); });
    $("#btn-pdf").addEventListener("click", () => exportPdf([t.id], `Tuerchen_${String(t.id).padStart(2, "0")}_Normalverteilung.pdf`));
    el.querySelectorAll("input[type=text]").forEach((inp) => inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); checkAll(t); } }));
    // gespeicherte Antworten wiederherstellen
    t.parts.forEach((p, i) => {
      const a = d.answers[i];
      if (!a) return;
      if (p.type === "num") $(`#in-${i}`).value = a.value;
      else { const r = $(`input[name=mc-${i}][value="${a.value}"]`); if (r) r.checked = true; }
      if (a.correct) markPart(t, i, true, p.type === "num" ? "Richtig! ✓" : "Richtig! ✓");
    });
    t.parts.forEach((p, i) => renderPartHints(t, i));
    if (d.solutionShown) renderSolution(t, false);
    updateButtons(t);
    const modal = $("#task-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.scrollTop = 0;
    $(".close", modal).focus();
  }

  function partHTML(t, p, i, d) {
    const q = `<div class="q"><b class="lab">${p.label}</b>${p.q}</div>`;
    let body;
    if (p.type === "num") {
      body = `<div class="answer-row"><input type="text" inputmode="decimal" id="in-${i}" aria-label="Antwort ${p.label}" placeholder="Deine Antwort">
        ${p.hint ? `<span class="fmt">${p.hint}</span>` : ""}</div>`;
    } else {
      body = `<div class="options" role="radiogroup">${p.options.map((o, k) => `<label id="opt-${i}-${k}"><input type="radio" name="mc-${i}" value="${k}"><span>${o}</span></label>`).join("")}</div>`;
    }
    const hintBtn = p.hints.length ? `<button type="button" class="btn ghost small btn-phint" data-part="${i}">💡 Tipp zu ${p.label} <span class="hc" id="hc-${i}"></span></button>` : "";
    return `<div class="part" id="part-${i}">${q}${body}<div class="feedback" id="fb-${i}" aria-live="polite"></div>
      <div class="part-tools">${hintBtn}</div>
      <div class="hints" id="hints-${i}"></div>
      <div class="part-solution" id="sol-${i}"></div></div>`;
  }

  function markPart(t, i, ok, msg) {
    const part = $(`#part-${i}`), fb = $(`#fb-${i}`);
    fb.textContent = msg;
    fb.className = "feedback " + (ok ? "ok" : "bad");
    part.classList.toggle("correct", ok);
    const p = t.parts[i];
    if (p.type === "mc") {
      part.querySelectorAll("label").forEach((l) => l.classList.remove("right", "wrong"));
      const sel = part.querySelector("input:checked");
      if (sel) $(`#opt-${i}-${sel.value}`).classList.add(ok ? "right" : "wrong");
    }
    if (ok) part.querySelectorAll("input:not(.btn)").forEach((x) => (x.disabled = true));
  }

  function checkAll(t) {
    const d = ds(t.id);
    let anyInput = false;
    t.parts.forEach((p, i) => {
      if (d.answers[i] && d.answers[i].correct) return;
      if (p.type === "num") {
        const raw = $(`#in-${i}`).value;
        if (!raw.trim()) { markPart(t, i, false, "Noch keine Antwort eingegeben."); return; }
        anyInput = true;
        const res = checkNum(p, raw);
        d.answers[i] = { value: raw, correct: res.ok };
        markPart(t, i, res.ok, res.msg);
      } else {
        const sel = $(`input[name=mc-${i}]:checked`);
        if (!sel) { markPart(t, i, false, "Bitte wähle eine Antwort aus."); return; }
        anyInput = true;
        const ok = +sel.value === p.correct;
        d.answers[i] = { value: sel.value, correct: ok };
        markPart(t, i, ok, ok ? "Richtig! ✓" : "Das stimmt leider nicht. Versuch es noch einmal!");
      }
    });
    if (anyInput) d.tried = true;
    const allOk = t.parts.every((p, i) => d.answers[i] && d.answers[i].correct);
    const wasSolved = d.solved;
    if (allOk) d.solved = true;
    save();
    updateButtons(t);
    if (allOk && !wasSolved) {
      renderSolution(t, false);
      d.solutionShown = true; save();
      updateButtons(t);
      renderCalendar();
      setTimeout(() => showReward(t, false), 350);
    }
  }

  function renderPartHints(t, i) {
    const n = ds(t.id).ph[i] || 0, box = $(`#hints-${i}`);
    if (!box) return;
    box.innerHTML = t.parts[i].hints.slice(0, n).map((h, k) => `<div class="hint"><b class="hl">Tipp ${k + 1} zu ${t.parts[i].label}</b> ${h}</div>`).join("");
    renderMath(box);
  }

  // Zerlegt die Lösung in Abschnitte je Teilaufgabe (Schritte laut t.solFor, Merke-/Ergebnis-Kästen ans Ende)
  function splitSolution(t) {
    if (t._split) return t._split;
    const tpl = document.createElement("template");
    tpl.innerHTML = t.solution;
    const out = t.parts.map(() => ({ steps: [], tail: [] }));
    let li = 0;
    Array.from(tpl.content.children).forEach((node) => {
      if (node.tagName === "OL") {
        Array.from(node.children).forEach((item) => { const k = t.solFor[li++] ?? t.parts.length - 1; out[k].steps.push(item.outerHTML); });
      } else out[t.parts.length - 1].tail.push(node.outerHTML);
    });
    let lastLabel = null;
    t._split = out.map((o, i) => {
      let html = (o.steps.length ? `<ol class="steps">${o.steps.join("")}</ol>` : "") + o.tail.join("");
      if (!o.steps.length && lastLabel) html = `<p class="see-above">Die Lösung zu ${t.parts[i].label} steht oben bei der Lösung zu ${lastLabel}.</p>` + html;
      if (o.steps.length) lastLabel = t.parts[i].label;
      return html;
    });
    return t._split;
  }

  function renderSolution(t, scroll) {
    const parts = splitSolution(t);
    let first = null;
    parts.forEach((html, i) => {
      const box = $(`#sol-${i}`);
      if (!box || box.dataset.shown) return;
      box.dataset.shown = "1";
      box.innerHTML = `<div class="solution"><h4>Lösung zu ${t.parts[i].label}</h4>${html}</div>`;
      renderMath(box);
      if (!first) first = box;
    });
    if (scroll && first) first.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function updateButtons(t) {
    const d = ds(t.id);
    const sb = $("#btn-solution");
    if (!sb) return;
    let allHints = true;
    t.parts.forEach((p, i) => {
      const left = p.hints.length - (d.ph[i] || 0);
      if (left > 0) allHints = false;
      const hc = $(`#hc-${i}`);
      if (hc) { hc.textContent = `(${left} übrig)`; hc.parentElement.disabled = left <= 0; }
    });
    const canSolve = d.tried || allHints || d.solutionShown;
    sb.disabled = !canSolve || d.solutionShown;
    sb.title = canSolve ? "" : "Versuche dich zuerst selbst an der Aufgabe (oder schau dir alle Tipps an).";
    const pb = $("#btn-pdf");
    pb.disabled = !isDone(t.id);
    pb.title = pb.disabled ? "Der PDF-Download wird nach dem Lösen bzw. nach dem Anzeigen der Lösung freigeschaltet." : "";
    const sl = $("#status-line");
    if (d.solved) sl.textContent = "🎉 Türchen gelöst! Du kannst Aufgabe und Lösung jetzt als PDF herunterladen.";
    else if (d.solutionShown) sl.textContent = "Die Lösungen stehen jetzt direkt unter den Teilaufgaben. Du kannst trotzdem noch alle Antworten eintragen und das Türchen lösen.";
    else if (!canSolve) sl.textContent = "Die Lösung wird nach deinem ersten Lösungsversuch freigeschaltet.";
    else sl.textContent = "";
  }

  function closeModal() {
    $("#task-modal").hidden = true;
    document.body.style.overflow = "";
    current = null;
    renderCalendar();
  }

  /* ---------------- Belohnungen ---------------- */
  function showReward(t, replay) {
    const r = t.reward, pos = DOOR_TO_POS[t.id];
    let html = "";
    if (r.type === "confetti") {
      html = `<div class="big">🎉</div><h3>Konfetti-Regen!</h3><p>Super gemacht – Türchen ${t.id} ist gelöst.</p>`;
      runConfetti(false);
    } else if (r.type === "joke") {
      html = `<div class="big">😂</div><h3>Ein Mathewitz für dich</h3><div class="joke">${r.text}</div>`;
    } else if (r.type === "fact") {
      html = `<div class="big">💡</div><h3>Wusstest du schon?</h3><div class="joke">${r.text}</div>`;
    } else if (r.type === "motif") {
      html = `<div class="big">${r.emoji}</div><h3>${r.name}</h3><p>${r.text}</p>`;
      if (!replay) runConfetti(false, true);
    } else if (r.type === "snow") {
      html = `<div class="big">❄️</div><h3>Schneegestöber!</h3><p>${r.text}</p>`;
      snowBurst();
    }
    html += `<div class="letter">Dein Buchstabe für das Lösungswort:<br><b>${SOLUTION_WORD[pos]}</b><br><span class="small-muted">Position ${pos + 1} von 24</span></div>`;
    const solvedCount = TASKS.filter((x) => state.doors[x.id] && state.doors[x.id].solved).length;
    if (!replay && solvedCount === 24) {
      html += `<p><b>Wahnsinn – alle 24 Türchen gelöst!</b><br>Das Lösungswort lautet: <b>FROHE WEIHNACHTEN MIT GAUSS</b> 🎄</p>`;
      setTimeout(() => runConfetti(true), 600);
    }
    $("#reward-content").innerHTML = html;
    $("#reward").hidden = false;
    $("#reward-close").focus();
  }
  function runConfetti(big, small) {
    if (reduceMotion || !window.confetti) return;
    const colors = ["#e8b64c", "#b3282d", "#1e7a46", "#ffffff", "#1f618d"];
    if (small) { window.confetti({ particleCount: 70, spread: 70, origin: { y: 0.55 }, colors, zIndex: 120 }); return; }
    const end = Date.now() + (big ? 3500 : 1200);
    (function frame() {
      window.confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0 }, colors, zIndex: 120 });
      window.confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1 }, colors, zIndex: 120 });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  /* ---------------- Schnee ---------------- */
  const canvas = $("#snow"), ctx = canvas.getContext("2d");
  let flakes = [], burstUntil = 0;
  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  function makeFlake(top) {
    return { x: Math.random() * canvas.width, y: top ? -10 : Math.random() * canvas.height, r: Math.random() * 2.2 + 0.8, v: Math.random() * 0.6 + 0.3, w: Math.random() * 0.8 - 0.4 };
  }
  function snowLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const target = Date.now() < burstUntil ? 380 : 70;
    while (flakes.length < target) flakes.push(makeFlake(flakes.length > 70));
    ctx.fillStyle = "rgba(255,255,255,.85)";
    flakes = flakes.filter((f, i) => {
      f.y += f.v * (Date.now() < burstUntil ? 2.2 : 1); f.x += f.w + Math.sin(f.y / 40) * 0.3;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      if (f.y > canvas.height + 5) { if (i < target) { Object.assign(f, makeFlake(true)); return true; } return false; }
      return true;
    });
    requestAnimationFrame(snowLoop);
  }
  function snowBurst() { burstUntil = Date.now() + 9000; canvas.style.zIndex = 110; setTimeout(() => (canvas.style.zIndex = 0), 9000); }
  if (!reduceMotion) { resize(); addEventListener("resize", resize); snowLoop(); }

  /* ---------------- PDF ---------------- */
  function answerText(p, a) {
    if (!a) return "–";
    if (p.type === "num") return a.value + (a.correct ? " ✓" : "");
    return p.options[+a.value] + (a.correct ? " ✓" : "");
  }
  function pdfTaskHTML(t) {
    const c = chapter(t.ch), lv = LEVELS[t.level], d = ds(t.id);
    return `<section class="pdf-task">
      <h1>Türchen ${t.id}: ${t.title}</h1>
      <div class="pdf-meta">Adventskalender Normalverteilung · Kapitel ${c.id}: ${c.title} · ${lv.name} (${lv.afb})</div>
      <h2>Aufgabe</h2>
      <div class="intro">${t.intro}</div>
      ${t.plot ? `<div class="plot">${plotSVG(t.plot)}</div>` : ""}
      ${t.parts.map((p, i) => `<div class="pdf-part"><div class="part"><b>${p.label}</b> ${p.q}
        ${p.type === "mc" ? `<ul>${p.options.map((o) => `<li>${o}</li>`).join("")}</ul>` : ""}
        <div class="your">Deine Antwort: ${answerText(p, d.answers[i])}</div></div>
        ${p.hints.map((h, k) => `<div class="hint"><b>Tipp ${k + 1} zu ${p.label}</b> ${h}</div>`).join("")}
        <div class="solution"><h4>Lösung zu ${p.label}</h4>${splitSolution(t)[i]}</div></div>`).join("")}
    </section>`;
  }
  async function exportPdf(ids, filename) {
    ids = ids.filter(isDone);
    if (!ids.length) { alertBox("Bearbeite zuerst mindestens ein Türchen (lösen oder Lösung anzeigen)."); return; }
    const area = $("#print-area");
    area.innerHTML = `<div class="pdf-doc">${ids.map((id) => pdfTaskHTML(byId(id))).join("")}</div>`;
    renderMath(area);
    fixKatexSvgs(area);
    const doc = area.firstElementChild;
    if (!window.html2pdf) { printFallback(); return; }
    $("#pdf-busy").hidden = false;
    area.classList.add("active");
    const scrollPos = window.scrollY;
    window.scrollTo(0, 0); // html2canvas misst relativ zur Scrollposition
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const opt = {
        margin: [10, 0, 12, 0],
        filename,
        image: { type: "jpeg", quality: 0.92 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"], avoid: [".steps > li", ".part", ".katex-display", ".plot", ".hint", ".merke", ".ergebnis", "h2"] }
      };
      // Jede Aufgabe einzeln rendern (sonst wird die Canvas bei vielen Türchen zu groß)
      const sections = Array.from(doc.querySelectorAll(".pdf-task")).map((sec) => {
        const wrap = document.createElement("div");
        wrap.className = "pdf-doc";
        wrap.appendChild(sec.cloneNode(true));
        return wrap;
      });
      area.innerHTML = "";
      sections.forEach((w) => area.appendChild(w));
      let worker = window.html2pdf().set(opt).from(sections[0]).toPdf();
      for (const sec of sections.slice(1)) {
        worker = worker.get("pdf").then((pdf) => { pdf.addPage(); }).from(sec).toContainer().toCanvas().toPdf();
      }
      await worker.save();
    } catch (e) {
      console.error(e);
      printFallback();
    } finally {
      area.classList.remove("active");
      window.scrollTo(0, scrollPos);
      $("#pdf-busy").hidden = true;
    }
  }
  // html2canvas zeichnet KaTeX-Wurzelzeichen (SVG mit 400em Breite und "slice") nicht.
  // Daher bekommt jedes dieser SVGs feste Pixelmaße und einen passend beschnittenen viewBox.
  function fixKatexSvgs(root) {
    root.querySelectorAll(".katex svg").forEach((svg) => {
      const host = svg.parentElement;
      const rect = host.getBoundingClientRect();
      const vb = (svg.getAttribute("viewBox") || "").split(/\s+/).map(Number);
      if (!rect.width || !rect.height || vb.length !== 4) return;
      const vbW = (rect.width / rect.height) * vb[3];
      const par = svg.getAttribute("preserveAspectRatio") || "";
      let x0 = vb[0];
      if (par.startsWith("xMax")) x0 = vb[0] + vb[2] - vbW;
      else if (par.startsWith("xMid")) x0 = vb[0] + (vb[2] - vbW) / 2;
      svg.setAttribute("viewBox", `${x0} ${vb[1]} ${vbW} ${vb[3]}`);
      svg.setAttribute("width", rect.width + "px");
      svg.setAttribute("height", rect.height + "px");
      svg.setAttribute("preserveAspectRatio", "none");
      svg.style.width = rect.width + "px";
      svg.style.height = rect.height + "px";
    });
  }
  function printFallback() {
    alertBox("Der direkte PDF-Download hat nicht geklappt. Im Druckdialog kannst du „Als PDF speichern“ wählen.", () => window.print());
  }
  function alertBox(msg, then) {
    $("#reward-content").innerHTML = `<div class="big">📄</div><p>${msg}</p>`;
    $("#reward").hidden = false;
    pendingAfterReward = then || null;
  }
  let pendingAfterReward = null;

  /* ---------------- Ereignisse ---------------- */
  document.addEventListener("click", (e) => { if (e.target.matches("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#reward").hidden) $("#reward-close").click();
    else if (!$("#task-modal").hidden) closeModal();
  });
  $("#reward-close").addEventListener("click", () => {
    $("#reward").hidden = true;
    const f = pendingAfterReward; pendingAfterReward = null;
    if (f) f();
  });
  $("#pdf-all").addEventListener("click", () => exportPdf(TASKS.map((t) => t.id), "Adventskalender_Normalverteilung.pdf"));
  $("#reset").addEventListener("click", () => {
    $("#reward-content").innerHTML = `<div class="big">↺</div><h3>Fortschritt zurücksetzen?</h3><p>Alle Antworten, Tipps, Buchstaben und deine Sammlung werden gelöscht.</p><p><button class="btn red" id="do-reset">Ja, alles zurücksetzen</button></p>`;
    $("#reward").hidden = false;
    $("#do-reset").addEventListener("click", () => { state = { doors: {} }; save(); $("#reward").hidden = true; renderCalendar(); });
  });

  renderFilters();
  renderCalendar();
  // Debug/Lehrkraft: ?tuer=7 öffnet direkt Türchen 7
  const q = new URLSearchParams(location.search).get("tuer");
  if (q && byId(+q)) showTask(+q);
})();
