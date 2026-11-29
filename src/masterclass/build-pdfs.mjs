// Makes the two prompt-guide PDFs in public/downloads/ from the .txt files next to this script.
// Run after editing a guide: node src/masterclass/build-pdfs.mjs  (needs Playwright with Chromium)
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
// Playwright isn't a site dependency; load it from wherever it's installed (global install works).
const { chromium } = createRequire(import.meta.url)('playwright');
import { masterclass, guides, loadGuide } from './guides.mjs';

const root = new URL('../../', import.meta.url).pathname;
const asData = (path, type) => `data:${type};base64,${readFileSync(join(root, path)).toString('base64')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fonts = `
@font-face { font-family: Outfit; font-weight: 500 700; src: url(${asData('public/fonts/outfit-latin.woff2', 'font/woff2')}); }
@font-face { font-family: Archivo; font-weight: 400 700; src: url(${asData('public/fonts/archivo-latin.woff2', 'font/woff2')}); }`;
const logo = asData('public/images/logo-white.png', 'image/png');

function body(text) {
  // Plain text with "* " bullets and numbered lines; ALL-CAPS lines become small headings.
  return text.split('\n').map((line) => {
    const t = line.trim();
    if (!t) return '<div class="gap"></div>';
    if (t.startsWith('* ')) return `<p class="li">• ${esc(t.slice(2))}</p>`;
    if (/^[A-Z0-9 &:–\-/,]{6,}$/.test(t) && /[A-Z]{3}/.test(t)) return `<p class="caps">${esc(t)}</p>`;
    return `<p>${esc(t)}</p>`;
  }).join('\n');
}

function html(guide) {
  const days = loadGuide(guide);
  const parts = days.map((d) => `${d.day ? `<h2>${esc(d.day)}</h2>` : ''}${d.prompts.map((p) => `
    <section class="prompt"><h3>${esc(p.title)}</h3><div class="box">${body(p.text)}</div></section>`).join('')}`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
  @page { size: Letter; margin: 0.6in 0.7in 0.7in; }
  * { box-sizing: border-box; }
  body { font-family: Archivo, sans-serif; color: #032742; font-size: 10.5pt; line-height: 1.45; margin: 0; }
  .cover { background: #032742; color: #fff; border-radius: 14px; padding: 28px 32px; margin-bottom: 22px; }
  .cover img { height: 46px; }
  .tag { display: inline-block; background: #65bc46; color: #032742; font-weight: 700; letter-spacing: .18em; font-size: 8.5pt; border-radius: 99px; padding: 5px 14px; margin-top: 18px; }
  h1 { font-family: Outfit; font-size: 26pt; line-height: 1.05; margin: 12px 0 8px; }
  .cover p { margin: 0; color: #dbe6ef; }
  .cover .credit { color: #f2af32; font-weight: 600; margin-top: 10px; }
  .how { border-left: 4px solid #f2af32; padding: 4px 0 4px 14px; margin: 0 0 18px; color: #4a5d6e; }
  h2 { font-family: Outfit; font-size: 15pt; margin: 22px 0 6px; color: #1f7b44; break-after: avoid; }
  h3 { font-family: Outfit; font-size: 12pt; margin: 16px 0 6px; break-after: avoid; }
  .box { background: #f5f8f6; border: 1px solid #e3e8ec; border-radius: 10px; padding: 12px 16px; }
  .box p { margin: 0 0 2px; }
  .box .li { padding-left: 14px; text-indent: -10px; }
  .box .caps { font-weight: 700; margin-top: 4px; }
  .gap { height: 8px; }
  .foot { margin-top: 24px; font-size: 9pt; color: #4a5d6e; border-top: 1px solid #e3e8ec; padding-top: 10px; }
  </style></head><body>
  <div class="cover"><img src="${logo}" alt="Black Catalyst Network">
    <div><span class="tag">FREE PROMPTS</span></div>
    <h1>${esc(guide.title)}</h1>
    <p>${esc(guide.blurb)}</p>
    <p class="credit">From the BCN masterclass "${esc(masterclass.title)}" with ${esc(masterclass.host)}, ${esc(masterclass.date)}.</p>
  </div>
  <p class="how">Copy each prompt into your AI tool (Muse, ChatGPT, Claude or similar). Replace anything in [BRACKETS] with your own details. Check everything the AI writes before you send it, and only include experience you really have.</p>
  ${parts}
  <p class="foot">Black Catalyst Network · blackcatalystnetwork.ca/webinars/let-ai-apply-for-you/ · Free to use and share.</p>
  </body></html>`;
}

const browser = await chromium.launch();
const dir = mkdtempSync(join(tmpdir(), 'bcn-pdf-'));
for (const guide of guides) {
  const page = await browser.newPage();
  const file = join(dir, `${guide.slug}.html`);
  writeFileSync(file, html(guide));
  await page.goto(`file://${file}`);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: join(root, 'public', guide.pdf), format: 'Letter', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:8px;color:#4a5d6e;width:100%;text-align:center;font-family:sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
  await page.close();
  console.log('wrote', guide.pdf);
}
await browser.close();
