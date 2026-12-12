/* titles.js: turns raw PDF filenames into proper Title + Author.
   Shared by sync.js (Node) and app.js (browser), so both always agree.

   To fix any book: add a line to OVERRIDES below, then run `node sync.js`.
   Key   = the START of the slugged filename (lowercase, words joined by dashes).
   Value = [title, author]. */
(function (root) {
  const OVERRIDES = {
    // Business, Entrepreneurship & Economics
    "sowell-basic-economics": ["Basic Economics: A Citizen's Guide to the Economy", "Thomas Sowell"],
    "the-almanack-of-naval": ["The Almanack of Naval Ravikant", "Eric Jorgenson"],
    "the-e-myth-revisited": ["The E-Myth Revisited", "Michael E. Gerber"],
    "the-lean-startup": ["The Lean Startup", "Eric Ries"],
    "the-mom-test": ["The Mom Test", "Rob Fitzpatrick"],
    "the-personal-mba": ["The Personal MBA", "Josh Kaufman"],

    // Computer & Technology
    "4900-14-security": ["Security Engineering", "Ross Anderson"],
    "charles-petzold-code": ["Code: The Hidden Language of Computer Hardware and Software", "Charles Petzold"],
    "computernetworki0000jame": ["Computer Networking: A Top-Down Approach", "James F. Kurose & Keith W. Ross"],
    "grokking-documentation": ["Grokking Documentation", ""],
    "the-web-application-hacker": ["The Web Application Hacker's Handbook", "Dafydd Stuttard & Marcus Pinto"],

    // Fiction
    "crimepunishment00": ["Crime and Punishment", "Fyodor Dostoevsky"],
    "harry-potter-and-the-sorcerer": ["Harry Potter and the Sorcerer's Stone", "J. K. Rowling"],
    "orwell1984": ["Nineteen Eighty-Four", "George Orwell"],
    "the-alchemist": ["The Alchemist", "Paulo Coelho"],
    "oceanofpdf-com-the-alchemist": ["The Alchemist", "Paulo Coelho"],
    "the-stranger": ["The Stranger", "Albert Camus"],
    "tokillamockingbird": ["To Kill a Mockingbird", "Harper Lee"],

    // Filmmaking
    "john-berger-ways-of-seeing": ["Ways of Seeing", "John Berger"],
    "on-directing-film": ["On Directing Film", "David Mamet"],
    "preview-9781000433692": ["Untitled Preview", ""],            // TODO: set the real title and author
    "the-visual-story": ["The Visual Story", "Bruce Block"],
    "walter-murch": ["In the Blink of an Eye", "Walter Murch"],

    // Graphic Design, Colour Theory & Visual Communication
    "9780300179354": ["Interaction of Color", "Josef Albers"],      // TODO: verify, matched by ISBN from memory
    "the-design-of-everyday-things": ["The Design of Everyday Things", "Don Norman"],
    "thinking-with-type": ["Thinking with Type", "Ellen Lupton"],
    "tufte-visual-display": ["The Visual Display of Quantitative Information", "Edward R. Tufte"],

    // History & Civilisation
    "gombrich": ["A Little History of the World", "E. H. Gombrich"],
    "india-after-gandhi": ["India After Gandhi", "Ramachandra Guha"],
    "prisoners-of-geography": ["Prisoners of Geography", "Tim Marshall"],
    "read-722pg": ["The Silk Roads", "Peter Frankopan"],
    "sapiens": ["Sapiens: A Brief History of Humankind", "Yuval Noah Harari"],
    "the-crusades": ["The Crusades: The Authoritative History of the War for the Holy Land", "Thomas Asbridge"],
    "the-muqaddimah": ["The Muqaddimah", "Ibn Khaldun"],

    // Islam
    "georgejordac": ["The Voice of Human Justice", "George Jordac"],
    "kupdf-net-the-succession": ["The Succession to Muhammad", "Wilferd Madelung"],
    "the-study-quran": ["The Study Quran", "Seyyed Hossein Nasr (Ed.)"],
    "the-clear-quran": ["The Clear Quran: A Thematic English Translation", "Dr. Mustafa Khattab"],

    // Philosophy & Critical Thinking
    "bjgpbookreview": ["Justice: What's the Right Thing to Do?", "Michael J. Sandel"],
    "meditationsofmar00": ["Meditations", "Marcus Aurelius"],
    "sophie-s-world": ["Sophie's World", "Jostein Gaarder"],

    // Psychology & Human Behaviour
    "632ecf70b27a5": ["Man's Search for Meaning", "Viktor E. Frankl"],
    "behave": ["Behave", "Robert M. Sapolsky"],
    "daniel-kahneman-thinking": ["Thinking, Fast and Slow", "Daniel Kahneman"],
    "sacks-oliver": ["The Man Who Mistook His Wife for a Hat", "Oliver Sacks"],
    "the-happiness-hypothesis": ["The Happiness Hypothesis", "Jonathan Haidt"],

    // Science
    "astrophysics-for-people": ["Astrophysics for People in a Hurry", "Neil deGrasse Tyson"],
    "carl-sagan-cosmos": ["Cosmos", "Carl Sagan"],
    "islam-and-science": ["Islam and Science", ""],
    "the-selfish-gene": ["The Selfish Gene", "Richard Dawkins"],

    // Self Help
    "atomic-habits": ["Atomic Habits", "James Clear"],
    "l-0000602269": ["Untitled Book", ""],                         // TODO: set the real title and author
    "maxwell-maltz": ["Psycho-Cybernetics", "Maxwell Maltz"],
    "rework": ["Rework", "Jason Fried & David Heinemeier Hansson"],
    "rich-dad-poor-dad": ["Rich Dad Poor Dad", "Robert T. Kiyosaki"],
    "the-psychology-of-money": ["The Psychology of Money", "Morgan Housel"],
    "zero-to-one": ["Zero to One", "Peter Thiel & Blake Masters"],

    // Writing
    "2000-on-writing": ["On Writing: A Memoir of the Craft", "Stephen King"],
    "bird-by-bird": ["Bird by Bird", "Anne Lamott"],
    "cu31924014450716": ["Untitled Book", ""]                      // TODO: set the real title and author
  };
  for (let n = 1; n <= 5; n++) {
    OVERRIDES[`urdu-kids-imamia-deeniyat-vol-${n}`] = [`Imamia Deeniyat, Vol. ${n}`, "Tanzeemul Makatib"];
  }
  // Longest key first, so specific keys win over short ones
  const KEYS = Object.keys(OVERRIDES).sort((a, b) => b.length - a.length);

  const ACRONYMS = new Set(['MBA', 'AI', 'PHP', 'HTML', 'CSS', 'JS', 'SQL', 'API', 'DNA', 'UX', 'UI', 'UK', 'USA', 'TCP', 'IP', 'HTTP', 'OS', 'II', 'III', 'IV']);
  const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'with']);

  // Same slug rule everywhere: lowercase, accents stripped, non-alphanumerics become single dashes
  const slugOf = (p) => String(p).split(/[\\/]/).pop().replace(/\.[a-z0-9]{2,4}$/i, '')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

  // Title Case that keeps acronyms and mixed-case words (iPhone, McGraw); safe to run twice
  function titleCase(s) {
    const shout = !/[a-z]/.test(s);
    let first = true;
    return s.replace(/[A-Za-z][A-Za-z’']*/g, (m, at) => {
      const lead = first || /:\s*$/.test(s.slice(0, at));
      first = false;
      if (ACRONYMS.has(m.toUpperCase())) return m.toUpperCase();
      if (!shout && m !== m.toLowerCase()) return m;
      const low = m.toLowerCase();
      return !lead && SMALL.has(low) ? low : low[0].toUpperCase() + low.slice(1);
    });
  }

  // Strips archive and site noise (PDFDrive, OceanofPDF, years, ISBNs, ids)
  function polish(raw) {
    const s = String(raw)
      .replace(/\([^)]*\b(?:19|20)\d{2}\b[^)]*\)/g, ' ')
      .replace(/\(\s*(?:pdfdrive|z-?library|libgen)[^)]*\)/gi, ' ')
      .replace(/\b(?:oceanofpdf\.com|kupdf\.net)/gi, ' ')
      .replace(/\bread \d+pg pdf book\b/gi, ' ')
      .replace(/\b[a-z]*\d{4,}[a-z0-9]*\b/gi, (t) => (/^(?:19|20)\d{2}$/.test(t) ? t : ' '))
      .replace(/\b[a-z]\d[a-z]\d\b/gi, ' ')
      .replace(/\bpdf\b/gi, ' ')
      .replace(/_\d{1,3}$/, '').replace(/[_\s]+text$/i, '').replace(/_/g, ' ')
      .replace(/\s+/g, ' ').trim();
    return s ? titleCase(s) : '';
  }

  const isName = (s) => {
    const w = s.split(' ');
    return w.length >= 2 && w.length <= 4 &&
      w.every((x) => /^(?:[A-Z]\.|[A-Z][a-z’'-]+)$/.test(x) && !SMALL.has(x.toLowerCase()));
  };

  // Fallback for files without an override: "Title - Author" / "Title by Author"
  function parse(stem) {
    let s = String(stem).replace(/\.pdf$/i, '')
      .replace(/^(?=[0-9a-f]*\d)[0-9a-f]{10,}[-_ ]/i, '')
      .replace(/^\d{4}[-_ ]+(?:[l1]?\d{1,2}[-_ ]+)?(?=[a-z])/i, '')
      .replace(/_\d{1,3}$/, '').replace(/_text$/i, '')
      .replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
    if (!s.includes(' ')) s = s.replace(/-/g, ' ');
    let title = polish(s), author = '';
    const dash = s.split(/\s+[-–—]{1,2}\s+/);
    const by = s.match(/^(.+?) by (.+)$/i);
    const lastFirst = (x) => x.replace(/^([^,]+),\s*(.+)$/, '$2 $1');
    if (dash.length === 2) {
      const [a, b] = dash.map(polish);
      if (isName(lastFirst(a)) && !isName(b)) [author, title] = [lastFirst(a), b];
      else if (isName(b) && !isName(a)) [title, author] = [a, b];
    } else if (by && isName(polish(by[2]))) {
      [title, author] = [polish(by[1]), polish(by[2])];
    }
    return { title: title.length > 2 ? title : 'Untitled', author };
  }

  // Path or filename -> { title, author, curated }  (curated = came from OVERRIDES)
  function resolve(file) {
    const key = slugOf(file);
    const hit = KEYS.find((k) => key.startsWith(k));
    if (hit) return { title: OVERRIDES[hit][0], author: OVERRIDES[hit][1], curated: true };
    return { ...parse(String(file).split(/[\\/]/).pop()), curated: false };
  }

  const api = { OVERRIDES, slugOf, polish, parse, resolve, titleCase };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.Titles = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);