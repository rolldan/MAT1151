// Nettsiden: menyen, regelsidene, utforskerne, kodelaben, oppgavene med sjekk av svar, og oppdragene.
{
const LAGER = '2py-mat1151', bok = 'abcdefgh'; let KAP; const $ = s => document.querySelector(s);
let L = {}; try { L = JSON.parse(localStorage.getItem(LAGER)) || {}; } catch { }
const lagre = () => { try { localStorage.setItem(LAGER, JSON.stringify(L)); } catch { } };
const tall = s => { const t = String(s).replace(/[\s\u00a0]/g, '').replace('−', '-').replace(',', '.'); return /^-?\d*\.?\d+$|^-?\d+\.$/.test(t) ? Number(t) : NaN; };
const trygg = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const alle = d => d.oppg.flatMap(o => o.sp.map((p, i) => ({ p, id: `o${o.nr}${bok[i]}` }))).filter(x => !x.p.aapen);
const klart = d => alle(d).filter(x => L[x.id]?.ok).length;

// Svar som 3/4 eller 1 3/4. Rett verdi på feil form får et hint i stedet for bare «feil».
function brok(p, s) {
  const les = t => { const m = String(t).trim().replace(/\s+/g, ' ').replace(/ ?\/ ?/, '/').match(/^(?:(\d+) )?(\d+)\/(\d+)$/); return m && +m[3] ? { h: +(m[1] || 0), t: +m[2], n: +m[3], v: +(m[1] || 0) + m[2] / m[3] } : null; };
  const x = les(s), f = les(p.a), lik = v => Math.abs(v - f.v) < 1e-9;
  if (!x) return lik(tall(s)) ? [0, 'Verdien stemmer, men skriv svaret som brøk.'] : [null, 'Skriv svaret som brøk, for eksempel 5/6.'];
  if (!lik(x.v)) return [0, 'Ikke ennå. Prøv en gang til, eller se på løsningen.'];
  if (x.h === f.h && x.t === f.t && x.n === f.n) return [1, 'Riktig.'];
  if (!!x.h !== !!f.h) return [0, f.h ? 'Verdien stemmer, men skriv svaret som blandet tall.' : 'Verdien stemmer, men skriv svaret som én brøk.'];
  return [0, 'Verdien stemmer, men brøken kan forkortes.'];
}
// Svar på standardform: 3,2*10^5, 3,2 · 10⁵ eller 3,2e5
function standard(p, s) {
  const t = String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => '0123456789-'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(c)]).join('')).replace(/[\s\u00a0()]/g, '').replace(/−/g, '-').replace(/,/g, '.').toLowerCase();
  const m = t.match(/^(-?\d*\.?\d+)(?:[*·x×]10\^|e)([+-]?\d+)$/) || (t.match(/^10\^([+-]?\d+)$/) ? [0, 1, t.slice(3)] : null);
  const lik = v => Math.abs(v - p.a) <= Math.abs(p.a) * 5e-4;
  if (!m) return lik(tall(s)) ? [0, 'Verdien stemmer, men skriv svaret på standardform.'] : [null, 'Skriv svaret slik: 3,2*10^5 eller 3,2*10^-5.'];
  const a = +m[1], v = +`${a}e${+m[2]}`;
  if (lik(v)) return Math.abs(a) >= 1 && Math.abs(a) < 10 ? [1, 'Riktig.'] : [0, 'Verdien stemmer, men tallet foran må være fra 1 til 10.'];
  return [0, lik(v * 10) || lik(v / 10) ? 'Nesten. Sjekk eksponenten.' : lik(+`${a}e${-m[2]}`) ? 'Nesten. Sjekk fortegnet i eksponenten.' : 'Ikke ennå. Prøv en gang til, eller se på løsningen.'];
}
function vurder(p, s) {
  if (p.bf) return brok(p, s);
  if (p.sf) return standard(p, s);
  if (p.v) return s === p.a ? [1, 'Riktig.'] : [0, 'Ikke ennå. Prøv en gang til, eller se på løsningen.'];
  const x = tall(s);
  if (Number.isNaN(x)) return [null, `Skriv bare tallet, for eksempel 12,5.${p.u ? ' Enheten står allerede.' : ''}`];
  const t = p.t ?? Math.max(Math.abs(p.a) * 5e-4, 1e-9);
  if (Math.abs(x - p.a) <= t + 1e-9) return [1, 'Riktig.'];
  if (x === -p.a) return [0, 'Tallet stemmer, men sjekk fortegnet.'];
  for (const k of [10, 100, 1000, 10000, 1e6]) {
    if (Math.abs(x / k - p.a) <= t) return [0, `Sifrene stemmer, men svaret er ${komma(k)} ganger for stort. Sjekk ${p.u ? 'enhetene' : 'kommaet'}.`];
    if (Math.abs(x * k - p.a) <= t) return [0, `Sifrene stemmer, men svaret er ${komma(k)} ganger for lite. Sjekk ${p.u ? 'enhetene' : 'kommaet'}.`];
  }
  if (Math.abs(x - p.a) <= Math.abs(p.a) * .02) return [0, 'Nesten. Sjekk avrundingen, og vent med å runde av til slutt.'];
  return [0, 'Ikke ennå. Se på stegene øverst, og prøv igjen.'];
}

function delspm(o, p, i) {
  const id = `o${o.nr}${bok[i]}`, m = L[id] || {}, q = `${bok[i]}) ${p.q}`;
  const felt = p.aapen ? `<textarea id="${id}">${trygg(m.s)}</textarea>`
    : p.v ? `<select id="${id}"><option value="">Velg</option>${p.v.map(v => `<option${m.s === v ? ' selected' : ''}>${v}</option>`).join('')}</select>`
    : `<input type="text" inputmode="${p.bf || p.sf || p.a < 0 ? 'text' : 'decimal'}"${p.sf ? ' placeholder="3,2*10^5"' : ''} autocomplete="off" id="${id}" value="${trygg(m.s)}"><span>${p.u}</span>`;
  return `<div class="sp" data-o="${o.nr}" data-i="${i}"><label for="${id}">${q}</label><div class="rad">${felt}${p.aapen ? '' : '<button class="kn" type="button" data-k="sjekk">Sjekk</button>'}<button class="kn lys" type="button" data-k="vis" aria-expanded="false">Vis løsning</button></div><p class="svar ${m.ok ? 'j' : ''}" role="status">${m.ok ? 'Riktig.' : ''}</p><div class="los" hidden>${p.aapen ? '' : `<b>${fasit(p)}</b><br>`}${p.l}</div></div>`;
}
const oppgaver = (d, n) => d.oppg.filter(o => o.nivaa === n).map(o => `<article class="oppg"><div><h3><b>${o.nr}</b>${o.tittel}</h3><p>${o.tekst}</p>${o.fig ? `<figure>${o.fig()}</figure>` : ''}</div><div>${o.sp.map((p, i) => delspm(o, p, i)).join('')}</div></article>`).join('');

const rad = (href, nr, navn, k, n, tekst) => `<a href="#${href}"><span class="nr">${nr}</span><span>${navn}</span><span${n ? ` class="bar"><i style="width:${k / n * 100}%"></i` : ""}></span><small>${tekst || `${k} av ${n} riktig`}</small></a>`;
const sum = (k, f) => k.deler.reduce((s, d) => s + f(d), 0);

const GRUPPER = [['Lære', 'Regler, eksempler og oppgaver på tre nivåer. Kapitlene har samme nummer som i regelboka.', k => k.nr <= 8], ['Øve til prøve og eksamen', 'Blandede oppgaver, vanlige feil og en hel øveeksamen.', k => k.nr === 9], ['Vise kompetanse', 'Utforskende oppgaver, samarbeid, ekte tall og prosjekt.', k => k.nr === 10]];
function hjem() {
  $('#side').innerHTML = `<section class="helt"><div class="bred"><div><h1>Matematikk for påbygg</h1><p>Les regelen, se et eksempel, og regn oppgaver på det nivået som passer deg. Du ser med en gang om svaret er riktig.</p><a class="kn" href="#kap-${KAPITLER[0].nr}">Start med kapittel ${KAPITLER[0].nr}</a><div class="snar"><a href="#9-5">Øveeksamen</a><a href="#8-4">Kodelab</a><a href="pdf/hele-boka.pdf" target="_blank" rel="noopener">Hele boka som PDF</a></div></div>
    <div class="benk"><div id="graf"></div><label for="skyv">Du setter inn 10 000 kr. Dra for å endre renta.</label><input type="range" id="skyv" min="0" max="15" step="1" value="7"><div class="dom" role="status" id="dom"></div></div></div></section>
    <div class="bred">${GRUPPER.map(([n, t, f]) => `<h2>${n}</h2><p class="kapdel">${t}</p><div class="kort">${KAPITLER.filter(f).map(k => rad(`kap-${k.nr}`, k.nr, k.navn, sum(k, klart), sum(k, d => alle(d).length))).join('')}</div>`).join('')}<div class="neste"></div></div>`;
  const vis = () => { const p = +$('#skyv').value, v = 1 + p / 100; $('#graf').innerHTML = FIG.vekst(+v.toFixed(2), 8, 10000); $('#dom').innerHTML = `<span>Vekstfaktor: ${komma(+v.toFixed(2))}</span><strong>Etter 8 år: ${komma(Math.round(1e4 * v ** 8))} kr</strong>`; };
  $('#skyv').oninput = vis; vis();
}

function kapside() {
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1><span class="nr">${KAP.nr}</span>${KAP.navn}</h1></div><p class="ingress">${KAP.intro}</p>
    <div class="kort">${KAP.deler.map(d => rad(d.id, d.nr, d.navn, klart(d), alle(d).length)).join('')}${rad(`oppdrag-${KAP.nr}`, '✓', KAP.oppdrag.navn, 0, 0, KAP.oppdrag.kort)}</div>
    <div class="neste"><a class="kn" href="#${KAP.deler[0].id}">Start med ${KAP.deler[0].nr}</a><a class="kn lys" href="pdf/kapittel-${KAP.nr}.pdf" target="_blank" rel="noopener">Kapittelet som PDF</a></div></div>`;
}

// Utforsker: glidere som tegner figuren på nytt. d.utforsk.vis får verdiene og gir [figur, tekst].
const utforsk = d => !d.utforsk ? '' : `<section class="utforsk"><h3>Utforsk: ${d.utforsk.navn}</h3><div class="skyv">${d.utforsk.skyv.map(([id, n, lo, hi, st, v]) => `<label>${n}: <output id="ut-${id}"></output><input type="range" data-u="${id}" min="${lo}" max="${hi}" step="${st}" value="${v}"></label>`).join('')}</div><figure></figure><p role="status"></p></section>`;
function utforskStart(d) {
  const e = $('.utforsk'); if (!e) return;
  const vis = () => { const v = {}; e.querySelectorAll('[data-u]').forEach(i => { v[i.dataset.u] = +i.value; $('#ut-' + i.dataset.u).textContent = komma(+i.value); }); const [f, t] = d.utforsk.vis(v); e.querySelector('figure').innerHTML = f; e.querySelector('p').textContent = t; };
  e.oninput = vis; vis();
}

// Kodelab: Python i nettleseren med Pyodide. Den hentes først når eleven trykker på Kjør.
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.27.0/full/'; let python;
const lab = d => !d.lab ? '' : `<section class="lab"><h3>Kodelab</h3><p>Velg et program, les koden, og trykk på Kjør. Endre tall, og kjør på nytt.</p><div class="niv maler" role="group" aria-label="Velg program">${d.lab.map((m, i) => `<button type="button" data-m="${i}" aria-pressed="${!i}">${m.navn}</button>`).join('')}</div><label for="kode">Python-kode</label><textarea id="kode" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea><div class="rad"><button class="kn" id="kjor" type="button">Kjør</button><button class="kn lys" id="tilbake" type="button">Hent tilbake koden</button></div><pre class="ut" id="ut" role="status">Her kommer utskriften.</pre></section>`;
function labStart(d) {
  if (!d.lab) return; let n = 0; const K = $('#kode'), U = $('#ut');
  const hent = i => { n = i; K.value = d.lab[i].kode; U.textContent = 'Her kommer utskriften.'; document.querySelectorAll('.maler button').forEach((b, j) => b.setAttribute('aria-pressed', j === i)); };
  $('.maler').onclick = e => { if (e.target.dataset.m) hent(+e.target.dataset.m); }; $('#tilbake').onclick = () => hent(n); hent(0);
  $('#kjor').onclick = async () => {
    const kn = $('#kjor'); kn.disabled = true; U.textContent = python ? 'Kjører …' : 'Henter Python. Første gang kan det ta litt tid …';
    try {
      python ??= (async () => { if (!window.loadPyodide) await new Promise((ok, nei) => { const s = document.createElement('script'); s.src = PYODIDE + 'pyodide.js'; s.onload = ok; s.onerror = () => { s.remove(); nei(Error('nett')); }; document.head.append(s); }); return loadPyodide({ indexURL: PYODIDE }); })();
      const py = await python, ut = []; py.setStdout({ batched: t => { if (ut.length < 400) ut.push(t); } });
      // Vaktposten stopper løkker som aldri tar slutt, så siden ikke fryser
      py.globals.set('_kode', K.value);
      await py.runPythonAsync(`import sys
_n = 0
def _vakt(ramme, hendelse, arg):
    global _n
    _n += 1
    if _n > 1000000:
        raise RuntimeError("for lang")
    return _vakt
sys.settrace(_vakt)
try:
    exec(compile(_kode, "program", "exec"), {"__name__": "__main__"})
finally:
    sys.settrace(None)`);
      U.textContent = ut.join('\n') || 'Programmet er ferdig, men skrev ikke ut noe.';
    } catch (e) {
      const m = String(e.message || e); if (!window.loadPyodide) python = undefined;
      const linje = m.match(/File "program", line (\d+)(?![\s\S]*File "program")/)?.[1], siste = m.trim().split('\n').pop();
      U.textContent = m === 'nett' ? 'Fikk ikke hentet Python. Sjekk at du er på nett, og prøv igjen.' : /for lang/.test(m) ? 'Programmet stoppet ikke av seg selv. Sjekk betingelsen i while-løkka.' : `${linje ? `Feil i linje ${linje}: ` : ''}${siste}`;
    }
    kn.disabled = false;
  };
}

function delside(d) {
  const niv = L['niv' + d.id] || 1, i = KAP.deler.indexOf(d), neste = KAP.deler[i + 1];
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1><span class="nr">${d.nr}</span>${d.navn}</h1></div>${regelside(d)}${utforsk(d)}${lab(d)}${bunnlinje(d)}
    <h2>Oppgaver</h2>${d.ingress ? `<p class="ingress">${d.ingress}</p>` : ''}<div class="niv" role="group" aria-label="${d.nivaer ? 'Velg del' : 'Velg nivå'}">${nivaaer(d).map((t, j) => `<button type="button" data-n="${j + 1}" aria-pressed="${j + 1 === niv}">${t}</button>`).join('')}</div><div id="liste">${oppgaver(d, niv)}</div>
    ${kanjeg(d, (k, j) => `<li><label><input type="checkbox" id="k${d.id}-${j}" ${L[`k${d.id}-${j}`] ? 'checked' : ''}>${k}</label></li>`)}
    <div class="neste"><a class="kn" href="#${neste ? neste.id : `oppdrag-${KAP.nr}`}">Neste: ${neste ? neste.navn : KAP.oppdrag.navn.split(':')[0]}</a><a class="kn lys" href="#kap-${KAP.nr}">Til kapittel ${KAP.nr}</a></div></div>`;
  utforskStart(d); labStart(d);
  $('.niv:not(.maler)').onclick = e => { const n = +e.target.dataset?.n; if (!n) return; L['niv' + d.id] = n; lagre(); document.querySelectorAll('.niv:not(.maler) button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === n)); $('#liste').innerHTML = oppgaver(d, n); };
}

const oppdrag = () => skjema(KAP.oppdrag);

// Et skjema med noen felt per rad. O.regn får én rad og gir en setning, eller null hvis noe mangler.
function skjema(O) {
  const id = (f, i) => `x${KAP.nr}${f}${i}`, rader = [...Array(O.antall)].map((_, i) => i + 1);
  $('#side').innerHTML = `<div class="bred"><div class="tittel"><h1>${O.navn}</h1></div><p class="ingress">${O.intro}</p><section class="slik"><h3>Slik gjør dere</h3><ol>${O.steg.map(s => `<li><span>${s}</span></li>`).join('')}</ol></section>
    <div class="handel" style="--felt:${O.felt.length}">${rader.map(i => `<fieldset><legend>${O.rad} ${i}</legend>${O.felt.map(([f, n, m]) => `<label for="${id(f, i)}">${n}<input type="text" inputmode="${m}" autocomplete="off" id="${id(f, i)}" value="${trygg(L[id(f, i)])}"></label>`).join('')}</fieldset>`).join('')}</div>
    <p>Regn ut selv først. Trykk på knappen når dere vil sjekke.</p><p style="margin-top:12px"><button class="kn" id="regn" type="button">Vis resultatet</button></p><div id="res" role="status"></div>
    <section class="husk" style="margin-top:24px"><h3>Snakk sammen</h3>${O.snakk.map(s => `<p>${s}</p>`).join('')}</section><div class="neste"><a class="kn lys" href="#kap-${KAP.nr}">Til kapittel ${KAP.nr}</a></div></div>`;
  $('#regn').onclick = () => {
    const svar = rader.map(i => { const x = Object.fromEntries(O.felt.map(([f, , m]) => [f, m === 'text' ? L[id(f, i)] : tall(L[id(f, i)] ?? '')])), t = O.regn(x); return t && `<p class="svar"><b>${trygg(x.a || `${O.rad} ${i}`)}:</b> ${t}</p>`; }).filter(Boolean);
    $('#res').innerHTML = svar.join('') || '<p class="svar n">Fyll ut alle feltene i minst én rad.</p>';
  };
}

function rute() {
  const h = location.hash.slice(1);
  KAP = KAPITLER.find(k => [`kap-${k.nr}`, `oppdrag-${k.nr}`, ...k.deler.map(d => d.id)].includes(h));
  const d = KAP?.deler.find(x => x.id === h), punkter = KAP ? [[`kap-${KAP.nr}`, `Kapittel ${KAP.nr}`], ...KAP.deler.map(x => [x.id, `${x.nr} ${x.kort}`]), [`oppdrag-${KAP.nr}`, 'Oppdrag']] : KAPITLER.map(k => [`kap-${k.nr}`, `Kap. ${k.nr}`]);
  $('#meny').innerHTML = punkter.map(([i, t]) => `<a href="#${i}"${i === h ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  d ? delside(d) : !KAP ? hjem() : h.startsWith('oppdrag') ? oppdrag() : kapside();
  $('#meny [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  scrollTo(0, 0);
}
const spm = el => { const s = el.closest('.sp'), o = KAP.deler.flatMap(d => d.oppg).find(o => o.nr === +s.dataset.o); return [s, o.sp[+s.dataset.i]]; };
function sjekk(el) { const [s, p] = spm(el), f = s.querySelector('input,select'), ut = s.querySelector('.svar'); if (!f.value.trim()) { ut.className = 'svar n'; ut.textContent = 'Skriv et svar først.'; return; } const [ok, t] = vurder(p, f.value); ut.className = 'svar ' + (ok ? 'j' : 'n'); ut.textContent = t; if (ok !== null) { L[f.id] = { s: f.value, ok: !!ok }; lagre(); } }
$('#side').addEventListener('click', e => { const k = e.target.dataset?.k; if (k === 'sjekk') sjekk(e.target); if (k === 'vis') { const b = e.target.closest('.sp').querySelector('.los'); b.hidden = !b.hidden; e.target.textContent = b.hidden ? 'Vis løsning' : 'Skjul løsning'; e.target.setAttribute('aria-expanded', !b.hidden); } });
$('#side').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.sp input')) sjekk(e.target); });
$('#side').addEventListener('input', e => { const f = e.target; if (f.type === 'checkbox') L[f.id] = f.checked; else if (/^o\d/.test(f.id)) { L[f.id] = { s: f.value, ok: false }; const u = f.closest('.sp').querySelector('.svar'); u.textContent = ''; } else if (/^x\d+[a-z]\d+$/.test(f.id)) L[f.id] = f.value; else return; lagre(); });
let klar = 0; $('#nullstill').onclick = e => { if (!klar) { klar = 1; e.target.textContent = 'Trykk en gang til for å slette alt'; setTimeout(() => { klar = 0; e.target.textContent = 'Slett svarene mine'; }, 4000); return; } L = {}; lagre(); klar = 0; e.target.textContent = 'Svarene er slettet'; rute(); };
addEventListener('hashchange', rute); rute();
}
