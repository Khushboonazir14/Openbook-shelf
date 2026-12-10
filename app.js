const $ = (s) => document.querySelector(s);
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
async function pageToBlob(doc, num, width) {
  const page = await doc.getPage(num);
  const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
  const canvas = make('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.88));
  canvas.width = canvas.height = 0; // release memory
  page.cleanup();
  return blob;
}

/* ---------- CoverExtractor: page 1 -> IndexedDB ---------- */
const CoverExtractor = (() => {
  const db = new Promise((res) => {
    try {
      const r = indexedDB.open('open-library', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('covers');
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch { res(null); }
  });
  async function idb(mode, action) {
    const d = await db;
    if (!d) return null;
    return new Promise((res) => {
      const r = action(d.transaction('covers', mode).objectStore('covers'));
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    });
  }
  async function extract(path) {
    let task;
    try {
      task = await openPdf(path, { disableAutoFetch: true, disableStream: true });
      const blob = await pageToBlob(await task.promise, 1, 360);
      await idb('readwrite', (s) => s.put(blob, path));
      return blob;
    } catch { return null; } // missing PDF: keep typographic cover
    finally { task?.destroy(); }
  }
  // Max two extractions at a time
  const queue = [];
  let active = 0;
  function pump() {
    while (active < 2 && queue.length) {
      const { path, done } = queue.shift();
      active++;
      extract(path).then(done).finally(() => { active--; pump(); });
    }
  }
  return {
    async get(path) {
      return (await idb('readonly', (s) => s.get(path))) ||
        new Promise((done) => { queue.push({ path, done }); pump(); });
    }
  };
})();

/* ---------- Shelves ---------- */
const coverWatcher = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach(async ({ target }) => {
    coverWatcher.unobserve(target);
    const blob = await CoverExtractor.get(target.dataset.pdf);
    if (!blob) return;
    const img = new Image();
    img.alt = '';
    img.src = URL.createObjectURL(blob);
    img.onload = () => target.querySelector('.cover').replaceChildren(img);
  });
}, { rootMargin: '200px' });

const rows = CATEGORIES.map((category) => {
  const books = BOOKS.filter((b) => b.category === category);
  const section = make('section', 'row');
  const head = make('div', 'head');
  const count = make('span');
  head.append(make('h2', '', category), count);
  const shelf = make('div', 'shelf');
  const items = books.map((book) => {
    const button = make('button', 'book');
    button.dataset.pdf = book.pdfPath;
    button.setAttribute('aria-label', `Read ${book.title} by ${book.author}`);
    const cover = make('span', 'cover');
    const fallback = make('span', 'fallback');
    fallback.append(make('b', '', book.title), make('small', '', book.author));
    cover.append(fallback);
    button.append(cover);
    button.onclick = () => pullOut(book, button);
    shelf.append(button);
    coverWatcher.observe(button);
    return { book, button };
  });
  const ledge = make('div', 'ledge');
  ledge.append(shelf);
  section.append(head, ledge);
  $('#library').append(section);
  return { category, section, count, items };
});

/* ---------- Search and filter ---------- */
let activeCategory = 'All';
const plural = (n) => `${n} ${n === 1 ? 'book' : 'books'}`;
function applyFilter() {
  const q = $('#search').value.trim().toLowerCase();
  let total = 0;
  rows.forEach((row) => {
    let n = 0;
    row.items.forEach(({ book, button }) => {
      const match = (activeCategory === 'All' || book.category === activeCategory) &&
        `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(q);
      button.hidden = !match;
      if (match) n++;
    });
    row.section.hidden = !n;
    row.count.textContent = plural(n);
    total += n;
  });
  $('#count').textContent = plural(total);
  $('#empty').hidden = total > 0;
}
['All', ...CATEGORIES].forEach((name) => {
  const pill = make('button', '', name);
  pill.setAttribute('aria-pressed', name === 'All');
  pill.onclick = () => {
    activeCategory = name;
    [...$('#pills').children].forEach((p) => p.setAttribute('aria-pressed', p === pill));
    applyFilter();
  };
  $('#pills').append(pill);
});
$('#search').oninput = applyFilter;
applyFilter();

/* ---------- Theme ---------- */
const root = document.documentElement;
const paintToggle = () => { $('#theme').textContent = root.dataset.theme === 'dark' ? '☀︎' : '☾'; };
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme', root.dataset.theme);
  paintToggle();
};
paintToggle();

/* ---------- 3D pull-out ---------- */
let flying = false;
let opener = null;
async function pullOut(book, button) {
  if (flying) return;
  flying = true;
  opener = button;
  const cover = button.querySelector('.cover');
  const r = cover.getBoundingClientRect();
  const flyer = cover.cloneNode(true);
  flyer.classList.add('flyer');
  Object.assign(flyer.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  document.body.append(flyer);
  const x = innerWidth / 2 - r.left - r.width / 2;
  const y = innerHeight / 2 - r.top - r.height / 2;
  const scale = Math.min((innerHeight * 0.75) / r.height, (innerWidth * 0.8) / r.width);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  await flyer.animate([
    { transform: 'none' },
    { transform: 'perspective(1200px) translateY(-16px) scale(1.1)', offset: 0.25 },
    { transform: `perspective(1200px) translate(${x}px, ${y}px) scale(${scale}) rotateY(-18deg)` }
  ], { duration: still ? 1 : 650, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished;
  openReader(book);
  flyer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' })
    .finished.then(() => { flyer.remove(); flying = false; });
}

/* ---------- Reader ---------- */
let reader = null; // state of the open book

async function openReader(book) {
  closeReader();
  const state = reader = { book, urls: new Map(), busy: new Set() };
  $('#reader').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#rtitle').textContent = book.title;
  $('#status').textContent = 'Opening book…';
  $('#pageNo').textContent = '';
  $('#close').focus();
  try {
    state.task = await openPdf(book.pdfPath, { disableAutoFetch: true, disableStream: true });
    state.doc = await state.task.promise;
    const first = (await state.doc.getPage(1)).getViewport({ scale: 1 });
    if (reader !== state) return state.task.destroy(); // closed while loading

    const single = innerWidth < 768;
    const ratio = first.width / first.height;
    const stage = $('#stage');
    const maxW = (stage.clientWidth - 24) / (single ? 1 : 2);
    const height = Math.floor(Math.min(stage.clientHeight - 24, maxW / ratio));
    const width = Math.floor(height * ratio);
    state.renderWidth = width * Math.min(devicePixelRatio, 2) * 1.25;

    $('#status').textContent = '';
    $('#bookHost').style.width = `${single ? width : width * 2}px`;
    const block = make('div');
    $('#bookHost').append(block);
    // Empty page shells are cheap; pixels are added lazily
    state.pages = Array.from({ length: state.doc.numPages }, () => make('div', 'page'));
    block.append(...state.pages);

    const saved = Number(store.get(`bookmark:${book.id}`)) || 0;
    state.flip = new St.PageFlip(block, {
      width, height, size: 'fixed', showCover: true, usePortrait: true,
      startPage: Math.min(saved, state.doc.numPages - 1),
      maxShadowOpacity: 0.35, flippingTime: 700, mobileScrollSupport: false
    });
    state.flip.loadFromHTML(state.pages);
    state.flip.on('flip', (e) => showPage(state, e.data));
    showPage(state, state.flip.getCurrentPageIndex());
  } catch (err) {
    console.error(err);
    if (reader === state) {
      $('#status').textContent = `This book could not be opened. Check that the file exists at ${book.pdfPath}.`;
    }
  }
}

// Keep current spread ±2 pages rendered; free everything else
function showPage(state, index) {
  state.index = index;
  store.set(`bookmark:${state.book.id}`, index);
  $('#pageNo').textContent = `Page ${index + 1} of ${state.doc.numPages}`;
  const wanted = (i) => i >= state.index - 2 && i <= state.index + 3;

  state.urls.forEach((url, i) => {
    if (wanted(i)) return;
    state.pages[i].replaceChildren();
    URL.revokeObjectURL(url);
    state.urls.delete(i);
  });
  [0, 1, -1, 2, -2, 3].map((d) => index + d).forEach(async (i) => {
    if (!state.pages[i] || state.urls.has(i) || state.busy.has(i)) return;
    state.busy.add(i);
    try {
      const blob = await pageToBlob(state.doc, i + 1, state.renderWidth);
      if (reader === state && wanted(i)) {
        // <img> survives StPageFlip's page cloning on mobile; a <canvas> would turn blank
        const img = new Image();
        img.alt = `Page ${i + 1}`;
        img.draggable = false;
        img.src = URL.createObjectURL(blob);
        state.urls.set(i, img.src);
        state.pages[i].replaceChildren(img);
      }
    } catch (err) { if (reader === state) console.error(err); }
    state.busy.delete(i);
  });
}

function closeReader() {
  if (!reader) return;
  reader.flip?.destroy();
  reader.task?.destroy();
  reader.urls.forEach((url) => URL.revokeObjectURL(url));
  reader = null;
  $('#bookHost').replaceChildren();
  $('#reader').hidden = true;
  $('#reader').classList.remove('zoomed');
  $('#zoom').textContent = 'Zoom in';
  $('#zoom').setAttribute('aria-pressed', false);
  document.body.style.overflow = '';
}
const exit = () => { closeReader(); opener?.focus(); };

$('#close').onclick = exit;
$('#prev').onclick = () => reader?.flip?.flipPrev();
$('#next').onclick = () => reader?.flip?.flipNext();
$('#zoom').onclick = () => {
  const on = $('#reader').classList.toggle('zoomed');
  $('#zoom').textContent = on ? 'Zoom out' : 'Zoom in';
  $('#zoom').setAttribute('aria-pressed', on);
};
addEventListener('keydown', (e) => {
  if (!reader) return;
  if (e.key === 'Escape') exit();
  if (e.key === 'ArrowRight') reader.flip?.flipNext();
  if (e.key === 'ArrowLeft') reader.flip?.flipPrev();
});

// Rebuild the spread when the width changes (rotation, window resize)
let lastWidth = innerWidth, timer;
addEventListener('resize', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (reader && innerWidth !== lastWidth) openReader(reader.book);
    lastWidth = innerWidth;
  }, 300);
});