// Lager nettside/pdf/kapittel-N.pdf og pdf/hele-boka.pdf. Uten argument lages alt, ellers bare det du nevner: node pdf.js 3 4 alle
const { chromium } = require('playwright'), path = require('path'), { execFileSync } = require('child_process'), { KAPITLER } = require('./last.js');
const med = x => process.argv.length < 3 || process.argv.includes(String(x)), rent = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  p.on('pageerror', e => console.log('FEIL', e.message)); p.on('requestfailed', r => console.log('mangler', r.url()));
  const aapne = async kap => { await p.goto(`http://localhost:8123/trykk.html?kap=${kap}`); await p.evaluate(() => window.klar); };
  const skriv = async navn => { const fil = path.join(__dirname, `../nettside/pdf/${navn}.pdf`); await p.pdf({ path: fil, preferCSSPageSize: true, printBackground: true, tagged: navn === 'hele-boka' }); return fil; };
  for (const k of KAPITLER.filter(k => med(k.nr))) { await aapne(k.nr); await skriv(`kapittel-${k.nr}`); }
  if (med('alle')) {
    // Første runde gir sidene. De leses ut av PDF-en, fylles inn i innholdsfortegnelsen, og boka skrives på nytt.
    await aapne('alle'); let forrige = '';
    for (let runde = 0; runde < 4; runde++) {
      const sider = execFileSync('pdftotext', ['-raw', await skriv('hele-boka'), '-'], { maxBuffer: 1e8 }).toString().split('\f').map(s => rent(s).slice(0, 160));
      const start = sider.findIndex(s => s.includes('Kapittel ' + KAPITLER[0].nr + ' '));
      const finn = (id, tekst) => { const i = sider.findIndex((s, j) => j >= start && s.includes(rent(tekst))); if (i < 0) throw Error('Fant ikke siden til ' + tekst); return [id, i + 1]; };
      const tall = Object.fromEntries(KAPITLER.flatMap(k => [finn(`kap-${k.nr}`, `Kapittel ${k.nr} ${k.navn}`), ...k.deler.map(d => finn(`del-${d.id}`, `${d.nr} ${d.navn}`)), finn(`oppdrag-${k.nr}`, k.oppdrag.navn), finn(`fasit-${k.nr}`, `Fasit til kapittel ${k.nr}`)]));
      if (JSON.stringify(tall) === forrige) break; forrige = JSON.stringify(tall);
      await p.evaluate(t => document.querySelectorAll('[data-side]').forEach(e => { e.textContent = t[e.dataset.side]; }), tall);
    }
    console.log(forrige);
  }
  await b.close();
})();
