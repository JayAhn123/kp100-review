
/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const UCOL = { 1: 'var(--u1)', 2: 'var(--u2)', 3: 'var(--u3)' };
const LET = 'ABCD';
function armTwice(btn, msg, fn) {
  if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = btn.dataset.orig; fn(); return; }
  btn.dataset.orig = btn.textContent; btn.dataset.armed = 1; btn.textContent = msg;
  setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = btn.dataset.orig; } }, 3500);
}
MC.forEach((c, i) => c.id = i);

/* ================= tabs & dark ================= */
(function () {
  const nav = $('#tabs');
  $$('section.tab').forEach(s => {
    const b = document.createElement('button');
    b.textContent = s.dataset.name; b.dataset.t = s.id;
    b.onclick = () => showTab(s.id, true);
    nav.appendChild(b);
  });
  if (load('kp100-dark', window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark');
  $('#darkBtn').onclick = () => { const d = document.documentElement.classList.toggle('dark'); save('kp100-dark', d); };
})();
function showTab(id, scroll) {
  $$('section.tab').forEach(s => s.classList.toggle('on', s.id === id));
  $$('#tabs button').forEach(b => { b.classList.toggle('on', b.dataset.t === id); if (b.dataset.t === id) b.scrollIntoView({ block: 'nearest', inline: 'center' }); });
  save('kp100-tab', id);
  if (scroll) window.scrollTo(0, 0);
  if (id === 't-mock') renderMock();
}

/* ================= figures drawn by JS ================= */
(function figs() {
  const rc = $('#rcsvg');
  if (rc) {
    const rows = [['h', 'Children & youth (Reading 1)'], ['Overall PA (60 min MVPA)', 37, 'D+'], ['Active play', 20, 'D−'], ['Active transportation', 43, 'C−'], ['Organized sport', 72, 'B'], ['Sedentary (screen limit)', 31, 'D'], ['Sleep', 69, 'B'],
      ['h', 'Adults (Reading 2: “stagnant”)'], ['MVPA', 46, 'C−'], ['Daily steps', 32, 'D'], ['Muscle strengthening', 35, 'D+'], ['Balance activities', 31, 'D'], ['Active transportation', 46, 'C−'], ['Sport participation', 27, 'D'], ['Sleep', 70, 'B'], ['Stationary time', 42, 'C−'], ['Recreational screen time', 57, 'C+']];
    let y = 4, h = '';
    const gc = g => g[0] === 'B' ? 'var(--ok)' : g[0] === 'C' ? 'var(--beh)' : 'var(--bad)';
    rows.forEach(r => {
      if (r[0] === 'h') { y += 18; h += `<text x="4" y="${y}" class="h" font-size="15">${esc(r[1])}</text>`; y += 8; return; }
      y += 22;
      h += `<text x="4" y="${y}" font-size="13">${esc(r[0])}</text><rect x="200" y="${y - 13}" width="430" height="15" rx="4" class="f-bg2"/><rect x="200" y="${y - 13}" width="${r[1] * 4.3}" height="15" rx="4" class="f-pri" opacity=".85"/><text x="${206 + r[1] * 4.3}" y="${y}" font-size="12.5" font-weight="700">${r[1]}%</text><rect x="680" y="${y - 15}" width="44" height="19" rx="9.5" style="fill:${gc(r[2])}"/><text x="702" y="${y - 1}" text-anchor="middle" font-size="12.5" font-weight="700" class="w">${r[2]}</text>`;
    });
    rc.setAttribute('viewBox', `0 0 760 ${y + 10}`);
    rc.innerHTML = h;
  }
  const rs = $('#ressvg');
  if (rs) {
    const r = [['Physical competence', 81], ['K&U', 59], ['Motivation/confidence', 47], ['ALL elements', 38.6]];
    rs.innerHTML = `<text x="0" y="14" class="h" font-size="13">% of programs targeting…</text>` + r.map((x, i) => {
      const y = 36 + i * 28;
      return `<text x="0" y="${y + 11}" font-size="11.5">${esc(x[0])}</text><rect x="140" y="${y}" width="${x[1] * 1.6}" height="16" rx="4" class="${i === 3 ? 'f-acc' : 'f-cog'}"/><text x="${146 + x[1] * 1.6}" y="${y + 12}" font-size="12" font-weight="700">${x[1]}%</text>`;
    }).join('');
  }
  const ip = $('#iplacells');
  if (ip) {
    const pick = new Set([1, 5, 8, 13, 16, 20, 25, 31, 38, 44, 49, 56]);
    let h = '', k = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const x = 150 + 120 * c, y = 58 + 42 * r;
      h += `<rect x="${x}" y="${y}" width="118" height="38" rx="6" class="bx"/>`;
      for (let d = 0; d < 3; d++) { const on = pick.has(k++); h += `<circle cx="${x + 30 + d * 29}" cy="${y + 19}" r="${on ? 8 : 6}" class="${on ? 'f-acc' : 'f-line'}"/>`; }
    }
    ip.innerHTML = h;
  }
  const da = $('#disage');
  if (da) {
    const g = [['18–24', 48, 54], ['25–44', 32, 38], ['45–64', 14, 23], ['65+', 7, 15]];
    da.innerHTML = g.map((x, i) => {
      const bx = 20 + i * 78, base = 140;
      return `<rect x="${bx}" y="${base - x[1] * 2.2}" width="26" height="${x[1] * 2.2}" rx="3" class="f-aff"/><rect x="${bx + 29}" y="${base - x[2] * 2.2}" width="26" height="${x[2] * 2.2}" rx="3" class="f-phy"/><text x="${bx + 13}" y="${base - x[1] * 2.2 - 4}" text-anchor="middle" font-size="11" font-weight="700">${x[1]}</text><text x="${bx + 42}" y="${base - x[2] * 2.2 - 4}" text-anchor="middle" font-size="11" font-weight="700">${x[2]}</text><text x="${bx + 28}" y="158" text-anchor="middle" font-size="12">${x[0]}</text>`;
    }).join('') + `<rect x="200" y="4" width="10" height="10" class="f-aff"/><text x="214" y="13" font-size="11">disability</text><rect x="200" y="20" width="10" height="10" class="f-phy"/><text x="214" y="29" font-size="11">no disability</text>`;
  }
  const w = $('#wampum');
  if (w) { let h = ''; for (let x = 18; x < 750; x += 9) for (let y = 26; y < 128; y += 9) h += `<circle cx="${x}" cy="${y}" r="2.6" fill="#e3dccb"/>`; w.innerHTML = h; }
})();

/* ===== phones: keep wide diagrams readable (min width + sideways swipe) ===== */
$$('figure.fig > svg').forEach(svg => {
  const vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
  const w = vb[2] || 0;
  if (w < 480) return;
  const fig = svg.parentElement;
  fig.classList.add('wide');
  fig.style.setProperty('--mw', Math.round(w * 0.8) + 'px');
  const hint = document.createElement('div');
  hint.className = 'swipe'; hint.textContent = '↔ swipe the diagram sideways · pinch to zoom';
  svg.after(hint);
});

/* ================= LEARN ================= */
const BANKS = { A: ['Bank A', 'Core mix', 'var(--u3)'], B: ['Bank B', 'Facts & details', 'var(--cog)'], C: ['Bank C', 'Scenarios', 'var(--phy)'], D: ['Bank D', 'Compare & tricky', 'var(--beh)'] };
const BK = () => Object.keys(BANKS).filter(b => MC.some(c => c.b === b));
const bankBadge = b => `<span class="u" style="background:${BANKS[b] ? BANKS[b][2] : 'var(--u3)'}">${BANKS[b] ? BANKS[b][0] : 'Notes 3'}</span>`;
const LKEY = 'kp100-learn-v2';
let L = load(LKEY, null) || { st: {}, due: [], n: 0, banks: BK(), topics: [], cur: null, rr: 0 };
if (!L.banks) L.banks = BK();
const saveL = () => save(LKEY, L);
const inPool = id => { const c = MC[id]; return c && L.banks.includes(c.b) && (!L.topics.length || L.topics.includes(c.t)); };
const poolIds = () => MC.filter(c => inPool(c.id)).map(c => c.id);

function learnChips() {
  $('#lUnits').innerHTML = BK().map(b => `<button class="chip ${L.banks.includes(b) ? 'on' : ''}" data-b="${b}">${BANKS[b][0]} · ${BANKS[b][1]}</button>`).join('');
  $$('#lUnits .chip').forEach(btn => btn.onclick = () => {
    const b = btn.dataset.b;
    if (L.banks.includes(b)) { if (L.banks.length > 1) L.banks = L.banks.filter(x => x !== b); } else L.banks.push(b);
    if (L.cur && !inPool(L.cur.id)) L.cur = null;
    saveL(); learnChips(); learnRender();
  });
  const tops = [...new Set(MC.map(c => c.t))];
  $('#lTopics').innerHTML = `<button class="chip ${L.topics.length ? '' : 'on'}" data-t="">All topics</button>` + tops.map(t => `<button class="chip ${L.topics.includes(t) ? 'on' : ''}" data-t="${esc(t)}">${esc(t)}</button>`).join('');
  $$('#lTopics .chip').forEach(b => b.onclick = () => {
    const t = b.dataset.t;
    if (!t) L.topics = []; else if (L.topics.includes(t)) L.topics = L.topics.filter(x => x !== t); else L.topics.push(t);
    if (L.cur && !inPool(L.cur.id)) L.cur = null;
    saveL(); learnChips(); learnRender();
  });
  $("#lTopCount").textContent = L.topics.length ? `(${L.topics.length} selected)` : "(all)";
  learnStats();
}
function learnStats() {
  const all = MC.map(c => c.id), mAll = all.filter(i => L.st[i] && L.st[i].m).length;
  $('#lProg').innerHTML = `<div class="stat" style="grid-column:1/-1"><div class="small muted">All Notes 3 banks</div><b>${mAll}</b><span class="muted"> / ${all.length} concepts mastered · ${MC.reduce((t, c) => t + c.v.length, 0)} question versions</span><div class="bar" style="margin-top:6px"><i style="width:${100 * mAll / all.length}%"></i></div></div>` +
    BK().map(b => {
      const ids = MC.filter(c => c.b === b).map(c => c.id);
      const m = ids.filter(i => L.st[i] && L.st[i].m).length, s = ids.filter(i => L.st[i]).length;
      return `<div class="stat"><div class="small muted">${BANKS[b][0]} · ${BANKS[b][1]}</div><b>${m}</b><span class="muted"> / ${ids.length}</span><div class="bar" style="margin-top:6px"><i style="width:${100 * m / ids.length}%;background:${BANKS[b][2]}"></i></div><div class="small muted" style="margin-top:4px">${s} seen · ${L.due.filter(d => MC[d.id] && MC[d.id].b === b).length} to retest</div></div>`;
    }).join('');
}
function pickVersion(id) {
  const n = MC[id].v.length, st = L.st[id];
  if (st && st.lv != null && n > 1) { const opts = [...Array(n).keys()].filter(i => i !== st.lv); return opts[rnd(opts.length)]; }
  return rnd(n);
}
function learnNext() {
  L.n++;
  const pool = poolIds();
  if (!pool.length) { L.cur = null; return; }
  let id = null, retest = false;
  const di = L.due.findIndex(d => d.at <= L.n && inPool(d.id));
  if (di >= 0) { id = L.due[di].id; L.due.splice(di, 1); retest = true; }
  if (id == null) {
    const unseen = pool.filter(i => !L.st[i]);
    if (unseen.length) {
      const us = [...new Set(unseen.map(i => MC[i].t))];
      const u = us[L.rr++ % us.length];
      const cand = unseen.filter(i => MC[i].t === u);
      id = cand[rnd(cand.length)];
    }
  }
  if (id == null) {
    const dueIds = new Set(L.due.map(d => d.id));
    const weak = pool.filter(i => !L.st[i].m && !dueIds.has(i));
    if (weak.length) { id = weak[rnd(weak.length)]; retest = true; }
  }
  if (id == null) {
    const pend = L.due.filter(d => inPool(d.id)).sort((a, b) => a.at - b.at)[0];
    if (pend) { id = pend.id; L.due = L.due.filter(d => d !== pend); retest = true; }
  }
  if (id == null) id = pool[rnd(pool.length)];
  L.cur = { id, v: pickVersion(id), order: shuffle([0, 1, 2, 3]), retest, ans: null };
  saveL();
}
function optsOf(ver) { return [ver.a, ...ver.d]; }
function notesOf(ver) { return [ver.e, ...ver.x]; }
function learnRender() {
  const box = $('#lCard');
  if (!L.cur || !inPool(L.cur.id)) learnNext();
  if (!L.cur) { box.innerHTML = '<p class="muted">No questions match. Pick a different bank or topic.</p>'; return; }
  const c = MC[L.cur.id], ver = c.v[L.cur.v] || c.v[0], O = optsOf(ver), N = notesOf(ver), cur = L.cur;
  const answered = cur.ans != null;
  let h = `<div class="qmeta">${bankBadge(c.b)}<span>${esc(c.t)}</span>${cur.retest ? '<span class="retest">🔁 retest: new wording</span>' : ''}</div>
    <div class="qtext">${esc(ver.q)}</div><div class="opts">`;
  cur.order.forEach((k, i) => {
    let cls = '';
    if (answered) { if (k === 0) cls = 'right'; else if (i === cur.ans) cls = 'wrong'; }
    h += `<button class="opt ${cls}" data-i="${i}" ${answered ? 'disabled' : ''}><span class="k">${answered ? (k === 0 ? '✓' : '✗') : LET[i]}</span><span>${esc(O[k])}${answered ? `<span class="why">${esc(N[k] || '')}</span>` : ''}</span></button>`;
  });
  h += '</div>';
  if (answered) {
    const ok = cur.order[cur.ans] === 0, st = L.st[cur.id];
    h += `<div id="lFb"><div class="verdict ${ok ? 'ok' : 'no'}">${ok ? (st.m ? '✓ Correct, mastered!' : '✓ Correct. One more right in a row to master it.') : '✗ Not quite. This concept comes back soon with new wording.'}</div>
      <div class="row" style="margin-top:10px"><button class="btn" id="lNext">Next question →</button><span class="small muted">Enter ↵</span></div></div>`;
  }
  box.innerHTML = h;
  $$('.opt', box).forEach(b => b.onclick = () => learnAnswer(+b.dataset.i));
  const nb = $('#lNext'); if (nb) nb.onclick = () => { learnNext(); learnRender(); box.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
}
function learnAnswer(i) {
  const cur = L.cur; if (cur.ans != null) return;
  cur.ans = i;
  const ok = cur.order[i] === 0;
  const st = L.st[cur.id] || (L.st[cur.id] = { s: 0, m: false, miss: 0, seen: 0 });
  st.seen++; st.lv = cur.v;
  if (ok) {
    if (!st.miss) { st.m = true; st.s = 2; }
    else { st.s++; if (st.s >= 2) st.m = true; else L.due.push({ id: cur.id, at: L.n + 3 + rnd(2) }); }
  } else {
    st.s = 0; st.m = false; st.miss++;
    L.due = L.due.filter(d => d.id !== cur.id);
    L.due.push({ id: cur.id, at: L.n + 2 + rnd(2) });
  }
  saveL(); learnRender(); learnStats();
  const fb = $('#lFb'); if (fb && window.innerWidth < 700) setTimeout(() => fb.scrollIntoView({ block: 'center', behavior: 'smooth' }), 60);
}
$('#lReset').onclick = function () { armTwice(this, 'Tap again to reset', () => { L = { st: {}, due: [], n: 0, banks: L.banks, topics: L.topics, cur: null, rr: 0 }; saveL(); learnChips(); learnRender(); }); };
document.addEventListener('keydown', e => {
  if (!$('#t-learn').classList.contains('on') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (L.cur && L.cur.ans == null && /^[1-4a-dA-D]$/.test(e.key)) { const i = isNaN(+e.key) ? 'abcd'.indexOf(e.key.toLowerCase()) : +e.key - 1; learnAnswer(i); }
  else if (e.key === 'Enter' && $('#lNext')) $('#lNext').click();
});

/* ================= CONNECTIONS ================= */
const NODES = {
  def: ['PL definition', 1], feat: ['Key features', 1], ten: ['3 tenets', 1], elem: ['Elements', 1],
  pa: ['PA & guidelines', 2], assess: ['Assessment', 2], ltd: ['LTD 3.0', 2], prog: ['PL programs', 2], youth: ['Youth & play', 2],
  dis: ['Diverse abilities', 3], ind: ['Indigenous', 3], new: ['New-to-Canada', 3], adult: ['Adults', 3], meta: ['Metaphor', 3]
};
const NK = Object.keys(NODES);
const NPOS = {};
NK.forEach((k, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / NK.length; NPOS[k] = [320 + 225 * Math.cos(a), 280 + 225 * Math.sin(a)]; });
function cmapDraw(sel) {
  let h = '';
  CONN.forEach((c, i) => { if (!NPOS[c.a] || !NPOS[c.b]) return; const A = NPOS[c.a], B = NPOS[c.b]; h += `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" class="${sel && (c.a === sel || c.b === sel) ? 'hi' : ''}"/>`; });
  const nb = new Set(); if (sel) CONN.forEach(c => { if (c.a === sel) nb.add(c.b); if (c.b === sel) nb.add(c.a); });
  NK.forEach(k => {
    const [x, y] = NPOS[k], [lab, u] = NODES[k];
    const dim = sel && k !== sel && !nb.has(k);
    const words = lab.split(' ');
    const lines = words.length > 1 && lab.length > 11 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [lab];
    h += `<g class="node ${dim ? 'dim' : ''}" data-k="${k}"><circle cx="${x}" cy="${y}" r="${k === sel ? 44 : 38}" style="fill:${UCOL[u]}"/>` +
      lines.map((t, j) => `<text x="${x}" y="${y + 4 + (j - (lines.length - 1) / 2) * 14}" text-anchor="middle" class="w">${esc(t)}</text>`).join('') + '</g>';
  });
  h += `<text x="320" y="272" text-anchor="middle" class="m" font-size="12">teal = Notes 1 · purple = Notes 2</text><text x="320" y="290" text-anchor="middle" class="m" font-size="12">coral = Notes 3</text>`;
  $('#cmap').innerHTML = h;
  $$('#cmap .node').forEach(g => g.onclick = () => cmapSelect(g.dataset.k));
  $('#cChips').innerHTML = NK.map(k => `<button class="chip ${k === sel ? 'on' : ''}" data-k="${k}" style="border-left:5px solid ${UCOL[NODES[k][1]]}">${esc(NODES[k][0])}</button>`).join('');
  $$('#cChips .chip').forEach(b => b.onclick = () => cmapSelect(b.dataset.k));
}
function cmapSelect(k) {
  cmapDraw(k);
  const links = CONN.filter(c => c.a === k || c.b === k);
  $('#cList').innerHTML = `<h3>${esc(NODES[k][0])}: ${links.length} connections</h3>` + links.map(c => {
    const o = c.a === k ? c.b : c.a;
    return `<div class="clink"><b>${esc(NODES[k][0])} ↔ ${esc(NODES[o] ? NODES[o][0] : o)}</b><br>${c.t}</div>`;
  }).join('');
  if (window.innerWidth < 700) $('#cList').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function drill() {
  const c = CONN[rnd(CONN.length)];
  $('#drill').innerHTML = `<div class="qtext">${esc(NODES[c.a][0])} ↔ ${esc(NODES[c.b][0])}</div>
    <textarea placeholder="How do these connect? One or two sentences…" style="min-height:90px"></textarea>
    <div class="row" style="margin-top:8px"><button class="btn" id="drShow">Reveal the link</button><button class="btn ghost" id="drNext">New pair</button></div><div id="drAns"></div>`;
  $('#drShow').onclick = () => { $('#drAns').innerHTML = `<div class="clink" style="margin-top:10px">${c.t}</div>`; };
  $('#drNext').onclick = drill;
}

/* ================= SHORT ANSWER ================= */
let saSel = '', saMode = SA3.length ? 'short' : 'long';
const findSA = id => SA3.find(s => s.id === id) || SA.find(s => s.id === id);
function saRender() {
  const src = saMode === 'short' ? SA3 : SA;
  $('#saMode').innerHTML = (SA3.length ? `<button class="chip ${saMode === 'short' ? 'on' : ''}" data-m="short">⭐ 3-mark exam style (${SA3.length})</button>` : '') + `<button class="chip ${saMode === 'long' ? 'on' : ''}" data-m="long">Longer connection essays (${SA.length})</button>` + (saMode === 'short' ? `<button class="chip" id="saShuf">🔀 Shuffle</button>` : '');
  $$('#saMode .chip[data-m]').forEach(b => b.onclick = () => { saMode = b.dataset.m; saSel = ''; saRender(); });
  const sh = $('#saShuf'); if (sh) sh.onclick = () => { SA3.sort(() => Math.random() - .5); saRender(); };
  const used = [...new Set(src.flatMap(s => s.nodes || []))].filter(k => NODES[k]);
  $('#saFilter').innerHTML = `<button class="chip ${saSel ? '' : 'on'}" data-k="">All ${src.length}</button>` + used.map(k => `<button class="chip ${saSel === k ? 'on' : ''}" data-k="${k}">${esc(NODES[k][0])} (${src.filter(s => (s.nodes || []).includes(k)).length})</button>`).join('');
  $$('#saFilter .chip').forEach(b => b.onclick = () => { saSel = b.dataset.k; saRender(); });
  $('#saFiltCount').textContent = saSel ? `(${NODES[saSel][0]})` : '(all)';
  const list = src.filter(s => !saSel || (s.nodes || []).includes(saSel));
  $('#saList').innerHTML = list.map(s => saCard(s, 'sa')).join('');
  list.forEach(s => saWire(s, 'sa'));
}
function saCard(s, pfx) {
  const txt = load(`kp100-${pfx}-${s.id}`, '');
  const pts = load(`kp100-${pfx}pts-${s.id}`, []);
  return `<div class="card" id="${pfx}-${s.id}">
    <div class="qmeta">${(s.nodes || []).map(k => NODES[k] ? `<span class="u" style="background:${UCOL[NODES[k][1]]}">${esc(NODES[k][0])}</span>` : '').join('')}<span>${s.m} marks</span></div>
    <h3>${esc(s.title)}</h3><p>${s.q}</p>
    <textarea data-ta="${s.id}" placeholder="Write your answer… (Name it → Define it → Link it → Prove it → So what)">${esc(txt)}</textarea>
    <div class="small muted" data-wc="${s.id}"></div>
    <details><summary>✅ Marking points: self-mark <span data-sc="${s.id}"></span></summary><div class="pts">${s.pts.map((p, i) => `<label><input type="checkbox" data-p="${s.id}" data-i="${i}" ${pts.includes(i) ? 'checked' : ''}><span>${p}</span></label>`).join('')}</div></details>
    <details><summary>📄 Model answer</summary><div class="model">${s.model}</div></details>
  </div>`;
}
function saScore(s, pts) { return Math.min(s.m, Math.round(pts.length * s.m / s.pts.length * 2) / 2); }
function saWire(s, pfx) {
  const root = $(`#${pfx}-${s.id}`);
  const ta = $('textarea', root), wc = $('[data-wc]', root), sc = $('[data-sc]', root);
  const upd = () => { const n = (ta.value.match(/\S+/g) || []).length; wc.textContent = n ? `${n} words` : ''; };
  ta.oninput = () => { save(`kp100-${pfx}-${s.id}`, ta.value); upd(); }; upd();
  const updS = () => { const p = $$('input[type=checkbox]', root).filter(x => x.checked).map(x => +x.dataset.i); save(`kp100-${pfx}pts-${s.id}`, p); if (sc) sc.textContent = `(${saScore(s, p)}/${s.m})`; if (pfx === 'mock') mockTotals(); };
  $$('input[type=checkbox]', root).forEach(x => x.onchange = updS); updS();
}

/* ================= TERMS ================= */
let tUnits = [1, 2, 3], tFlash = null;
function termsFiltered() {
  const q = $('#tSearch').value.trim().toLowerCase();
  return TERMS.filter(t => tUnits.includes(t[2]) && (!q || (t[0] + ' ' + t[1]).toLowerCase().includes(q)));
}
function termsRender() {
  $('#tUnits').innerHTML = [1, 2, 3].map(u => `<button class="chip ${tUnits.includes(u) ? 'on' : ''}" data-u="${u}">Notes ${u}</button>`).join('');
  $$('#tUnits .chip').forEach(b => b.onclick = () => { const u = +b.dataset.u; tUnits = tUnits.includes(u) ? (tUnits.length > 1 ? tUnits.filter(x => x !== u) : tUnits) : [...tUnits, u]; termsRender(); if (tFlash) flashStart(); });
  const q = $('#tSearch').value.trim();
  const hl = s => { s = esc(s); if (!q) return s; const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); return s.replace(re, '<span class="mark">$1</span>'); };
  const list = termsFiltered().slice().sort((a, b) => a[0].localeCompare(b[0]));
  $('#tList').style.display = tFlash ? 'none' : '';
  $('#tList').innerHTML = `<p class="small muted">${list.length} terms</p>` + list.map(t => `<div class="term-row"><b>${hl(t[0])} <span class="tag" style="background:${UCOL[t[2]]}">N${t[2]}</span></b><span>${hl(t[1])}</span></div>`).join('');
}
function flashStart() { tFlash = { list: shuffle(termsFiltered()), i: 0, flip: false, rev: false }; flashRender(); }
function flashRender() {
  const f = tFlash, box = $('#tFlash');
  box.style.display = f ? '' : 'none'; $('#tList').style.display = f ? 'none' : '';
  if (!f) return;
  if (!f.list.length) { box.innerHTML = '<p class="muted">No terms.</p>'; return; }
  const t = f.list[f.i], front = f.rev ? t[1] : t[0], back = f.rev ? t[0] : t[1];
  box.innerHTML = `<div class="card flash" id="fcard" style="margin-top:12px;background:var(--bg)"><div><div class="small muted">${f.flip ? 'answer' : (f.rev ? 'which term?' : 'define it')} · Notes ${t[2]}</div><div style="margin-top:8px;${f.flip ? '' : 'font-weight:700'}">${esc(f.flip ? back : front)}</div></div></div>
    <div class="row"><button class="btn ghost" id="fPrev">←</button><button class="btn" id="fFlip">Flip</button><button class="btn ghost" id="fNext">→</button><span class="small muted">${f.i + 1}/${f.list.length}</span><button class="chip ${f.rev ? 'on' : ''}" id="fRev">Definition → term</button></div>`;
  $('#fcard').onclick = $('#fFlip').onclick = () => { f.flip = !f.flip; flashRender(); };
  $('#fPrev').onclick = () => { f.i = (f.i - 1 + f.list.length) % f.list.length; f.flip = false; flashRender(); };
  $('#fNext').onclick = () => { f.i = (f.i + 1) % f.list.length; f.flip = false; flashRender(); };
  $('#fRev').onclick = () => { f.rev = !f.rev; f.flip = false; flashRender(); };
}
$('#tSearch').oninput = () => { if (tFlash) { tFlash = null; $('#tFlashBtn').textContent = 'Flashcards'; flashRender(); } termsRender(); };
$('#tFlashBtn').onclick = function () { if (tFlash) { tFlash = null; this.textContent = 'Flashcards'; flashRender(); termsRender(); } else { this.textContent = 'List view'; flashStart(); } };

/* ================= MOCK EXAM ================= */
const MKEY = 'kp100-mock-v1';
let M = load(MKEY, { phase: 'intro' });
const saveM = () => save(MKEY, M);
let mockTimer = null;
function mockStart() {
  // 30 Notes 3 questions, dealt round-robin across the 12 topics so every topic shows up
  const byT = {};
  shuffle(MC).forEach(c => (byT[c.t] = byT[c.t] || []).push(c));
  const tl = shuffle(Object.keys(byT)), mc = [];
  for (let r = 0; mc.length < 30 && r < 50; r++) tl.forEach(t => { const c = byT[t][r]; if (c && mc.length < 30) mc.push({ id: c.id, v: rnd(c.v.length), order: shuffle([0, 1, 2, 3]), pick: null }); });
  M = { phase: "exam", v: 3, mc: shuffle(mc), sa: (SA3.length ? shuffle(SA3).slice(0, 10) : shuffle(SA).slice(0, 3)).map(s => s.id), start: Date.now() };
  SA.concat(SA3).forEach(s => { localStorage.removeItem(`kp100-mock-${s.id}`); localStorage.removeItem(`kp100-mockpts-${s.id}`); });
  saveM(); renderMock(); window.scrollTo(0, 0);
}
function fmtT(ms) { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
function renderMock() {
  const box = $('#mockBox'); clearInterval(mockTimer);
  if (M.phase === 'intro' || !M.mc || M.v !== 3) {
    box.innerHTML = `<h2>Mock exam</h2><p>It mirrors the real exam. <b>Part A:</b> 30 multiple choice from <b>Notes 3</b> (all 12 topics, drawn from the 4 banks, 1 mark each). <b>Part B:</b> 10 short answers in the exam style (<b>3 marks each</b>: Identify, Identify, Define/Describe). Total <b>/60</b>.</p>
      <p class="small muted">No feedback until you submit. Afterwards, every MCQ shows explanations for all options, and you self-mark Part B with the marking points. Missed MCQs are sent to the 🔁 Learn chain with new wording.</p>
      <button class="btn acc" id="mGo">Start mock exam</button>`;
    $('#mGo').onclick = mockStart; return;
  }
  const done = M.phase === 'done';
  let h = `<div class="row" style="justify-content:space-between"><h2 style="margin:0">Mock exam</h2><span class="kbd" id="mClock">${fmtT((M.end || Date.now()) - M.start)}</span></div>`;
  if (done) {
    const sc = M.mc.filter(q => q.pick != null && q.order[q.pick] === 0).length;
    h += `<div class="stats" style="margin:12px 0"><div class="stat"><div class="small muted">Part A: MCQ</div><b>${sc}</b> / 30</div><div class="stat"><div class="small muted">Part B: self-marked</div><b id="mSaTot">–</b> / 30</div><div class="stat"><div class="small muted">Total</div><span class="score-big" id="mTot">–</span><span class="muted"> / 60</span></div></div>
      <div class="small muted">By topic: ${[...new Set(M.mc.map(q => MC[q.id].t))].map(t => { const qs = M.mc.filter(q => MC[q.id].t === t), r = qs.filter(q => q.pick != null && q.order[q.pick] === 0).length; return `<span style="white-space:nowrap;${r < qs.length ? 'color:var(--bad)' : ''}">${esc(t)} ${r}/${qs.length}</span>`; }).join(' · ')}</div>`;
  }
  h += `<h3 style="margin-top:16px">Part A: Multiple choice</h3>`;
  M.mc.forEach((q, n) => {
    const c = MC[q.id], ver = c.v[q.v] || c.v[0], O = optsOf(ver), N = notesOf(ver);
    h += `<div class="tile" style="margin:10px 0;background:var(--card)"><div class="qmeta"><b>${n + 1}.</b>${done ? bankBadge(c.b) : ''}${done ? `<span>${esc(c.t)}</span>` : ''}</div><div style="font-weight:700;margin-bottom:8px">${esc(ver.q)}</div><div class="opts">`;
    q.order.forEach((k, i) => {
      let cls = '';
      if (done) { if (k === 0) cls = 'right'; else if (i === q.pick) cls = 'wrong'; }
      else if (i === q.pick) cls = 'right';
      h += `<button class="opt ${cls}" data-q="${n}" data-i="${i}" ${done ? 'disabled' : ''}><span class="k">${done ? (k === 0 ? '✓' : (i === q.pick ? '✗' : LET[i])) : LET[i]}</span><span>${esc(O[k])}${done ? `<span class="why">${esc(N[k] || '')}</span>` : ''}</span></button>`;
    });
    h += '</div></div>';
  });
  h += `<h3 style="margin-top:20px">Part B: Short answer (10 × 3 marks)</h3><div id="mSa"></div>`;
  h += done ? `<div class="row" style="margin-top:14px"><button class="btn acc" id="mNew">New mock exam</button></div>`
    : `<div class="row" style="margin-top:14px"><button class="btn acc" id="mSubmit">Submit exam</button><button class="btn ghost" id="mQuit">Quit</button><span class="small muted" id="mLeft"></span></div>`;
  box.innerHTML = h;
  const sas = M.sa.map(findSA).filter(Boolean);
  $('#mSa').innerHTML = sas.map(s => {
    let html = saCard(s, 'mock');
    if (!done) html = html.replace(/<details>[\s\S]*<\/details>/, '');
    return html;
  }).join('');
  sas.forEach(s => saWire(s, 'mock'));
  if (!done) {
    $$('#mockBox .opt').forEach(b => b.onclick = () => { const q = M.mc[+b.dataset.q]; q.pick = +b.dataset.i; saveM(); $$(`#mockBox .opt[data-q="${b.dataset.q}"]`).forEach(x => x.classList.toggle('right', x === b)); mockLeft(); });
    mockLeft();
    $('#mSubmit').onclick = function () {
      const left = M.mc.filter(q => q.pick == null).length;
      const go = () => {
        M.phase = 'done'; M.end = Date.now();
        M.mc.forEach(q => { if (q.pick == null || q.order[q.pick] !== 0) { const st = L.st[q.id] || (L.st[q.id] = { s: 0, m: false, miss: 0, seen: 0 }); st.s = 0; st.m = false; st.miss++; st.lv = q.v; L.due = L.due.filter(d => d.id !== q.id); L.due.push({ id: q.id, at: L.n + 1 + rnd(4) }); } });
        saveL(); saveM(); renderMock(); window.scrollTo(0, 0); learnStats();
      };
      if (left) armTwice(this, `${left} unanswered: tap again to submit`, go); else go();
    };
    $('#mQuit').onclick = function () { armTwice(this, 'Tap again to quit', () => { M = { phase: 'intro' }; saveM(); renderMock(); }); };
    mockTimer = setInterval(() => { const el = $('#mClock'); if (el) el.textContent = fmtT(Date.now() - M.start); }, 1000);
  } else {
    $('#mNew').onclick = function () { armTwice(this, 'Tap again for a new exam', () => { M = { phase: 'intro' }; saveM(); renderMock(); }); };
    mockTotals();
  }
}
function mockLeft() { const el = $('#mLeft'); if (el) el.textContent = `${M.mc.filter(q => q.pick != null).length}/30 answered`; }
function mockTotals() {
  if (M.phase !== 'done') return;
  const sa = M.sa.map(findSA).filter(Boolean).reduce((t, s) => t + saScore(s, load(`kp100-mockpts-${s.id}`, [])), 0);
  const mc = M.mc.filter(q => q.pick != null && q.order[q.pick] === 0).length;
  const a = $('#mSaTot'), b = $('#mTot'); if (a) a.textContent = sa; if (b) b.textContent = mc + sa;
}

/* ================= init ================= */
learnChips(); learnRender();
cmapDraw(null); drill();
saRender(); termsRender();
const t0 = load('kp100-tab', 't-guide');
const tabId = $('#' + t0) ? t0 : 't-guide';
showTab(tabId, false);

