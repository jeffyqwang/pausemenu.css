// Checks both demo pages and every theme in a local Chrome, at 1280 and 390 px, in English and Chinese. No dependencies.
//   node tests/check.mjs           contrast, sideways overflow, clipped text; screenshots go to tests/out/
//   node tests/check.mjs --break   plants mistakes: the check must fail
//   CHROME=/path/to/chrome node tests/check.mjs
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
].find(existsSync);
if (!chrome) throw new Error('Chrome not found. Set CHROME.');
const out = join(root, 'tests/out');
mkdirSync(out, { recursive: true });

const broken = process.argv.includes('--break');
const zh = [['Same page.', '同一个页面，'], ['Pick another skin.', '换一种皮肤'], ['>Design notes<', '>设计笔记<'], ['>Status<', '>状态<'], ['>Tags<', '>标签<'], ['>Options<', '>选项<'],
  ['Why slanted blocks feel fast', '为什么斜切的色块看起来快'], ['One hue is enough for a whole page', '一个色相就能撑起一整页'],
  ['Let the number be bigger than the title', '让数字比标题还大'], ['Tilt the box, never the paragraph', '歪的是盒子，不是正文'],
  ['Pour-over coffee,', '手冲咖啡，'], ['step by step.', '一步一步来'], ['>First brew<', '>第一次冲<'], ['>Weekly<', '>每周冲<'], ['>Every day<', '>天天冲<'], ['>Fixing the taste<', '>味道不对怎么调<'],
  ['Wet all the grounds and wait. They swell and bubble.', '把咖啡粉全部打湿，然后等一会儿，粉会鼓起来冒泡。'], ['>Water per pour<', '>每次的注水量<'], ['>Second<', '>第二次注水<'], ['>Sour, thin<', '>发酸，寡淡<'], ['>Grind coarser<', '>磨粗一点<'],
  ['Watch the clock, not the kettle.', '看时间，别看水壶。'], ['>Balanced<', '>均衡<'], ['>Each later pour<', '>之后每次注水<']];

// Runs inside the page
function measure() {
  const problems = [];
  const parse = c => { const m = c.match(/[\d.]+/g).map(Number); return m.length < 4 ? [...m, 1] : m; };
  const over = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const back = el => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      for (const which of ['::after', '::before', null]) {   // boxes painted by full-size pseudo elements count too
        const s = getComputedStyle(e, which);
        if (which && (s.content === 'none' || s.top !== '0px' || s.bottom !== '0px' || s.left !== '0px' || s.right !== '0px')) continue;
        const c = parse(s.backgroundColor); if (c[3]) layers.push(c);
        if (c[3] === 1) return layers.reverse().reduce((b, l) => over(l, b));
      }
    }
    return layers.reverse().reduce((b, l) => over(l, b), [0, 0, 0, 1]);
  };
  let count = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement, text = walker.currentNode.textContent.trim();
    if (!text || el.closest('script, option, svg')) continue;
    count++;
    const s = getComputedStyle(el), a = lum(over(parse(s.color), back(el))), b = lum(back(el));
    const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05), size = parseFloat(s.fontSize);
    const need = size >= 24 || (size >= 18.66 && s.fontWeight >= 700) ? 3 : 4.5;
    if (ratio < need) problems.push(`contrast ${ratio.toFixed(2)} "${text.slice(0, 30)}"`);
    if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth && s.overflowX !== 'visible' && !el.closest('pre')) problems.push(`clipped "${text.slice(0, 30)}"`);
  }
  const width = document.documentElement.clientWidth;
  window.scrollTo(400, 0);   // focus and find-in-page can scroll sideways even without a scroll bar
  if (window.scrollX) problems.push(`page scrolls sideways by ${window.scrollX}`);
  window.scrollTo(0, 0);
  document.querySelectorAll('.pm-page *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width && !el.closest('pre') && (r.right > width + 1 || r.left < -1)) problems.push(`off the page ${el.tagName}.${el.className} ${Math.round(r.left)}..${Math.round(r.right)} of ${width}`);
  });
  return { count, problems, height: Math.ceil(document.querySelector('.pm-page').getBoundingClientRect().height) };
}

const run = args => new Promise(done => {
  const profile = mkdtempSync(join(tmpdir(), 'pm-'));
  let text = '';
  const p = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`, '--virtual-time-budget=6000', ...args], { stdio: ['ignore', 'pipe', 'ignore'] });
  p.stdout.on('data', d => text += d);
  p.on('exit', () => { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); done(text); });
});

const sources = Object.fromEntries(['index', 'guide'].map(page => [page, readFileSync(join(root, page + '.html'), 'utf8')]));
let failed = 0;
const jobs = [];
for (const file of ['index', 'guide']) for (const theme of ['midnight', 'heist', 'channel', 'hud', 'gilded']) for (const [lang, width] of [['en', 1280], ['en', 390], ['zh', 1280], ['zh', 390]]) jobs.push([file, theme, lang, width]);

async function one([source, theme, lang, width]) {
  const name = `${source === 'index' ? '' : source + '-'}${theme}-${lang}-${width}`;
  let html = sources[source].replace('<head>', `<head><base href="${pathToFileURL(root)}/">`).replace('data-theme="midnight"', `data-theme="${theme}"`)
    .replace(/<html lang="en">/, `<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}">`)
    .replace('new URLSearchParams(location.search)', `new URLSearchParams('still&theme=${theme}')`);
  if (lang === 'zh') for (const [a, b] of zh) html = html.replaceAll(a, b);
  if (broken) html = html.replace('</head>', '<style>.pm .pm-footer{color:#555}.pm .pm-panel{min-width:1400px}</style></head>');
  // Chrome cannot make a window narrower than 500 px, so the page is measured in a frame
  const page = height => `<!doctype html><body style="margin:0"><iframe id="f" style="display:block;border:0;width:${width}px;height:${height}px"></iframe><pre id="r"></pre><script>
    const f = document.getElementById('f'); f.srcdoc = ${JSON.stringify(html).replaceAll('</', '<\\/')};
    f.onload = () => f.contentDocument.fonts.ready.then(() => { const w = f.contentWindow; const r = w.eval('(' + ${JSON.stringify(measure.toString())} + ')()'); document.getElementById('r').textContent = '@@' + JSON.stringify(r) + '@@'; });
  </script>`;
  const file = join(out, name + '.html');
  writeFileSync(file, page(900));
  const dom = await run(['--window-size=1400,900', '--dump-dom', pathToFileURL(file).href]);
  const match = dom.match(/@@(\{.*?\})@@/s);
  if (!match) { failed++; return console.log(`FAIL ${name}: no result`); }
  const r = JSON.parse(match[1].replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>'));
  writeFileSync(file, page(r.height));
  await run([`--window-size=${Math.max(width, 500)},${r.height}`, `--screenshot=${join(out, name + '.png')}`, pathToFileURL(file).href]);
  rmSync(file);
  if (r.problems.length || r.count < 40) failed++;
  console.log(`${r.problems.length ? 'FAIL' : 'ok  '} ${name}: ${r.count} texts, ${r.problems.length} problems`);
  [...new Set(r.problems)].slice(0, 8).forEach(p => console.log('       ' + p));
}
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await one(jobs.shift()); }));
console.log(failed ? `${failed} failed` : 'PASS');
process.exitCode = failed ? 1 : 0;
