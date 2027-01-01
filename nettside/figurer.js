// Figurer og regelsider. Brukes både av nettsiden og av trykkutgaven.
const tx = (x, y, t, k = '', a = 'middle') => `<text x="${x}" y="${y}" class="${k}" text-anchor="${a}">${t}</text>`;
// Én pilspiss per strek, selv om flere streker står i samme path
const spiss = s => s.replace(/<path class="pil" d="(M[^"]*M[^"]*)" marker-end="url\(#p1\)"\/>/g, (_, d) => d.split(/(?=M)/).map(x => `<path class="pil" d="${x}" marker-end="url(#p1)"/>`).join(''));
// Fonten mangler hevet skrift for 4–9, minus, n og x. Derfor løfter vi vanlige tegn i stedet
const HEVET = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ';
const hev = s => s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ]+/g, x => `<tspan dy="-.45em" font-size=".72em">${[...x].map(c => '0123456789−nx'[HEVET.indexOf(c)]).join('')}</tspan><tspan dy=".324em">\u200b</tspan>`);
const svg = (navn, s, h = 210, k = '') => `<svg${k ? ` class="${k}"` : ''} viewBox="0 0 640 ${h}" role="img" aria-label="${navn}">${hev(spiss(s))}</svg>`;
const F1 = x => +x.toFixed(1);
const FIG = {
  ark(rader = [['Vare', 'Antall', 'Pris (kr)', 'Sum (kr)'], ['Bolt', '40', '12', '=B2*C2'], ['Mutter', '60', '6', '=B3*C3'], ['Skive', '50', '5', '=B4*C4'], ['Sum', '', '', '=SUMMER(D2:D4)']], merk = '') {
    // Siste kolonne er bredere, for der står formlene
    const n = rader[0].length, w = 580 / (n + .4), X = k => 50 + k * w, B = k => k === n - 1 ? w * 1.4 : w, h = Math.min(34, 200 / (rader.length + 1)); let s = '';
    for (let k = 0; k < n; k++) s += `<rect class="flate3" x="${X(k)}" y="4" width="${B(k)}" height="${h}"/>` + tx(X(k) + B(k) / 2, 4 + h / 2 + 6, 'ABCDEF'[k], 'liten');
    rader.forEach((r, i) => {
      const y = 4 + (i + 1) * h; s += `<rect class="flate3" x="14" y="${y}" width="36" height="${h}"/>` + tx(32, y + h / 2 + 6, i + 1, 'liten');
      r.forEach((c, k) => { const f = c.startsWith('=') || merk === 'ABCDEF'[k] + (i + 1); s += `<rect class="${f ? 'flate' : 'hvitf'}" x="${X(k)}" y="${y}" width="${B(k)}" height="${h}"/>` + tx(X(k) + 9, y + h / 2 + 6, c, i && !f ? 'liten' : 'liten fet', 'start'); });
    });
    const H = (rader.length + 1) * h; let l = `M14 4v${H}M630 4v${H}`; for (let i = 0; i <= rader.length + 1; i++) l += `M14 ${4 + i * h}H630`; for (let k = 0; k < n; k++) l += `M${X(k)} 4v${H}`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Regneark. ${rader.map((r, i) => `Rad ${i + 1}: ${r.filter(Boolean).join(', ')}`).join('. ')}.">${s}<path class="celle" d="${l}"/></svg>`;
  },
  fire() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Fire steg: les, planlegg, regn og svar.">${DEF}${[['1', 'Les', 'Hva vet jeg?'], ['2', 'Planlegg', 'Hvilken formel?'], ['3', 'Regn', 'Vis utregningen'], ['4', 'Svar', 'Enhet og setning']].map(([n, a, b], i) => { const x = 16 + i * 156; return `<rect class="flate" x="${x}" y="52" width="140" height="108"/><rect class="ramme" x="${x}" y="52" width="140" height="108"/><circle class="aksf" cx="${x + 70}" cy="52" r="19"/>${tx(x + 70, 60, n, 'mid hvit')}${tx(x + 70, 106, a, 'stor')}${tx(x + 70, 138, b, 'liten')}`; }).join('')}</svg>`;
  },
  tid() {
    return svg('Eksamen varer i fem timer. Del 1 er de tre første timene uten hjelpemidler. Del 2 er de to siste timene med kalkulator og notater på papir.', `${FIG.biter(40, 60, 64, [[336, 'Del 1', 'aksf'], [224, 'Del 2', 'flate']])}${[0, 1, 2, 3, 4, 5].map(i => `<path class="maal" d="M${40 + i * 112} 124v14"/>` + tx(40 + i * 112, 160, i, 'mid')).join('')}${tx(208, 44, '3 timer uten hjelpemidler', 'liten')}${tx(488, 44, '2 timer med kalkulator', 'liten')}${tx(320, 192, 'Timer', 'liten')}`);
  },
  biter(x, y, h, b) { let s = ''; for (const [w, t, k] of b) { s += `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}"/><rect class="ramme" x="${x}" y="${y}" width="${w}" height="${h}"/>` + tx(x + w / 2, y + h / 2 + 7, t, /aksf/.test(k) ? 'mid hvit' : 'mid'); x += w; } return s; },
  laan() {
    const d = (x0, L, t) => { let s = '', r = 100; L.forEach((a, i) => { const x = x0 + i * 44, ha = a * 3, hr = r * .1 * 3; s += `<rect class="flate" x="${x}" y="${(160 - ha).toFixed(1)}" width="34" height="${ha.toFixed(1)}"/><rect class="aksf" x="${x}" y="${(160 - ha - hr).toFixed(1)}" width="34" height="${hr.toFixed(1)}"/>`; r -= a; }); return s + `<path class="ramme" d="M${x0 - 10} 160h230"/>` + tx(x0 + 104, 186, t, 'mid'); };
    const T = 10 / (1 - 1.1 ** -5), ann = []; let r = 100; for (let i = 0; i < 5; i++) { ann.push(T - r * .1); r -= T - r * .1; }
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Serielån har like store avdrag, og terminbeløpet synker. Annuitetslån har like store terminbeløp, og avdraget øker.">${d(80, [20, 20, 20, 20, 20], 'Serielån')}${d(370, ann, 'Annuitetslån')}<rect class="flate" x="210" y="8" width="16" height="16"/>${tx(232, 22, 'avdrag', 'liten', 'start')}<rect class="aksf" x="330" y="8" width="16" height="16"/>${tx(352, 22, 'renter', 'liten', 'start')}</svg>`;
  },
  stolper(data = [['Målefeil', 8], ['Riper', 6], ['Feil hull', 4], ['Annet', 2]], navn = 'Antall avvik', maks = 10, steg = 2, min = 0) {
    const Y = v => 170 - (v - min) / (maks - min) * 130, b = 520 / data.length; let s = '';
    for (let v = min; v <= maks; v += steg) s += `<path class="tynn" d="M90 ${Y(v)}h530"/>` + tx(80, Y(v) + 6, komma(+v.toFixed(2)), 'liten', 'end');
    data.forEach(([n, v], i) => { const x = 95 + i * b + b * .2; s += `<rect class="aksf2" x="${x.toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(b * .6).toFixed(1)}" height="${(170 - Y(v)).toFixed(1)}"/>` + tx(x + b * .3, Y(v) - 7, komma(v), 'mid') + tx(x + b * .3, 194, n, 'liten'); });
    return `<svg class="rutenett" viewBox="0 0 640 210" role="img" aria-label="Stolpediagram. ${navn}: ${data.map(d => d[0] + ' ' + komma(d[1])).join(', ')}. Aksen starter på ${komma(min)}.">${s}<path class="ramme" d="M90 40v130h530"/>${tx(90, 22, navn, 'liten', 'start')}</svg>`;
  },
  linje(data = [[0, 100], [10, 75], [20, 60], [30, 50], [40, 45]], navn = 'Temperatur (°C)', maks = 100, steg = 20, xnavn = 'min') {
    const n = data.length - 1, X = i => 90 + i * 500 / n, Y = v => 170 - v / maks * 130; let s = '';
    for (let v = 0; v <= maks; v += steg) s += `<path class="tynn" d="M90 ${Y(v)}h520"/>` + tx(80, Y(v) + 6, komma(v), 'liten', 'end');
    data.forEach(([x], i) => { s += `<path class="tynn" d="M${X(i)} 40v130"/>` + tx(X(i), 194, i === n ? `${x} ${xnavn}` : x, 'liten'); });
    return `<svg class="rutenett" viewBox="0 0 640 210" role="img" aria-label="Linjediagram. ${navn}: ${data.map(d => `${d[0]} ${xnavn} ${d[1]}`).join(', ')}.">${s}<path class="ramme" d="M90 40v130h520"/><path class="kant" d="M${data.map((d, i) => `${X(i)} ${Y(d[1])}`).join('L')}"/>${data.map((d, i) => `<circle class="aksf" cx="${X(i)}" cy="${Y(d[1])}" r="6"/>`).join('')}${tx(90, 22, navn, 'liten', 'start')}</svg>`;
  },
  telling() {
    const t = (x, y, n) => { let s = ''; for (let i = 0; i < n; i++) s += i % 5 === 4 ? `<path class="pil" d="M${x + Math.floor(i / 5) * 62 - 6} ${y + 24}l50 -20"/>` : `<path class="ramme" d="M${x + Math.floor(i / 5) * 62 + i % 5 * 12} ${y}v28"/>`; return s; };
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tellestreker: målefeil 8, riper 6, feil hull 4, annet 2. Til sammen 20.">${[['Målefeil', 8], ['Riper', 6], ['Feil hull', 4], ['Annet', 2]].map(([n, v], i) => tx(60, 40 + i * 40, n, 'mid', 'start') + t(230, 18 + i * 40, v) + tx(470, 40 + i * 40, v, 'stor')).join('')}<path class="ramme" d="M50 172h460"/>${tx(60, 200, 'I alt', 'mid', 'start')}${tx(470, 200, '20', 'stor')}</svg>`;
  },
  trediagram() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Et stolpediagram, et linjediagram og et sektordiagram."><rect class="aksf2" x="50" y="100" width="30" height="60"/><rect class="aksf2" x="95" y="60" width="30" height="100"/><rect class="aksf2" x="140" y="84" width="30" height="76"/><path class="ramme" d="M35 40v120h150"/><path class="ramme" d="M245 40v120h150"/><path class="kant" d="M250 140l45 -30l45 10l45 -65"/><circle class="aksf" cx="295" cy="110" r="5"/><circle class="aksf" cx="340" cy="120" r="5"/><circle class="aksf" cx="385" cy="55" r="5"/><circle class="flate" cx="530" cy="100" r="62"/><path class="aksf2" d="M530 100V38A62 62 0 0 1 530 162z"/><path class="aksf" d="M530 100V162A62 62 0 0 1 471 81z"/><path class="ramme" d="M530 38v124M530 100L471 81"/><circle class="ramme" cx="530" cy="100" r="62"/>${tx(110, 194, 'Sammenligne', 'liten')}${tx(320, 194, 'Utvikling', 'liten')}${tx(530, 194, 'Deler av en helhet', 'liten')}</svg>`;
  },
  kuttet() {
    const d = (x, a, b, t, h) => `<path class="ramme" d="M${x} 36v124h200"/><rect class="aksf2" x="${x + 30}" y="${160 - a}" width="56" height="${a}"/><rect class="aksf2" x="${x + 114}" y="${160 - b}" width="56" height="${b}"/>` + tx(x + 58, 152 - a, '96', 'mid') + tx(x + 142, 152 - b, '100', 'mid') + tx(x - 8, 166, t, 'aks', 'end') + tx(x + 58, 180, 'A', 'liten') + tx(x + 142, 180, 'B', 'liten') + tx(x + 100, 204, h, 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="De samme tallene, 96 og 100, i to diagrammer. Når aksen starter på 92, ser B dobbelt så stor ut. Når den starter på 0, er de nesten like.">${d(70, 50, 100, '92', 'Aksen starter på 92')}${d(390, 96, 100, '0', 'Aksen starter på 0')}</svg>`;
  },
  sentral() {
    const X = v => 70 + (v - 10) * 62, p = [[11, 0], [12, 0], [15, 0], [15, 1], [17, 0]]; let s = '';
    for (let v = 10; v <= 18; v++) s += `<path class="maal" d="M${X(v)} 124v12"/>` + tx(X(v), 158, v, 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Verdiene 11, 12, 15, 15 og 17 på en tallinje. Gjennomsnittet er 14. Medianen og typetallet er 15."><path class="maal" d="M50 130h540"/>${s}${p.map(([v, h]) => `<circle class="aksf2" cx="${X(v)}" cy="${108 - h * 28}" r="12"/>`).join('')}<path class="kant" d="M${X(14)} 60v70"/><path class="pil" d="M${X(15)} 50v18"/>${tx(X(14) - 10, 50, 'gjennomsnitt 14', 'mid', 'end')}${tx(X(15) - 4, 40, 'median og typetall 15', 'aks', 'start')}${tx(X(14), 194, 'Poeng', 'liten')}</svg>`;
  },
  spredning() {
    const r = (y, d, n) => tx(60, y + 6, n, 'mid', 'start') + `<path class="maal" d="M190 ${y}h400"/><path class="kant" d="M390 ${y - 26}v52"/>` + d.map(v => `<circle class="aksf" cx="${390 + v * 28}" cy="${y}" r="9"/>`).join('') + `<path class="pilr" d="M${390 + d[0] * 28} ${y + 34}h${(d.at(-1) - d[0]) * 28}"/>`;
    return `<svg viewBox="0 0 640 210" role="img" aria-label="To grupper med samme gjennomsnitt. Gruppe A har liten spredning, og gruppe B har stor spredning.">${r(50, [-1.6, -.8, 0, .8, 1.6], 'Gruppe A')}${r(134, [-6, -3.4, .4, 3, 6], 'Gruppe B')}${tx(390, 16, 'samme gjennomsnitt', 'liten')}${tx(390, 200, 'variasjonsbredde', 'liten')}</svg>`;
  },
  vekt() {
    const b = (x, y, t, k, w = 44) => `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="34"/><rect class="ramme" x="${x}" y="${y}" width="${w}" height="34"/>` + tx(x + w / 2, y + 24, t, k === 'aksf' ? 'mid hvit' : 'mid');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Vekt i balanse. På venstre side ligger to x og tallet 5. På høyre side ligger 11. Begge sider er like."><path class="kant" d="M100 122h440M320 122v60M270 182h100"/>${b(130, 88, 'x', 'aksf')}${b(178, 88, 'x', 'aksf')}${b(226, 88, '5', 'flate')}${b(400, 88, '11', 'flate', 100)}${tx(320, 34, '2x + 5 = 11', 'stor')}${tx(320, 64, 'Ta bort 5 på begge sider: 2x = 6, så x = 3', 'liten')}${tx(320, 80, '', 'liten')}</svg>`;
  },
  snu() {
    const b = (x, o) => `<rect class="flate" x="${x}" y="60" width="160" height="72"/><rect class="ramme" x="${x}" y="60" width="160" height="72"/>` + o;
    const f = (x, l, o, u) => tx(x + 52, 104, l, 'stor') + tx(x + 112, 88, o, 'stor') + `<path class="ramme" d="M${x + 92} 97h40"/>` + tx(x + 112, 122, u, 'stor');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Formelen s er lik v ganger t. Del med t: v er lik s delt på t. Del med v: t er lik s delt på v.">${DEF}${b(240, tx(320, 106, 's = v · t', 'stor'))}${b(20, f(20, 'v =', 's', 't'))}${b(460, f(460, 't =', 's', 'v'))}<path class="pil" d="M234 96h-44" marker-end="url(#p1)"/><path class="pil" d="M406 96h44" marker-end="url(#p1)"/>${tx(212, 50, 'del med t', 'aks')}${tx(430, 50, 'del med v', 'aks')}${tx(320, 176, 'Gjør det samme på begge sider', 'liten')}</svg>`;
  },
  rekke() {
    const k = (x, w, t) => `<path class="pilr" d="M${x} 62v12h${w}v-12M${x + w / 2} 74v14"/>` + tx(x + w / 2, 116, t, 'stor');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="4 ganger 2,5 pluss 3 ganger 1,2. Gangestykkene regnes først og blir 10 og 3,6. Summen er 13,6.">${tx(180, 48, '4 · 2,5', 'stor')}${tx(320, 48, '+', 'stor')}${tx(460, 48, '3 · 1,2', 'stor')}${k(120, 120, '10')}${tx(320, 116, '+', 'stor')}${k(400, 120, '3,6')}<path class="pil" d="M160 130v12h320v-12M320 142v16"/>${tx(320, 192, '13,6', 'stor')}${tx(20, 76, 'Først', 'aks', 'start')}${tx(20, 146, 'Så', 'aks', 'start')}</svg>`;
  },
  grader() {
    const X = v => 320 + v * 24; let s = '';
    for (let i = -12; i <= 12; i++) s += `<path class="maal" d="M${X(i)} ${i % 5 ? 112 : 106}v${i % 5 ? 12 : 24}"/>` + (i % 5 ? '' : tx(X(i), 154, String(i).replace('-', '−'), 'mid'));
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tallinje fra minus 12 til 12. Avstanden fra minus 9 til 6 er 15."><rect class="flate" x="${X(-9)}" y="96" width="216" height="44"/><rect class="feilf" x="${X(0)}" y="96" width="144" height="44"/><path class="maal" d="M20 118h600"/>${s}<path class="kant" d="M${X(-9)} 60v80M${X(6)} 60v80"/><path class="pilr" d="M${X(-9)} 66h360"/>${tx(X(-1.5), 50, '9 + 6 = 15', 'stor')}${tx(X(-9), 48, '−9', 'aks')}${tx(X(6), 48, '6', 'aks')}${tx(24, 192, 'Negative tall', 'liten', 'start')}${tx(616, 192, 'Positive tall', 'liten', 'end')}</svg>`;
  },
  brok() {
    const rad = (y, n, k) => [...Array(n)].map((_, i) => `<rect class="${i < k ? 'flate' : 'flate2'}" x="${130 + i * 480 / n}" y="${y}" width="${480 / n}" height="56"/><path class="ramme" d="M${130 + i * 480 / n} ${y}h${480 / n}v56h-${480 / n}z"/>`).join(''), b = (y, t, n) => tx(66, y + 22, t, 'stor') + `<path class="ramme" d="M46 ${y + 30}h40"/>` + tx(66, y + 56, n, 'stor');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tre firedeler dekker like mye som seks åttedeler.">${rad(18, 4, 3)}${rad(110, 8, 6)}${b(14, 3, 4)}${b(106, 6, 8)}<path class="kant" d="M490 8v168"/>${tx(370, 200, 'Tre firedeler er like mye som seks åttedeler', 'liten')}</svg>`;
  },
  veien() {
    const b = (x, o, u) => `<rect class="flate" x="${x}" y="66" width="140" height="84"/><rect class="ramme" x="${x}" y="66" width="140" height="84"/>` + tx(x + 70, 100, o, 'stor') + tx(x + 70, 134, u, 'mid'), p = (x, t) => `<path class="pil" d="M${x} 108h74" marker-end="url(#p1)"/>` + tx(x + 37, 92, t, 'aks');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="5 meter koster 140 kroner. Del på 5: 1 meter koster 28 kroner. Gang med 8: 8 meter koster 224 kroner.">${DEF}${b(20, '5 m', '140 kr')}${p(168, ': 5')}${b(250, '1 m', '28 kr')}${p(398, '· 8')}${b(480, '8 m', '224 kr')}${tx(320, 186, 'Finn 1 først', 'liten')}</svg>`;
  },
  prosent() {
    const X = p => 50 + p * 5.4; let s = ''; for (const p of [0, 25, 50, 75, 100]) s += `<path class="maal" d="M${X(p)} 60v78"/>` + tx(X(p), 48, p + ' %', 'liten') + tx(X(p), 164, p * 8 + ' kr', 'liten');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="800 kroner er 100 prosent. 25 prosent av 800 kroner er 200 kroner."><rect class="flate2" x="50" y="70" width="540" height="58"/><rect class="aksf" x="50" y="70" width="135" height="58"/>${s}${tx(117, 106, '200 kr', 'mid hvit')}${tx(320, 198, '25 % av 800 kr = 0,25 · 800 kr = 200 kr', 'mid')}</svg>`;
  },
  endring() {
    return `<svg viewBox="0 0 640 210" role="img" aria-label="800 kroner minus 25 prosent er 600 kroner. Vekstfaktoren er 0,75."><rect class="flate" x="130" y="30" width="440" height="48"/>${tx(350, 62, '800 kr = 100 %', 'mid')}<rect class="flate" x="130" y="100" width="330" height="48"/><rect class="feilf" x="460" y="100" width="110" height="48"/><path class="ramme" d="M130 100h440v48h-440zM460 100v48M130 30h440v48h-440z"/>${tx(295, 132, '600 kr = 75 %', 'mid')}${tx(515, 132, '−25 %', 'mid')}${tx(116, 62, 'Før', 'aks', 'end')}${tx(116, 132, 'Etter', 'aks', 'end')}${tx(350, 188, '800 kr · 0,75 = 600 kr', 'mid')}</svg>`;
  },
  rund() {
    const X = i => 60 + i * 52; let s = '';
    for (let i = 0; i <= 10; i++) s += `<path class="maal" d="M${X(i)} ${i % 10 ? 112 : 102}v${i % 10 ? 16 : 36}"/>` + tx(X(i), 162, i % 10 ? i : i ? '17,9' : '17,8', i % 10 ? 'liten' : 'mid');
    return `<svg viewBox="0 0 640 210" role="img" aria-label="Tallinje fra 17,8 til 17,9. 17,86 ligger nærmest 17,9 og rundes opp."><rect class="flate2" x="${X(0)}" y="94" width="${52 * 4.5}" height="52"/><rect class="flate" x="${X(4.5)}" y="94" width="${52 * 5.5}" height="52"/><path class="maal" d="M${X(0)} 120h520"/>${s}<circle class="aksf" cx="${X(6)}" cy="120" r="9"/>${DEF}<path class="pil" d="M${X(6)} 104V72H${X(10)}v20" marker-end="url(#p1)"/>${tx(X(6), 54, '17,86', 'stor')}${tx(X(2), 196, '0 til 4: rund ned', 'liten')}${tx(X(7.5), 196, '5 til 9: rund opp', 'liten')}</svg>`;
  },
  // Koordinatsystem. o.x og o.y = [fra, til, steg]. o.f = [[funksjon, klasse, navn, fra, til], ...]. o.p = [[x, y, tekst, dx, dy], ...]. o.l = rette linjestykker [[x1, y1, x2, y2, klasse], ...]
  plott(o) {
    const [x0, x1, xs] = o.x, [y0, y1, ys] = o.y, H = o.h || 250, V = 84, R = 590, T = 30, B = H - 44;
    const X = v => V + (v - x0) / (x1 - x0) * (R - V), Y = v => B - (v - y0) / (y1 - y0) * (B - T), ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1); let s = '';
    for (let v = x0; v <= x1 + 1e-9; v += xs) { s += `<path class="tynn" d="M${F1(X(v))} ${T}V${B}"/>`; if (!o.tom && !(x0 < 0 && Math.abs(v) < 1e-9)) s += tx(F1(X(v)), F1(Y(ay)) + 21, komma(+v.toFixed(2)), 'liten'); }
    for (let v = y0; v <= y1 + 1e-9; v += ys) { s += `<path class="tynn" d="M${V} ${F1(Y(v))}H${R}"/>`; if (!o.tom && !(x0 < 0 && Math.abs(v) < 1e-9)) s += tx(F1(X(ax)) - 9, F1(Y(v)) + 6, komma(+v.toFixed(2)), 'liten', 'end'); }
    s += `<path class="ramme" d="M${F1(X(ax))} ${T - 8}V${B}M${V} ${F1(Y(ay))}H${R + 10}"/>`;
    for (const [a, b, c, d, k] of o.l || []) s += `<path class="${k || 'tynn2'}" d="M${F1(X(a))} ${F1(Y(b))}L${F1(X(c))} ${F1(Y(d))}"/>`;
    for (const [f, k, n, a, b] of o.f || []) {
      const fra = a ?? x0, til = b ?? x1; let d = '', inne = false, siste;
      for (let i = 0; i <= 160; i++) { const x = fra + (til - fra) * i / 160, y = f(x), ok = isFinite(y) && y >= y0 - 1e-9 && y <= y1 + 1e-9; if (ok) { d += `${inne ? 'L' : 'M'}${F1(X(x))} ${F1(Y(y))}`; siste = [X(x), Y(y)]; } inne = ok; }
      s += `<path class="${k || 'kant'}" d="${d}"/>`; if (n && siste) s += siste[0] > 560 && n.length > 1 ? tx(F1(siste[0]) + 4, F1(siste[1]) + (siste[1] < 60 ? 26 : -10), n, (k === 'pil' ? 'aks' : 'mid') + ' halo', 'end') : tx(F1(siste[0]) + 8, Math.max(F1(siste[1]) + 5, 22), n, k === 'pil' ? 'aks' : 'mid', 'start');
    }
    for (const [x, y, t, dx = 10, dy = -10] of o.p || []) s += `<circle class="aksf" cx="${F1(X(x))}" cy="${F1(Y(y))}" r="6"/>` + (t ? tx(F1(X(x)) + dx, F1(Y(y)) + dy, t, 'mid halo', dx < 0 ? 'end' : 'start') : '');
    if (o.yn) s += tx(F1(X(ax)) + (x0 < 0 ? 10 : -4), 15, o.yn, 'liten', x0 < 0 ? 'start' : 'start');
    if (o.xn) s += tx(R + 10, x0 < 0 || y0 < 0 ? F1(Y(ay)) - 8 : H - 4, o.xn, 'liten', 'end');
    return svg(o.navn, s, H, 'rutenett');
  },
  // Histogram. g = klassegrenser, h = høyder
  histo(g = [0, 10, 20, 40, 80], h = [.5, 2.5, 2, .5], xn = 'alder (år)', maks = 3, steg = 1, tomt = false) {
    const X = v => 84 + (v - g[0]) / (g.at(-1) - g[0]) * 500, Y = v => 200 - v / maks * 165; let s = '';
    for (let v = 0; v <= maks + 1e-9; v += steg) s += `<path class="tynn" d="M84 ${F1(Y(v))}h510"/>` + tx(75, F1(Y(v)) + 6, komma(+v.toFixed(2)), 'liten', 'end');
    h.forEach((v, i) => { s += `<rect class="flate" x="${F1(X(g[i]))}" y="${F1(Y(v))}" width="${F1(X(g[i + 1]) - X(g[i]))}" height="${F1(200 - Y(v))}"/><rect class="ramme" x="${F1(X(g[i]))}" y="${F1(Y(v))}" width="${F1(X(g[i + 1]) - X(g[i]))}" height="${F1(200 - Y(v))}"/>` + (tomt ? '' : tx(F1((X(g[i]) + X(g[i + 1])) / 2), F1(Y(v)) - 6, komma(v), 'mid')); });
    return svg(`Histogram. Klassene har grensene ${g.join(', ')} og høydene ${h.map(komma).join(', ')}.`, s + g.map(v => tx(F1(X(v)), 221, v, 'liten')).join('') + `<path class="ramme" d="M84 25v175h512"/>` + tx(84, 16, 'frekvens : klassebredde', 'liten', 'start') + tx(596, 244, xn, 'liten', 'end'), 250, 'rutenett');
  },
  sektor(d = [['Bil', 45], ['Buss', 25], ['Sykkel', 20], ['Annet', 10]], tall = true) {
    const sum = d.reduce((a, x) => a + x[1], 0), k = ['aksf2', 'aksf', 'flate', 'flate3', 'feilf', 'flate2']; let v = -Math.PI / 2, s = '';
    d.forEach(([n, x], i) => { const w = v + x / sum * 2 * Math.PI, P = a => `${F1(170 + 92 * Math.cos(a))} ${F1(105 + 92 * Math.sin(a))}`; s += `<path class="${k[i]}" d="M170 105L${P(v)}A92 92 0 ${w - v > Math.PI ? 1 : 0} 1 ${P(w)}z"/><path class="ramme" d="M170 105L${P(v)}A92 92 0 ${w - v > Math.PI ? 1 : 0} 1 ${P(w)}z"/><rect class="${k[i]}" x="320" y="${24 + i * 34}" width="20" height="20"/><rect class="ramme" x="320" y="${24 + i * 34}" width="20" height="20"/>` + tx(352, 41 + i * 34, n + (tall ? `: ${komma(x)} %` : ''), 'mid', 'start'); v = w; });
    return svg(`Sektordiagram: ${d.map(x => tall ? `${x[0]} ${komma(x[1])} %` : x[0]).join(', ')}.`, s);
  },
  // Sorterte verdier i ruter, med kvartiler
  kvartil(d = [4, 5, 6, 7, 7, 8, 9, 10, 11, 12]) {
    const n = d.length, w = Math.min(58, 560 / n), x0 = 320 - n * w / 2, halv = Math.floor(n / 2), m = (a, b) => { const k = (b - a) / 2, i = a + k; return [k % 1 ? d[i - .5] : (d[i - 1] + d[i]) / 2, k % 1 ? x0 + i * w : x0 + i * w]; };
    const [q1, x1] = m(0, halv), [md, xm] = m(0, n), [q3, x3] = m(n - halv, n); let s = '';
    d.forEach((v, i) => { s += `<rect class="${i >= halv / 2 - .01 && i < n - halv / 2 - .01 ? 'flate' : 'flate2'}" x="${F1(x0 + i * w)}" y="70" width="${w}" height="46"/><rect class="ramme" x="${F1(x0 + i * w)}" y="70" width="${w}" height="46"/>` + tx(F1(x0 + i * w + w / 2), 101, komma(v), 'mid'); });
    for (const [x, t, k] of [[x1, `Q1 = ${komma(q1)}`, 'aks'], [xm, `median = ${komma(md)}`, 'mid'], [x3, `Q3 = ${komma(q3)}`, 'aks']]) s += `<path class="${k === 'aks' ? 'pil' : 'kant'}" d="M${F1(x)} 54v66"/>` + tx(F1(x), 42, t, k);
    return svg(`Sorterte verdier: ${d.map(komma).join(', ')}. Nedre kvartil ${komma(q1)}, median ${komma(md)} og øvre kvartil ${komma(q3)}.`, s + `<path class="pilr" d="M${F1(x1)} 138H${F1(x3)}"/>` + tx(320, 166, `kvartilbredde = ${komma(q3)} − ${komma(q1)} = ${komma(+(q3 - q1).toFixed(2))}`, 'mid') + tx(320, 194, 'De midterste 50 % av verdiene', 'liten'));
  },
  // Figurtall. f(n) gir en liste med punkter [kolonne, rad]
  figurtall(f = n => [...Array(n)].flatMap((_, r) => [...Array(r + 1)].map((_, k) => [k + (n - 1 - r) / 2, r])), antall = 4, navn = 'Trekanttall: 1, 3, 6 og 10 prikker') {
    const b = [...Array(antall)].map((_, i) => f(i + 1)), br = b.map(p => Math.max(...p.map(q => q[0])) + 1), hoy = Math.max(...b.flat().map(q => q[1])) + 1, d = Math.min(30, 570 / (br.reduce((a, c) => a + c) + (antall - 1) * 1.6), 150 / hoy), tot = (br.reduce((a, c) => a + c) + (antall - 1) * 1.6) * d; let x = 320 - tot / 2, s = '';
    b.forEach((p, i) => { const h = Math.max(...p.map(q => q[1])) + 1; s += p.map(([k, r]) => `<circle class="aksf2" cx="${F1(x + (k + .5) * d)}" cy="${F1(168 - (h - r - .5) * d)}" r="${F1(d * .4)}"/>`).join('') + tx(F1(x + br[i] * d / 2), 196, `Figur ${i + 1}`, 'liten'); x += (br[i] + 1.6) * d; });
    return svg(navn, s);
  },
  pinner() {
    let s = ''; [1, 2, 3].forEach((n, i) => { const x = [60, 190, 380][i]; for (let k = 0; k < n; k++) s += `<path class="kant" d="M${x + k * 62 + 4} 56h50M${x + k * 62 + 4} 122h50M${x + k * 62 + 58} 62v54"/>`; s += `<path class="pil" d="M${x} 62v54"/>` + tx(x + n * 31, 160, `${3 * n + 1} pinner`, 'mid') + tx(x + n * 31, 188, `Figur ${n}`, 'liten'); });
    return svg('Kvadrater på rad av pinner. Figur 1 har 4 pinner, figur 2 har 7 og figur 3 har 10. Hvert nytt kvadrat trenger 3 nye pinner.', s);
  },
  // Verdi som endres med samme vekstfaktor
  vekst(v = 1.2, n = 6, start = 10000) {
    const d = [...Array(n + 1)].map((_, i) => start * v ** i), m = Math.max(...d); let s = '';
    d.forEach((y, i) => { const h = y / m * 120, x = 50 + i * 560 / (n + 1), w = 440 / (n + 1); s += `<rect class="aksf2" x="${F1(x)}" y="${F1(165 - h)}" width="${F1(w)}" height="${F1(h)}"/>` + tx(F1(x + w / 2), F1(158 - h), komma(Math.round(y)), n > 7 ? 'skala' : 'liten') + tx(F1(x + w / 2), 188, i, 'liten'); });
    return svg(`Søyler som viser verdien når den ganges med ${komma(v)} for hver periode, fra ${komma(start)} til ${komma(Math.round(d[n]))}.`, s + `<path class="ramme" d="M40 165h570"/>` + tx(40, 20, `Gang med ${komma(v)} for hvert steg`, 'aks', 'start') + tx(610, 206, 'perioder', 'liten', 'end'));
  },
  prosentpoeng() {
    const b = (x, p, n) => `<rect class="flate2" x="${x}" y="40" width="90" height="125"/><rect class="aksf2" x="${x}" y="${165 - p * 1.25}" width="90" height="${p * 1.25}"/><rect class="ramme" x="${x}" y="40" width="90" height="125"/>` + tx(x + 45, 158 - p * 1.25, p + ' %', 'mid') + tx(x + 45, 192, n, 'liten');
    return svg('Andelen øker fra 20 prosent til 30 prosent. Det er 10 prosentpoeng, og det er 50 prosent mer.', b(60, 20, 'Før') + b(200, 30, 'Etter') + tx(330, 74, '30 % − 20 %', 'mid', 'start') + tx(330, 100, '= 10 prosentpoeng', 'aks', 'start') + tx(330, 144, '10 : 20 = 0,50', 'mid', 'start') + tx(330, 170, '= 50 % økning', 'aks', 'start'));
  },
  kjede() {
    const b = (x, t, u) => `<rect class="flate" x="${x}" y="62" width="130" height="74"/><rect class="ramme" x="${x}" y="62" width="130" height="74"/>` + tx(x + 65, 95, t, 'stor') + tx(x + 65, 122, u, 'liten');
    return svg('800 kroner ganger 1,10 er 880 kroner. 880 kroner ganger 0,80 er 704 kroner.', DEF + b(20, '800 kr', 'start') + b(255, '880 kr', 'etter +10 %') + b(490, '704 kr', 'etter −20 %') + `<path class="pil" d="M156 99h90M391 99h90" marker-end="url(#p1)"/>` + tx(201, 84, '· 1,10', 'aks') + tx(436, 84, '· 0,80', 'aks') + tx(320, 186, 'I ett steg: 800 · 1,10 · 0,80 = 704', 'mid'));
  },
  potens() {
    let s = ''; for (let n = 0; n < 5; n++) { const a = 2 ** n; for (let i = 0; i < a; i++) s += `<rect class="${n === 4 ? 'aksf' : 'aksf2'}" x="${40 + n * 122 + i % 4 * 17}" y="${150 - Math.floor(i / 4) * 17}" width="14" height="14"/>`; s += tx(74 + n * 122, 194, `2${'⁰¹²³⁴'[n]} = ${a}`, 'mid'); }
    return svg('Toerpotenser som ruter: 1, 2, 4, 8 og 16. Antallet dobles for hvert steg.', s + tx(40, 40, 'Hver gang eksponenten øker med 1, ganger vi med 2', 'liten', 'start'));
  },
  standard() {
    return svg('384 000 kilometer skrives 3,84 ganger 10 i femte. Kommaet flyttes fem plasser. 0,000 052 meter skrives 5,2 ganger 10 i minus femte.', DEF + tx(160, 50, '384 000', 'stor') + `<path class="pil" d="M210 62c-6 26 -84 26 -92 4" marker-end="url(#p1)"/>` + tx(160, 108, '5 plasser mot venstre', 'liten') + tx(160, 156, '3,84 · 10⁵', 'stor') + `<path class="ramme" d="M320 24v160"/>` + tx(480, 50, '0,000 052', 'stor') + `<path class="pil" d="M434 62c6 26 80 26 96 4" marker-end="url(#p1)"/>` + tx(480, 108, '5 plasser mot høyre', 'liten') + tx(480, 156, '5,2 · 10⁻⁵', 'stor') + tx(160, 190, 'Stort tall: positiv eksponent', 'liten') + tx(480, 190, 'Lite tall: negativ eksponent', 'liten'));
  },
  prefiks() {
    let s = ''; [['tera', '10¹²'], ['giga', '10⁹'], ['mega', '10⁶'], ['kilo', '10³'], ['1', '10⁰'], ['milli', '10⁻³'], ['mikro', '10⁻⁶'], ['nano', '10⁻⁹']].forEach(([a, b], i) => { const x = 12 + i * 77; s += `<rect class="${i === 4 ? 'aksf' : 'flate'}" x="${x}" y="64" width="74" height="72"/>` + tx(x + 37, 94, a, i === 4 ? 'mid hvit' : 'mid') + tx(x + 37, 122, b, i === 4 ? 'mid hvit' : 'liten'); });
    return svg('Prefikser fra tera, 10 i tolvte, til nano, 10 i minus niende. Hvert steg er en faktor på 1000.', s + tx(320, 42, 'Hvert steg er 1000 ganger', 'aks') + tx(12, 170, 'stort', 'liten', 'start') + tx(628, 170, 'lite', 'liten', 'end'));
  },
  rot() {
    let r = ''; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) r += `<rect class="flate" x="${80 + i * 20}" y="${24 + j * 20}" width="19" height="19"/>`;
    return svg('Et kvadrat med areal 49 har side 7. En terning med volum 125 har side 5.', r + tx(150, 190, 'Areal 49 gir side √49 = 7', 'mid') + `<path class="flate2" d="M390 62l36 -36h100l-36 36z"/><path class="flate3" d="M490 62l36 -36v100l-36 36z"/><rect class="flate" x="390" y="62" width="100" height="100"/><path class="ramme" d="M390 62h100v100h-100zM390 62l36 -36h100v100l-36 36M490 62l36 -36"/>` + tx(440, 118, '125', 'stor') + tx(458, 190, 'Volum 125 gir side ∛125 = 5', 'mid'));
  },
  enheter() {
    let s = ''; [['Lengde', '10', 'm  dm  cm  mm'], ['Areal', '100', 'm²  dm²  cm²  mm²'], ['Volum', '1000', 'm³  dm³  cm³  mm³']].forEach(([n, f, u], i) => { const y = 42 + i * 60; s += tx(20, y + 8, n, 'mid', 'start'); u.split('  ').forEach((e, k) => { const x = 130 + k * 126; s += `<rect class="flate" x="${x}" y="${y - 20}" width="74" height="42"/>` + tx(x + 37, y + 8, e, 'mid'); if (k < 3) s += `<path class="pil" d="M${x + 78} ${y + 4}h40" marker-end="url(#p1)"/>` + tx(x + 98, y - 8, '· ' + f, 'aks'); }); });
    return svg('Lengde: gang med 10 for hvert steg. Areal: gang med 100. Volum: gang med 1000.', DEF + s);
  },
  // Skritt i en likning
  likning(l = ['3(x − 2) + 4 = x + 8', '3x − 6 + 4 = x + 8', '3x − x = 8 + 6 − 4', '2x = 10', 'x = 5'], h = ['løs opp parentesen', 'flytt og bytt fortegn', 'trekk sammen', 'del på 2']) {
    return svg(`Løsning steg for steg: ${l.join(', så ')}.`, l.map((t, i) => tx(40, 32 + i * 40, t, i === l.length - 1 ? 'stor' : 'mid', 'start')).join('') + h.map((t, i) => `<path class="pil" d="M330 ${28 + i * 40}c34 2 34 34 0 37"/>` + tx(372, 53 + i * 40, t, 'aks', 'start')).join(''));
  },
  maskin() {
    return svg('Funksjonen som en maskin. Tallet 4 går inn, regelen er 15 ganger x pluss 60, og 120 kommer ut.', DEF + `<rect class="aksf2" x="210" y="50" width="220" height="100"/>` + tx(320, 94, 'f(x) = 15x + 60', 'mid hvit') + tx(320, 124, 'regelen', 'liten hvit') + `<path class="pil" d="M110 100h90M440 100h90" marker-end="url(#p1)"/>` + tx(70, 108, '4', 'stor') + tx(570, 108, '120', 'stor') + tx(70, 150, 'x: km', 'liten') + tx(570, 150, 'f(x): kr', 'liten') + tx(320, 190, 'f(4) = 15 · 4 + 60 = 120', 'mid'));
  },
  syklus() {
    const b = (x, y, t, u) => `<rect class="flate" x="${x}" y="${y}" width="190" height="62"/><rect class="ramme" x="${x}" y="${y}" width="190" height="62"/>` + tx(x + 95, y + 27, t, 'mid') + tx(x + 95, y + 50, u, 'liten');
    return svg('Modelleringsprosessen går i ring: situasjonen, modellen, beregningen og vurderingen.', DEF + b(30, 16, '1 Situasjonen', 'Hva er x og y?') + b(420, 16, '2 Modellen', 'f(x) = …') + b(420, 130, '3 Beregningen', 'regn og les av') + b(30, 130, '4 Vurderingen', 'stemmer det?') + `<path class="pil" d="M226 47h184M515 82v40M414 161H230M125 126V86" marker-end="url(#p1)"/>` + tx(320, 36, 'lag', 'aks') + tx(530, 110, 'bruk', 'aks', 'start') + tx(320, 186, 'tolk', 'aks') + tx(110, 110, 'juster', 'aks', 'end'));
  },
  // Kode til venstre og en tabell som følger variablene til høyre
  spor(k = ['beløp = 10000', 'år = 0', 'while beløp < 13000:', '    beløp = beløp * 1.1', '    år = år + 1', 'print(år)'], t = [['år', 'beløp'], ['0', '10 000'], ['1', '11 000'], ['2', '12 100'], ['3', '13 310']]) {
    return svg(`Et program og en tabell som følger variablene. ${t.slice(1).map(r => `${t[0][0]} ${r[0]}: ${t[0][1]} ${r[1]}`).join('. ')}.`, `<rect class="flate2" x="10" y="14" width="350" height="182"/>` + k.map((l, i) => `<text x="${24 + (l.length - l.trimStart().length) * 10.2}" y="${44 + i * 28}" class="kodet">${l.trim().replace(/</g, '&lt;')}</text>`).join('') + t.map((r, i) => (i ? '' : `<rect class="aksf2" x="390" y="14" width="236" height="34"/>`) + tx(440, 38 + i * 36, r[0], i ? 'mid' : 'mid hvit') + tx(560, 38 + i * 36, r[1], i ? 'mid' : 'mid hvit') + (i ? `<path class="maal" d="M390 ${48 + i * 36}h236"/>` : '')).join(''));
  },
  halvering() {
    let s = '', a = 0, b = 16; const X = v => 130 + v * 30; for (let i = 0; i < 4; i++) { const y = 46 + i * 38, m = (a + b) / 2; s += tx(20, y + 7, `Runde ${i + 1}`, 'liten', 'start') + `<rect class="flate" x="${X(a)}" y="${y - 12}" width="${X(b) - X(a)}" height="24"/><path class="pil" d="M${X(m)} ${y - 16}v32"/>` + tx(X(a) - 6, y + 7, komma(a), 'liten', 'end') + tx(X(b) + 6, y + 7, komma(b), 'liten', 'start'); if (m < 13.54) a = m; else b = m; }
    return svg('Halveringsmetoden. Intervallet fra 0 til 16 halveres for hver runde og lukker seg rundt løsningen 13,54.', s + `<path class="tynn2" d="M${X(13.54)} 20v160"/>` + tx(X(13.54), 200, 'løsningen', 'aks'));
  },
  overgang() {
    const p = (x, d, k, t) => `<path class="ramme" d="M${x} 20v130h170"/>` + d + tx(x + 85, 180, t, 'liten');
    const P = (x, f, k = 'kant') => { let d = ''; for (let i = 0; i <= 40; i++) d += `${i ? 'L' : 'M'}${F1(x + i * 4)} ${F1(150 - f(i / 40) * 120)}`; return `<path class="${k}" d="${d}"/>`; };
    return svg('Tre modeller: rett linje med like stor økning, eksponentiell med lik prosent, og andregradsmodell som snur.', p(30, P(30, t => .2 + .7 * t), '', 'Like mye hver gang') + p(240, P(240, t => .12 * 8 ** t), '', 'Lik prosent hver gang') + p(450, P(450, t => 3.6 * t * (1 - t) + .05), '', 'Opp og så ned') + tx(115, 204, 'lineær', 'aks') + tx(325, 204, 'eksponentiell', 'aks') + tx(535, 204, 'andregrad', 'aks'));
  }
};
const DEF = '<defs><marker id="p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="pilh" d="M0 0L10 5L0 10z"/></marker></defs>';
const tabell = t => `<table>${t.navn ? `<caption>${t.navn}</caption>` : ''}<thead><tr>${t.topp.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${t.rader.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
// Liten tabell inne i en oppgave: første rad er overskriftene
const tab = (...r) => `<table class="lt"><tbody>${r.map(x => `<tr>${x.map((c, i) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const regelside = d => `
  <p class="ingress">${d.hvorfor}</p>
  <div class="to"><section class="slik"><h3>Slik gjør du</h3><ol>${d.slik.map(s => `<li><span>${s}</span></li>`).join('')}</ol></section><figure>${typeof d.fig === 'function' ? d.fig() : FIG[d.fig]()}</figure></div>
  <section class="regel"><h3>${d.regelnavn}</h3><ul>${d.regel.map(s => `<li>${s}</li>`).join('')}</ul></section>
  ${d.tabeller ? `<div class="tab">${d.tabeller.map(tabell).join('')}</div>` : ''}
  <div class="to eks">${d.eks.map((e, i) => `<section class="eksempel"><h3>Eksempel ${i + 1}</h3><p>${e.o}</p><h4>Løsning</h4>${e.l.map(l => `<p>${l}</p>`).join('')}</section>`).join('')}</div>
  <section class="husk"><h3>Husk</h3><p><s>${d.feil[0]}</s> Dette er feil. ${d.feil[1]}</p></section>`;
const kanjeg = (d, li) => `<section class="kan"><h3>Dette skal du kunne</h3><ul>${d.kan.map(li).join('')}</ul></section>`;
const bunnlinje = d => `<p class="km">${d.rb ? `<b>Regelboka:</b> ${d.rb}. ` : ''}<b>Kompetansemål:</b> ${d.km.map(k => KM[k]).join('; ')}.</p>`;
