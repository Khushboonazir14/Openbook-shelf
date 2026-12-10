const fs = require("fs");
const path = require("path");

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
let i = 1;

for (const folder of fs.readdirSync("pdfs")) {
  const dir = path.join("pdfs", folder);
  if (!fs.statSync(dir).isDirectory()) continue;

  for (let file of fs.readdirSync(dir)) {
    if (!file.toLowerCase().endsWith(".pdf")) continue;

    // Remove URL-breaking characters (#, %, &, +, ?) automatically
    const safeFile = file.replace(/[#%&+?]/g, "").replace(/\s+/g, " ").trim();
    if (safeFile !== file) {
      fs.renameSync(path.join(dir, file), path.join(dir, safeFile));
      file = safeFile;
    }

    const title = file
      .replace(/\.pdf$/i, "")
      .replace(/^[0-9a-f]{10,}-/i, "")
      .replace(/\s*PDF$/i, "")
      .replace(/[-_]+/g, " ")
      .trim();

    list.push({
      id: `book-${i++}`,
      title,
      author: "",
      category: catMap[folder] || folder,
      pdfPath: `pdfs/${folder}/${file}`
    });
  }
}

const out = `const CATEGORIES = ${JSON.stringify(Object.values(catMap), null, 2)};\n\nconst BOOKS = ${JSON.stringify(list, null, 2)};\n`;
fs.writeFileSync("books.js", out);
console.log(`Synced! Total books in library: ${list.length}`);
