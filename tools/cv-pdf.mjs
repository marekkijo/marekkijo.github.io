// Prints the home page (the single source of the CV) to assets/Marek_Kijo_CV.pdf (English)
// and assets/Marek_Kijo_CV_PL.pdf (Polish), using the print styles of assets/cv.css.
// Usage: node tools/cv-pdf.mjs  (serves the repository root itself; CHROME_PATH may name a Chromium binary)
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}/`;

const CLAUSE = {
  en: 'I hereby consent to the processing of my personal data included in this CV for the purposes of the recruitment process, in accordance with Regulation (EU) 2016/679 (GDPR). The personal data in this document is provided for recruitment purposes only and may not be shared with third parties or stored beyond the recruitment process without my consent.',
  pl: 'Wyrażam zgodę na przetwarzanie moich danych osobowych zawartych w niniejszym CV na potrzeby procesu rekrutacji, zgodnie z rozporządzeniem (UE) 2016/679 (RODO). Dane osobowe w tym dokumencie udostępniam wyłącznie w celach rekrutacyjnych; nie wolno ich przekazywać osobom trzecim ani przechowywać po zakończeniu rekrutacji bez mojej zgody.',
};
const OUT = { en: 'assets/Marek_Kijo_CV.pdf', pl: 'assets/Marek_Kijo_CV_PL.pdf' };

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  for (const lang of ['en', 'pl']) {
    const page = await browser.newPage();
    // The page fetches YouTube thumbnails for the (unprinted) video cards; nothing outside the site is needed.
    await page.route(/^https?:\/\//, (r) => r.request().url().startsWith(base) ? r.continue() : r.abort());
    await page.goto(`${base}?lang=${lang}`, { waitUntil: 'load' });
    await page.waitForFunction((l) => document.documentElement.lang === l, lang);
    await page.evaluate(() => {
      for (const d of document.querySelectorAll('details.more')) d.open = true;
      document.title = 'Marek Kijo – CV';
    });
    await page.emulateMedia({ media: 'print' });
    await page.pdf({
      path: join(root, OUT[lang]), format: 'A4', printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;padding:0 15mm;font:6.4pt/1.35 Arial,'Liberation Sans',Arimo,sans-serif;color:#777;display:flex;gap:6mm;align-items:flex-end">
        <span style="flex:1">${CLAUSE[lang]}</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
      tagged: true, outline: false,
    });
    await page.close();
    console.log('wrote', OUT[lang]);
  }
} finally {
  await browser.close();
  server.close();
}
