// Prøver hele nettsiden: alle svarene, oppdragene, utforskerne, kodelaben og bredden på mobil. Trenger server på port 8123.
// node verktoy/test.js [mappe til pyodide fra npm, hvis nettet er stengt]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'); const { KAPITLER, komma } = require('./last.js');
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1200, height: 850 } }), p = await ctx.newPage(), feil = [], bred = [], U = 'http://localhost:8123/index.html', lokal = process.argv[2];
  p.on('pageerror', e => feil.push(e.message)); p.on('console', m => m.type() === 'error' && feil.push(m.text()));
  if (lokal) await ctx.route('https://cdn.jsdelivr.net/pyodide/**', r => r.fulfill({ path: path.join(lokal, path.basename(new URL(r.request().url()).pathname)), headers: { 'access-control-allow-origin': '*' } }));
  let n = 0, ok = 0; const DEL = KAPITLER.flatMap(k => k.deler);
  await p.goto(U);
  for (const d of DEL) {
    await p.goto(U + '#' + d.id);
    for (const u of d.utforsk ? await p.locator('[data-u]').all() : []) for (const v of ['min', 'max']) await u.evaluate((e, v) => { e.value = e[v]; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    if (d.utforsk && /NaN|undefined|Infinity/.test(await p.locator('.utforsk').innerHTML())) feil.push('utforsker ' + d.id);
    for (const niv of new Set(d.oppg.map(o => o.nivaa))) {
      await p.click(`.niv [data-n="${niv}"]`);
      for (const o of d.oppg.filter(o => o.nivaa === niv)) for (const [i, q] of o.sp.entries()) {
        if (q.aapen) continue; const id = `#o${o.nr}${'abcdefgh'[i]}`;
        if (q.v) await p.selectOption(id, { index: q.v.indexOf(q.a) + 1 }); else await p.fill(id, q.bf ? q.a : q.sf ? q.a.toExponential().replace('.', ',').replace('e', '*10^').replace('+', '') : komma(q.a));
        const s = p.locator('.sp', { has: p.locator(id) }); await s.locator('[data-k=sjekk]').click(); n++;
        if (await s.locator('.svar').textContent() === 'Riktig.') ok++; else console.log('ikke godtatt', id, q.a);
      }
    }
  }
  // Ulike skrivemåter for standardform, og hint når formen er feil
  const sf = DEL.find(d => d.id === '2-2').oppg[0]; await p.goto(U + '#2-2'); await p.click('.niv [data-n="1"]');
  for (const v of ['7·10³', '7e3', '7 * 10^3', '7000', '70*10^2', '7*10^4', '7*10^-3', 'hei']) { const id = `#o${sf.nr}a`; await p.fill(id, v); await p.press(id, 'Enter'); console.log(v, '→', await p.locator('.sp', { has: p.locator(id) }).locator('.svar').textContent()); }
  for (const k of KAPITLER) { await p.goto(U + '#oppdrag-' + k.nr); for (const [i, [f, , m]] of k.oppdrag.felt.entries()) await p.fill(`#x${k.nr}${f}1`, m === 'text' ? 'Prøve' : String(4 + i * 4)); await p.click('#regn'); console.log(k.nr, await p.locator('#res').innerText()); }
  if (lokal) { await p.goto(U + '#8-4'); const kjor = async () => { await p.click('#kjor'); await p.waitForFunction(() => !document.querySelector('#kjor').disabled, null, { timeout: 90000 }); return p.locator('#ut').textContent(); }; for (let i = 0; i < 4; i++) { await p.click(`[data-m="${i}"]`); console.log(await kjor()); } await p.fill('#kode', 'x = 1\nwhile x > 0:\n    x = x + 1'); console.log(await kjor()); await p.fill('#kode', 'x = 20 000\nprint(x)'); console.log(await kjor()); await p.fill('#kode', 'x = 1\nprint(y)'); console.log(await kjor()); }
  await p.goto(U + '#hjem'); await p.reload(); console.log((await p.locator('.kort small').allTextContents()).join(' | '));
  const m = await b.newPage({ viewport: { width: 360, height: 760 }, colorScheme: 'dark' }); await m.goto(U);
  for (const h of ['hjem', ...KAPITLER.flatMap(k => [`kap-${k.nr}`, ...k.deler.map(d => d.id), `oppdrag-${k.nr}`])]) { await m.goto(U + '#' + h); for (const niv of await m.locator('.niv:not(.maler) button').all()) { await niv.click(); const w = await m.evaluate(() => document.documentElement.scrollWidth); if (w > 360) bred.push([h, w]); } const w = await m.evaluate(() => document.documentElement.scrollWidth); if (w > 360) bred.push([h, w]); }
  console.log({ n, ok, feil, bred }); await b.close();
})();
