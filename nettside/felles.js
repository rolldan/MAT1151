// Felles for alle kapitlene. Hvert kapittel ligger i sin egen fil og meldes inn med kapittel({...}).
// Oppgave: [nivå, tittel, tekst, [deloppgaver], figur (valgfri funksjon som gir svg)]
// Deloppgave: [spørsmål, svar, enhet, løsning, {t: slingring, v: valg, sf: svaret er på standardform, aapen: true}]
// Potenser skrives 1,05^{10}. Python-kode pakkes inn med kode(`...`).
const br = (o, u) => `<span class="br"><span>${o}</span><span>${u}</span></span>`;
const rot = (x, n = '') => `<span class="rot">${n ? `<sup>${n}</sup>` : ''}√<span>${x}</span></span>`;
const kode = s => `<pre class="kode">${s.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`;
const JN = { v: ['Ja', 'Nei'] };
// En del kan ha egne overskrifter i stedet for de tre nivåene: nivaer: ['Del 1', 'Del 2']
const nivaaer = d => d.nivaer || ['Nivå 1: Start', 'Nivå 2: Videre', 'Nivå 3: Utfordring'];
// Kompetansemålene etter 2P-Y i læreplanen MAT06-04, forkortet
const KM = {
  premiss: 'utforske hvordan ulike premisser påvirker hvordan problemer fra samfunnsliv og arbeidsliv løses',
  data: 'analysere og presentere funn i datasett fra lokalsamfunn og media',
  sentral: 'bruke og vurdere valg av sentralmål og spredningsmål',
  tekst: 'lese, hente ut og vurdere matematikk i tekster, regne og argumentere for resultatene',
  prop: 'utforske, beskrive og bruke proporsjonalitet og omvendt proporsjonalitet',
  variabel: 'identifisere variable størrelser og bruke dem til utforsking og generalisering',
  prosent: 'forklare og bruke prosent, prosentpoeng og vekstfaktor til modellering',
  potens: 'tolke og regne med rotuttrykk, potenser og tall på standardform',
  prosjekt: 'planlegge, utføre og presentere selvstendig arbeid med modellering og funksjoner',
  digital: 'bruke digitale verktøy i utforsking av egenskaper ved funksjoner, og diskutere løsningene'
};
const KAPITLER = [];
const hopp = ['id', 'lab', 'utforsk', 'km', 'lenke'];
// Hardt mellomrom mellom tall og enhet, i forhold som 1 : 4 og i tall som 10 000, så de aldri havner på hver sin linje
const fastTekst = x => x.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/\b([DVA]+)_([fA])/g, '$1<sub>$2</sub>').replace(/(\d) (?=(?:[mcdk]?m[²³]?|[kmµ]?g|tonn|[mcd]?L|kr|mill\.|min|s|timer|%|°C|km\/h|kWh|k?W|år|poeng)(?![a-zæøå]))/g, '$1\u00a0').replace(/(\d) : (?=\d)/g, '$1\u00a0:\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d|\)|<\/sup>|x|y) · (?=[\d(√<xy])/g, '$1\u00a0·\u00a0');
const fast = x => typeof x === 'string' ? x.split(/(<pre[\s\S]*?<\/pre>)/).map(s => s.startsWith('<pre') ? s : fastTekst(s)).join('') : Array.isArray(x) ? x.map(fast) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, hopp.includes(k) ? v : fast(v)])) : x;
// Oppgavene nummereres fra 1 i kapittel 0, fra 101 i kapittel 1, fra 201 i kapittel 2 og så videre.
function kapittel(k) {
  k = fast(k); let n = k.nr * 100;
  k.deler.forEach(d => {
    d.tabeller = d.tab ? [].concat(k.tabeller[d.tab]) : null;
    d.oppg = d.oppg.map(([nivaa, tittel, tekst, sp, fig]) => ({ nr: ++n, nivaa, tittel, tekst, fig, sp: sp.map(([q, a, u, l, o]) => ({ q, a, u, l, ...o })) }));
  });
  KAPITLER.push(k);
}
const komma = x => { const [h, d] = String(Math.abs(x)).split('.'); return (x < 0 ? '−' : '') + (h.length > 4 ? h.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : h) + (d ? ',' + d : ''); };
// 3,2e-5 vises som 3,2 · 10⁻⁵
const visSf = x => { const [a, e] = x.toExponential().split('e'); return `${komma(+a)}\u00a0·\u00a010<sup>${komma(+e)}</sup>`; };
const fasit = p => p.aapen ? p.l : p.sf ? visSf(p.a) + (p.u ? '\u00a0' + p.u : '') : typeof p.a === 'number' ? komma(p.a) + (p.u === '°' ? '°' : p.u ? '\u00a0' + p.u : '') : p.a;
