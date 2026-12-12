/* sync.js: scans ./pdfs/<folder>/*.pdf and writes books.js.
   Run from the project root:  node sync.js
   Titles and authors come from titles.js (edit OVERRIDES there to fix any book). */
const fs = require("fs");
const path = require("path");
const Titles = require("./titles.js");

const catMap = {
  "business": "Business, Entrepreneurship & Economics",
  "computer-tech": "Computer & Technology",
  "fiction": "Fiction",
  "filmmaking": "Filmmaking",
  "graphic-design": "Graphic Design, Colour Theory & Visual Communication",
  "history": "History & Civilisation",
  "islam": "Islam",
  "philosophy": "Philosophy & Critical Thinking",
  "psychology": "Psychology & Human Behaviour",
  "science": "Science",
  "self-help": "Self Help",
  "writing": "Writing"
};

const list = [];
const review = [];
let i = 1;

const folders = fs.readdirSync("pdfs").sort();
for (const folder of folders) {
  const dir = path.join("pdfs", folder);
  if (!fs.statSync(dir).isDirectory()) continue;

  for (let file of fs.readdirSync(dir).sort()) {
    if (!file.toLowerCase().endsWith(".pdf")) continue;

    // Remove URL-breaking characters (# % & + ?) from the real filename
    const safeFile = file.replace(/[#%&+?]/g, "").replace(/\s+/g, " ").trim();
    if (safeFile !== file) {
      fs.renameSync(path.join(dir, file), path.join(dir, safeFile));
      console.log(`Renamed: ${file}  ->  ${safeFile}`);
      file = safeFile;
    }

    const { title, author, curated } = Titles.resolve(file);
    if (!curated && !author) review.push(`${folder}/${file}  ->  "${title}"`);

    list.push({
      id: `book-${i++}`,
      title,
      author,
      category: catMap[folder] || folder.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      pdfPath: `pdfs/${folder}/${file}`
    });
  }
}

const out = `const CATEGORIES = ${JSON.stringify([...new Set(list.map((b) => b.category))], null, 2)};\n\n` +
            `const BOOKS = ${JSON.stringify(list, null, 2)};\n`;
fs.writeFileSync("books.js", out);
console.log(`Synced! Total books in library: ${list.length}`);

if (review.length) {
  console.log(`\n${review.length} file(s) were guessed from the filename and have no author. Add them to OVERRIDES in titles.js:`);
  review.forEach((r) => console.log("  " + r));
}