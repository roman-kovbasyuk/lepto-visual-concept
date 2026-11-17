// Make media/thumbs/<slide id>.webp (640x360) for the overview grid.
// Usage: node tools/thumbs.cjs <deck url>     (the deck must be served over http)
// Needs Playwright: npm i -D playwright (or set PLAYWRIGHT=/path/to/node_modules/playwright).
const path = require('node:path'), fs = require('node:fs');
let pw; try { pw = require(process.env.PLAYWRIGHT || 'playwright'); } catch (e) { console.error('Playwright is missing. Run: npm i -D playwright'); process.exit(1); }
const URL = process.argv[2]; const OUT = path.join(__dirname, '..', 'media', 'thumbs'); fs.mkdirSync(OUT, { recursive: true });
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
(async () => {
  const b = await pw.chromium.launch({ headless: true, ...(fs.existsSync(chrome) ? { executablePath: chrome } : {}) });
  const p = await b.newPage({ viewport: { width: 1600, height: 960 } });
  await p.addInitScript(() => { try { localStorage.setItem('deck-cmt', '0'); } catch (e) {} });
  await p.goto(URL);
  await p.addStyleTag({ content: '.navfloat,.vbtn{display:none!important}' });
  await p.waitForFunction(() => document.getElementById('pre').classList.contains('done'), null, { timeout: 60000 });
  const ids = await p.evaluate(() => [...document.querySelectorAll('.slide')].map(s => s.dataset.id));
  for (let i = 0; i < ids.length; i++) {
    await p.evaluate(k => { location.hash = '#' + k; }, i + 1);
    await p.waitForTimeout(i === 0 ? 3200 : 2600);
    const r = await p.evaluate(() => document.getElementById('frame').getBoundingClientRect().toJSON());
    const png = (await p.screenshot({ clip: { x: r.x, y: r.y, width: r.width, height: r.height } })).toString('base64');
    const webp = await p.evaluate(async src => {
      const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode();
      const c = document.createElement('canvas'); c.width = 640; c.height = 360;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 640, 360);
      return c.toDataURL('image/webp', 0.78).split(',')[1];
    }, png);
    fs.writeFileSync(path.join(OUT, ids[i].replace(/[^a-z0-9.-]/gi, '-') + '.webp'), Buffer.from(webp, 'base64'));
  }
  console.log(ids.length, 'thumbs'); await b.close();
})();
