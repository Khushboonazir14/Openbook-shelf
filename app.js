/* =====================================================================
   The Open Library: app.js
   Needs titles.js and books.js loaded first (see index.html).
   ===================================================================== */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const make = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const synth = window.speechSynthesis;

/* ---------- Theme (both toggles) ---------- */
const htmlEl = document.documentElement;
const paintTheme = () => $$('.theme-btn').forEach((b) => { b.textContent = htmlEl.dataset.theme === 'dark' ? '☀︎' : '☾'; });
$$('.theme-btn').forEach((b) => {
  b.onclick = () => {
    htmlEl.dataset.theme = htmlEl.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('theme', htmlEl.dataset.theme);
    paintTheme();
  };
});
paintTheme();

/* ---------- Speech helpers (shared by epigraph + reader) ---------- */
function pickVoice() { // clearest English voice the browser offers
  const score = (v) => (/natural|neural|online/i.test(v.name) ? 4 : 0) +
    (/google|samantha|daniel|aria|jenny|libby|sonia/i.test(v.name) ? 2 : 0) + (/^en-(us|gb)/i.test(v.lang) ? 1 : 0);
  return synth.getVoices().filter((v) => /^en/i.test(v.lang)).sort((x, y) => score(y) - score(x))[0] || null;
}
function say(text, rate, onend) {
  const u = new SpeechSynthesisUtterance(text);
  u.voice = pickVoice();
  u.lang = u.voice?.lang || 'en-US';
  u.rate = rate;
  if (onend) u.onend = onend;
  synth.speak(u);
}
// Short chunks stop Chrome from cutting off long utterances
const chunk = (text) => (text.match(/[^.!?]+[.!?]*\s*/g) || [text]).reduce((out, s) => {
  if (out.length && (out[out.length - 1] + s).length < 220) out[out.length - 1] += s; else out.push(s);
  return out;
}, []);

/* ---------- Views: Landing <-> Library ---------- */
const landing = $('#landing');
const library = $('#library');
let view = 'landing';

function show(next, animate = true) {
  if (next === view) return;
  view = next;
  const instant = !animate || reduceMotion;
  if (next === 'library') {
    const swap = () => {
      landing.hidden = true; landing.classList.remove('leaving');
      library.hidden = false;
      document.body.classList.remove('on-landing');
      window.scrollTo(0, 0);
      if (!instant) { library.classList.add('entering'); setTimeout(() => library.classList.remove('entering'), 700); }
    };
    if (instant) swap(); else { landing.classList.add('leaving'); setTimeout(swap, 440); }
  } else {
    closeReader(false);
    setAmbience('off');
    library.hidden = true;
    landing.hidden = false;
    document.body.classList.add('on-landing');
    window.scrollTo(0, 0);
  }
}
function go(next) {
  if (next === view) return;
  history.pushState(null, '', next === 'library' ? '#library' : location.pathname + location.search);
  show(next);
}
$('#enter').onclick = () => go('library');
$('#home').onclick = () => go('landing');
addEventListener('popstate', () => show(location.hash === '#library' ? 'library' : 'landing'));
// Opening the page directly at #library skips the landing
if (location.hash === '#library') {
  landing.hidden = true; library.hidden = false; view = 'library';
} else {
  document.body.classList.add('on-landing');
}

/* ---------- Epigraph "Listen" ---------- */
let quoting = false;
if (synth) {
  const btn = $('#listen');
  const paint = () => { btn.textContent = quoting ? 'Stop 🔊' : 'Listen 🔊'; };
  btn.onclick = () => {
    synth.cancel();
    quoting = !quoting;
    paint();
    if (quoting) {
      const text = $('#epigraph').textContent.replace(/[“”"]/g, '').trim() + ' Nahj al-Balagha.';
      say(text, 0.92, () => { quoting = false; paint(); });
    }
  };
} else { $('#listen').hidden = true; }

/* ---------- Library data ---------- */
const LIMIT = 5; // books shown per shelf before "Show all"
const fold = (s) => String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9&]+/g, ' ').trim(); // "Self-Help" == "Self Help"

// Clean titles/authors here too, so the page is tidy even if books.js is stale
const LIBRARY = BOOKS.map((b) => {
  const r = Titles.resolve(b.pdfPath);
  return { ...b, title: r.title || b.title, author: r.author || b.author || '' };
});

const PRIORITY = ['Self Help', 'Science', 'Psychology & Human Behaviour', 'Philosophy & Critical Thinking', 'Fiction',
  'Filmmaking', 'Graphic Design, Colour Theory & Visual Communication', 'Writing'].map(norm);
const rank = (c) => { const i = PRIORITY.indexOf(norm(c)); return i < 0 ? PRIORITY.length : i; };
const ORDERED = [...new Set(LIBRARY.map((b) => b.category))]
  .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b)); // listed order first, the rest A to Z

const TONES = 6;
function coverEl(book, tone) {
  const cover = make('span', 'cover');
  cover.dataset.tone = tone;
  const face = make('span', 'face');
  face.append(make('b', '', book.title), make('small', '', book.author));
  cover.append(face);
  return cover;
}

/* ---------- Shelves ---------- */
const plural = (n) => `${n} ${n === 1 ? 'book' : 'books'}`;
const sortKey = (t) => t.toLowerCase().replace(/^(the|a|an)\s+/, '');
const rows = ORDERED.map((category, r) => {
  const section = make('section', 'row');
  const head = make('div', 'head');
  const meta = make('span', 'meta');
  const toggle = make('button', 'toggle');
  toggle.type = 'button';
  head.append(make('h2', '', category), meta, toggle);
  const shelf = make('div', 'shelf');
  section.append(head, shelf);
  $('#shelves').append(section);

  const items = LIBRARY.filter((b) => b.category === category)
    .sort((a, b) => sortKey(a.title).localeCompare(sortKey(b.title)))
    .map((book, i) => {
      const el = make('button', 'book');
      el.type = 'button';
      el.setAttribute('aria-label', `Read ${book.title}${book.author ? ` by ${book.author}` : ''}`);
      el.append(coverEl(book, (r * 2 + i) % TONES)); // neighbours never share a colour
      el.onclick = () => openReader(book, el);
      return { book, el, hay: fold(`${book.title} ${book.author} ${book.category}`) };
    });

  const row = { section, shelf, meta, toggle, items, head, expanded: false };
  toggle.onclick = () => {
    row.expanded = !row.expanded;
    applyFilter();
    if (!row.expanded) head.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
  };
  return row;
});

function applyFilter() {
  const tokens = fold($('#search').value.trim()).split(/\s+/).filter(Boolean);
  const searching = tokens.length > 0;
  let total = 0;
  rows.forEach((row) => {
    const matches = row.items.filter((it) => tokens.every((t) => it.hay.includes(t)));
    const shown = searching || row.expanded ? matches : matches.slice(0, LIMIT);
    row.shelf.replaceChildren(...shown.map((it) => it.el));
    row.section.hidden = !matches.length;
    row.meta.textContent = plural(matches.length);
    const canToggle = !searching && matches.length > LIMIT;
    row.toggle.hidden = !canToggle;
    if (canToggle) {
      row.toggle.textContent = row.expanded ? 'Show less' : `Show all (${matches.length} books) →`;
      row.toggle.setAttribute('aria-expanded', row.expanded);
    }
    total += matches.length;
  });
  $('#count').textContent = searching ? `${plural(total)} found` : `${plural(total)} on the shelves`;
  $('#empty').hidden = total > 0;
}
let searchTimer;
$('#search').oninput = () => { clearTimeout(searchTimer); searchTimer = setTimeout(applyFilter, 150); };
applyFilter();

/* ---------- Ambience: real <audio loop> files ---------- */
const AMB = {
  rain: { el: $('#aRain'), file: 'rain.mp3' },
  wind: { el: $('#aWind'), file: 'wind.mp3' }
};
const AMB_VOLUME = 0.6;
const fades = new Map();
function fade(el, to, ms, done) {
  clearInterval(fades.get(el));
  const from = el.volume, steps = 14;
  let n = 0;
  const id = setInterval(() => {
    n++;
    el.volume = Math.min(1, Math.max(0, from + (to - from) * n / steps));
    if (n >= steps) { clearInterval(id); done?.(); }
  }, ms / steps);
  fades.set(el, id);
}
const paintAmb = (mode) => $$('#amb [data-amb]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.amb === mode));
function ambNote(msg) { const n = $('#ambNote'); n.textContent = msg || ''; n.hidden = !msg; }

async function setAmbience(mode) {
  ambNote('');
  for (const [key, { el }] of Object.entries(AMB)) {
    if (key !== mode && !el.paused) fade(el, 0, 500, () => el.pause());
  }
  paintAmb(mode);
  if (mode === 'off') return;
  const { el, file } = AMB[mode];
  try {
    el.volume = 0;
    await el.play();
    fade(el, AMB_VOLUME, 800);
  } catch {
    paintAmb('off');
    ambNote(`The ${mode} sound isn't available yet. Add your own file at assets/audio/${file} and refresh.`);
  }
}
$$('#amb [data-amb]').forEach((b) => { b.onclick = () => setAmbience(b.dataset.amb); });

/* ---------- PDF.js (loaded once, on demand) ---------- */
const CDN = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/';
let pdfLib;
async function openPdf(url, extra = {}) {
  pdfLib ??= import(CDN + 'build/pdf.min.mjs').then((lib) => {
    lib.GlobalWorkerOptions.workerSrc = CDN + 'build/pdf.worker.min.mjs';
    return lib;
  });
  return (await pdfLib).getDocument({
    url, cMapUrl: CDN + 'cmaps/', cMapPacked: true,
    standardFontDataUrl: CDN + 'standard_fonts/', ...extra
  });
}

/* ---------- Reader ---------- */
let reader = null; // state of the open book
const pageKey = (book) => `lastpage:${book.id}`;

async function openReader(book, opener) {
  closeReader(false);
  const state = reader = { book, opener, page: 1, total: 0, token: 0, renderTask: null };
  $('#reader').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#rtitle').textContent = book.author ? `${book.title}, ${book.author}` : book.title;
  $('#status').textContent = 'Opening book…';
  $('#sheet').replaceChildren();
  $('#pageIn').value = '';
  $('#pageTotal').textContent = '–';
  $('#note').textContent = '';
  $('#dl').href = encodeURI(book.pdfPath);
  $('#dl').download = book.pdfPath.split('/').pop();
  $('#close').focus();
  paintTts();
  try {
    state.task = await openPdf(book.pdfPath, { disableAutoFetch: true, disableStream: true });
    state.doc = await state.task.promise;
    if (reader !== state) return state.task.destroy(); // closed while loading
    state.total = state.doc.numPages;
    $('#pageTotal').textContent = state.total;
    $('#pageIn').max = state.total;
    $('#status').textContent = '';
    goTo(Number(store.get(pageKey(book))) || 1);
  } catch (err) {
    console.error(err);
    if (reader === state) {
      $('#status').textContent = `This book could not be opened. Check that the file exists at ${book.pdfPath} (and that you are running a local server, not opening index.html directly).`;
    }
  }
}

function goTo(n) {
  const s = reader;
  if (!s?.doc) return;
  s.page = Math.min(s.total, Math.max(1, Math.round(Number(n)) || 1));
  $('#pageIn').value = s.page;
  store.set(pageKey(s.book), s.page);
  if (tts.on) readCurrent(); else synth?.cancel();
  render(true);
}

async function render(resetScroll) {
  const s = reader;
  if (!s?.doc) return;
  const token = ++s.token;
  try { s.renderTask?.cancel(); } catch {}
  try {
    const page = await s.doc.getPage(s.page);
    if (reader !== s || token !== s.token) return;
    const stage = $('#stage');
    const cssWidth = Math.max(240, Math.min(stage.clientWidth - 32, 900));
    const base = page.getViewport({ scale: 1 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vp = page.getViewport({ scale: (cssWidth / base.width) * dpr });
    const canvas = make('canvas');
    canvas.width = Math.floor(vp.width);
    canvas.height = Math.floor(vp.height);
    canvas.style.width = `${Math.floor(vp.width / dpr)}px`;
    canvas.style.height = `${Math.floor(vp.height / dpr)}px`;
    s.renderTask = page.render({ canvasContext: canvas.getContext('2d'), viewport: vp });
    await s.renderTask.promise;
    if (reader !== s || token !== s.token) return;
    $('#sheet').replaceChildren(canvas);
    if (resetScroll) stage.scrollTop = 0;
    page.cleanup();
  } catch (err) {
    if (err?.name === 'RenderingCancelledException') return;
    console.error(err);
    if (reader === s) $('#note').textContent = 'Could not draw this page.';
  }
}

function closeReader(restoreFocus = true) {
  if (!reader) return;
  const s = reader;
  stopSpeech();
  try { s.renderTask?.cancel(); } catch {}
  s.task?.destroy();
  reader = null;
  $('#sheet').replaceChildren();
  $('#status').textContent = '';
  $('#reader').hidden = true;
  document.body.style.overflow = '';
  if (restoreFocus) s.opener?.focus?.();
}

$('#close').onclick = () => closeReader();
$('#prev').onclick = () => reader && goTo(reader.page - 1);
$('#next').onclick = () => reader && goTo(reader.page + 1);
function jump() {
  if (!reader?.doc) return;
  const n = parseInt($('#pageIn').value, 10);
  if (Number.isNaN(n)) { $('#pageIn').value = reader.page; return; }
  goTo(n);
}
$('#go').onclick = jump;
$('#pageIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); jump(); } });
$('#pageIn').addEventListener('focus', (e) => e.target.select());

addEventListener('keydown', (e) => {
  if (!reader) return;
  if (e.key === 'Escape') return closeReader();
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); goTo(reader.page + 1); }
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(reader.page - 1); }
});

let resizeTimer;
addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => render(false), 200); });

/* Paper mode: Light / Sepia / Dark (remembered) */
const PAPER = ['light', 'sepia', 'dark'];
const legacy = { paper: 'light', night: 'dark' };
function setPaper(mode) {
  $('#reader').dataset.rt = mode;
  $$('#rtheme [data-rt]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.rt === mode));
  store.set('paper', mode);
}
$$('#rtheme [data-rt]').forEach((b) => { b.onclick = () => setPaper(b.dataset.rt); });
{
  const saved = store.get('paper') || legacy[store.get('rt')];
  setPaper(PAPER.includes(saved) ? saved : 'light');
}

/* ---------- Read aloud: current page ---------- */
const tts = { on: false, paused: false, rate: 1, gen: 0 };

function paintTts() {
  $('#tts').textContent = tts.on && !tts.paused ? 'Pause 🎧' : 'Listen 🎧';
  $('#speed').textContent = tts.rate === 1 ? '1x' : '1.25x';
}
function stopSpeech(note = '') {
  tts.gen++; tts.on = tts.paused = false;
  synth?.cancel();
  $('#note').textContent = note;
  paintTts();
}
async function readCurrent() {
  const s = reader;
  if (!s?.doc) return;
  const gen = ++tts.gen;
  synth.cancel();
  synth.resume(); // clears a stuck pause in some browsers
  tts.paused = false;
  paintTts();
  let text = '';
  try {
    const content = await (await s.doc.getPage(s.page)).getTextContent();
    text = content.items.map((t) => t.str).join(' ');
  } catch (err) { console.error(err); }
  if (gen !== tts.gen || reader !== s) return;
  text = text.replace(/\s+/g, ' ').trim();
  if (!text) return stopSpeech('No readable text on this page (it may be a scanned image).');
  $('#note').textContent = '';
  const parts = chunk(text);
  parts.forEach((part, k) => say(part, tts.rate, k < parts.length - 1 ? null : () => {
    if (gen !== tts.gen) return;
    if (s.page >= s.total) stopSpeech(); else goTo(s.page + 1); // carry on to the next page
  }));
}
if (synth) {
  $('#tts').onclick = () => {
    if (!reader?.doc) return;
    if (!tts.on) { tts.on = true; paintTts(); readCurrent(); }
    else if (tts.paused) { tts.paused = false; synth.resume(); paintTts(); }
    else { tts.paused = true; synth.pause(); paintTts(); }
  };
  $('#speed').onclick = () => {
    tts.rate = tts.rate === 1 ? 1.25 : 1;
    paintTts();
    if (tts.on && reader?.doc) readCurrent();
  };
} else {
  $('#tts').hidden = $('#speed').hidden = true;
}
paintTts();