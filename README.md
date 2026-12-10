# The Open Library

## Folders
    khushboo-open-library/
      index.html  style.css  books.js  app.js  README.md
      pdfs/ business/ computer-tech/ fiction/ filmmaking/ graphic-design/ history/
            islam/ philosophy/ psychology/ science/ self-help/ writing/

PDF names must match books.js exactly (lowercase), e.g. pdfs/fiction/pride-and-prejudice.pdf

## Run locally
Use VS Code Live Server, or `python -m http.server`. Double-clicking index.html will not load PDFs.

## Deploy
Drag the folder onto https://app.netlify.com/drop, or push to GitHub and import it in Netlify
(no build command; publish directory is the project root).

## Good to know
- Replaced a PDF under the same name? Clear site data so its cover is extracted again.
- GitHub rejects files over 100 MB.
- First visit may download whole PDFs to make covers, which uses bandwidth. Compress large files.