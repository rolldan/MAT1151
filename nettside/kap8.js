// Kapittel 8. Alt innholdet til boka og nettsiden ligger her. Forklaring av formatet står i felles.js.
{
const LAB = {
  bsu: { navn: 'Når har jeg nok?', kode: `# Sparing med rente og fast innskudd
belop = 20000
aar = 0

while belop < 100000:
    belop = belop * 1.04 + 10000
    aar = aar + 1
    print(aar, round(belop))

print("Antall år:", aar)` },
  lonn: { navn: 'Statistikk med for-løkke', kode: `# Gjennomsnitt og standardavvik uten ferdige funksjoner
lonn = [420, 440, 450, 460, 470, 480, 1480]

total = 0
for x in lonn:
    total = total + x
snitt = total / len(lonn)

avvik = 0
for x in lonn:
    avvik = avvik + (x - snitt)**2
std = (avvik / len(lonn))**0.5

print("Gjennomsnitt:", round(snitt, 1))
print("Standardavvik:", round(std, 1))` },
  halv: { navn: 'Halveringsmetoden', kode: `# Finn x slik at f(x) = mal
def f(x):
    return 2000 * 1.07**x

mal = 5000
lav = 0
hoy = 50

while hoy - lav > 0.001:
    midt = (lav + hoy) / 2
    if f(midt) < mal:
        lav = midt
    else:
        hoy = midt

print("x er omtrent", round(midt, 2))` },
  fart: { navn: 'Vekstfart', kode: `# Gjennomsnittlig vekstfart over mindre og mindre intervaller
def f(x):
    return 5 * x**2

x = 2
for h in [1, 0.1, 0.01, 0.001]:
    vekst = (f(x + h) - f(x)) / h
    print(h, round(vekst, 4))` }
};
kapittel({
  bilde: () => FIG.spor(),
  nr: 8, navn: 'Digitale verktøy',
  intro: 'GeoGebra, regneark og Python tar seg av mye regning. Du bruker dem i timene og i prosjekter. På eksamen fra våren 2027 har du ikke PC, men du må fortsatt kunne lese kode, forstå en regnearkformel og tolke en utskrift.',
  maal: ['bruke GeoGebra til funksjoner', 'lage formler i regneark', 'lese og forklare Python-kode', 'endre et program og bruke det til å utforske'],
  deler: [
  { id: '8-1', kort: 'GeoGebra', nr: '8.1', navn: 'GeoGebra', rb: 'side 44', km: ['digital'],
    hvorfor: 'I GeoGebra tegner du grafen på et sekund. Da kan du bruke tiden på å utforske: Hva skjer når jeg endrer et tall?',
    slik: ['Skriv funksjonen, for eksempel f(x) = 2x^2 − 3.', 'Still inn aksene så du ser det viktige.', 'Bruk en kommando for å finne punktet du trenger.', 'Skriv hva svaret betyr i oppgaven.'],
    regelnavn: 'Kommandoer du bruker mest',
    regel: ['Nullpunkt(f)', 'Ekstremalpunkt(f)', 'Skjæring(f, g)', 'Tangent(punkt, f)', 'RegLin(liste), RegPoly(liste, grad), RegEksp(liste) og RegPot(liste)', 'Funksjon(f, 0, 10) tegner bare fra x = 0 til x = 10.'],
    fig: () => FIG.plott({ x: [-1, 6, 1], y: [-5, 7, 1], h: 300, f: [[x => x * x - 5 * x + 4, 'kant', 'f'], [x => x - 1, 'pil', 'g']], p: [[1, 0, 'A', -10, -8], [5, 4, 'B', -12, -6], [2.5, -2.25, 'C', 10, 16]], xn: 'x', yn: 'y', navn: 'Grafene til x² − 5x + 4 og x − 1 skjærer hverandre i A (1, 0) og B (5, 4). C er bunnpunktet.' }),
    eks: [{ o: 'Når har 20 000 kr vokst til 40 000 kr med 4 % rente?', l: ['f(x) = 20000 · 1.04^x og g(x) = 40000', 'Skjæring(f, g) gir (17,67, 40000).', 'I løpet av <b>det 18. året</b>.'] },
      { o: 'Hvordan finner du bunnpunktet til f(x) = x² − 5x + 4?', l: ['Skriv f(x) = x^2 - 5x + 4.', 'Ekstremalpunkt(f) gir <b>(2,5, −2,25)</b>.'] }],
    feil: ['Skriv 1,04 i GeoGebra', 'GeoGebra bruker punktum: 1.04. Komma skiller to tall, som i punktet (1, 4).'],
    kan: ['tegne en funksjon på et intervall', 'finne nullpunkt, topp og bunn', 'finne skjæringspunkt', 'utforske med glidere'],
    oppg: [
      [1, 'Hvilken kommando?', 'Velg kommando.', [['Når er temperaturen 0 grader?', 'Nullpunkt(f)', '', 'f(x) = 0', { v: ['Nullpunkt(f)', 'Ekstremalpunkt(f)', 'Skjæring(f, g)'] }], ['Når koster to tilbud det samme?', 'Skjæring(f, g)', '', 'Der grafene møtes.', { v: ['Nullpunkt(f)', 'Ekstremalpunkt(f)', 'Skjæring(f, g)'] }], ['Når er overskuddet størst?', 'Ekstremalpunkt(f)', '', 'Toppunktet på grafen.', { v: ['Nullpunkt(f)', 'Ekstremalpunkt(f)', 'Skjæring(f, g)'] }]]],
      [1, 'Les utskriften', 'GeoGebra viser A = (1, 0), B = (5, 4) og C = (2,5, −2,25) for grafene i figuren over.', [['Hva er den laveste verdien til f?', -2.25, '', 'y-verdien i C.'], ['For hvilken x, større enn 1, er f(x) = g(x)?', 5, '', 'x-verdien i B.']]],
      [2, 'Utforsk med glidere', 'Skriv f(x) = a x^2 + b x + 3, og lag glidere for a og b.', [['Hva skjer med grafen når a går fra 1 til −1?', 'den snur opp ned', '', 'Bunnpunktet blir et toppunkt.', { v: ['den snur opp ned', 'den flytter seg opp', 'den blir en rett linje'] }], ['Hvor skjærer grafen alltid y-aksen?', 3, '', 'f(0) = 3 uansett a og b.'], ['La a = 1, og dra i b. Hva slags spor følger bunnpunktet?', null, '', 'Bunnpunktet følger en parabel som er opp ned, med topp i (0, 3). Sporet er y = 3 − x^{2}.', { aapen: true }]]],
      [3, 'Uten PC', 'På eksamen må du klare det samme for hånd. f(x) = x^{2} − 5x + 4 og g(x) = x − 1.', [['Løs f(x) = g(x). Hva er den største løsningen?', 5, '', 'x^{2} − 6x + 5 = 0 gir x = 1 og x = 5.'], ['Hva er x i bunnpunktet til f?', 2.5, '', '5 : 2 = 2,5'], ['Hva er y i bunnpunktet?', -2.25, '', '6,25 − 12,5 + 4 = −2,25']]]
    ] },
  { id: '8-2', kort: 'Regneark', nr: '8.2', navn: 'Regneark', rb: 'side 44 og 45', km: ['digital', 'data', 'premiss'],
    hvorfor: 'I et regneark endrer du ett tall, og alt regnes ut på nytt. Det er perfekt for budsjett, lån og «hva om»-spørsmål.',
    slik: ['Skriv tallene som kan endre seg, i egne celler øverst.', 'Start alle formler med likhetstegn.', 'Lås en celle med dollartegn når formelen skal kopieres: $B$1.', 'Kopier formelen nedover.'],
    regelnavn: 'Formler du bruker mest',
    regel: ['=SUMMER(B2:B10)', '=GJENNOMSNITT(B2:B10) og =MEDIAN(B2:B10)', '=STDAV.P(B2:B10) gir standardavviket σ.', '=MIN(B2:B10) og =STØRST(B2:B10)', '=A2*$B$1 låser B1 når du kopierer.', '=B2^3 betyr B2 opphøyd i 3.'],
    fig: () => FIG.ark([['Rente', '1,04', '', ''], ['År', 'Start', 'Innskudd', 'Slutt'], ['1', '20000', '10000', '=B3*$B$1+C3'], ['2', '=D3', '10000', '=B4*$B$1+C4']]),
    eks: [{ o: 'Hva viser D3 i figuren?', l: ['B3 · B1 + C3 = 20 000 · 1,04 + 10 000', '= <b>30 800</b>'] },
      { o: 'Hvorfor står det $B$1 i formelen?', l: ['Når formelen kopieres ned, skal renta fortsatt hentes fra B1.', 'Uten dollartegn ville neste rad brukt <b>B2</b>.'] }],
    feil: ['=B2*25% legger til 25 %', 'Det gir bare 25 % av B2. Du legger til 25 % med =B2*1,25.'],
    kan: ['skrive formler med celler', 'låse en celle', 'bruke SUMMER, GJENNOMSNITT og MEDIAN', 'forklare en formel andre har skrevet'],
    oppg: [
      [1, 'Hva blir svaret?', 'B2 = 200, B3 = 300 og B4 = 400.', [['=SUMMER(B2:B4)', 900, '', '200 + 300 + 400 = 900'], ['=GJENNOMSNITT(B2:B4)', 300, '', '900 : 3 = 300'], ['=B2*1,25', 250, '', '200 · 1,25 = 250']]],
      [1, 'Velg formel', 'Prisen uten mva. står i A2.', [['Pris med 25 % mva.', '=A2*1,25', '', 'Vekstfaktoren er 1,25.', { v: ['=A2*1,25', '=A2+25%', '=A2*0,25'] }], ['Bare mva.', '=A2*0,25', '', '25 % av prisen.', { v: ['=A2*1,25', '=A2/1,25', '=A2*0,25'] }]]],
      [2, 'Serielån i regneark', `B1 = 300000 (lån), B2 = 10 (år) og B3 = 0,05 (rente). Hver rad viser ett år.`, [['Avdraget er =$B$1/$B$2. Hva blir det?', 30000, 'kr', '300 000 : 10 = 30 000'], ['Renter det første året er =B1*B3. Hva blir det?', 15000, 'kr', '300 000 · 0,05 = 15 000'], ['Hva er rentene det andre året?', 13500, 'kr', '270 000 · 0,05 = 13 500']]],
      [2, 'Låst celle', 'I C2 står formelen =B2*$A$1. Den kopieres til C5.', [['Hva står i C5?', '=B5*$A$1', '', 'B2 blir B5. Den låste cellen endres ikke.', { v: ['=B5*$A$1', '=B5*$A$4', '=B2*$A$1'] }], ['A1 = 1,1 og B5 = 50. Hva viser C5?', 55, '', '50 · 1,1 = 55']]],
      [3, 'Hva om?', 'Bruk modellen i figuren: rente 4 %, startbeløp 20 000 kr og innskudd på 10 000 kr på slutten av hvert år.', [['Hva er beløpet etter 2 år?', 42032, 'kr', '30 800 · 1,04 + 10 000 = 42 032'], ['Renta blir 5 %. Hva er beløpet etter 2 år?', 42550, 'kr', '20 000 · 1,05 + 10 000 = 31 000 og 31 000 · 1,05 + 10 000 = 42 550'], ['Hva betyr mest de første årene, renta eller innskuddet?', 'innskuddet', '', 'Rentene er omtrent 1000 kr i året, og innskuddet er 10 000 kr.', { v: ['renta', 'innskuddet'] }]]]
    ] },
  { id: '8-3', kort: 'Lese Python', nr: '8.3', navn: 'Lese Python-kode', rb: 'side 45', km: ['digital', 'variabel'],
    hvorfor: 'På eksamen kan du få et program og spørsmål om hva det gjør. Du trenger ikke skrive det fra bunnen, men du må kunne følge det linje for linje.',
    slik: ['Finn variablene, og skriv startverdiene i en tabell.', 'Gå gjennom løkka én runde om gangen, og oppdater tabellen.', 'Stopp når betingelsen ikke er sann lenger.', 'Se hva print skriver ut, og forklar det med ord.'],
    regelnavn: 'Kode du må kunne lese',
    regel: ['x = 5 gir variabelen x verdien 5.', 'x = x + 1 øker x med 1.', '** betyr opphøyd i. == betyr «er lik».', 'while gjentar så lenge betingelsen er sann.', 'for går gjennom en liste, ett element om gangen.', 'if kjører bare når betingelsen er sann.'],
    fig: 'spor',
    eks: [{ o: 'Hva skriver programmet i figuren ut?', l: ['Etter 3 runder er beløpet 13 310, som ikke er under 13 000.', 'Løkka stopper, og programmet skriver <b>3</b>.'] },
      { o: 'Hva finner programmet ut?', l: ['Hvor mange år det tar før 10 000 kr har vokst til minst <b>13 000 kr med 10 % rente</b>.'] }],
    feil: ['aar = aar + 1 er umulig, for et tall kan ikke være lik seg selv pluss 1', 'I Python betyr = «settes lik». Den gamle verdien pluss 1 legges inn i aar.'],
    kan: ['følge en while-løkke', 'følge en for-løkke', 'forklare hva et program finner ut', 'endre et tall eller en linje så programmet passer'],
    oppg: [
      [1, 'Følg variabelen', kode('x = 4\nx = x * 3\nx = x - 2\nprint(x)'), [['Hva skrives ut?', 10, '', '4 · 3 = 12 og 12 − 2 = 10'], ['Linje 1 endres til x = 10. Hva skrives ut?', 28, '', '30 − 2 = 28']]],
      [1, 'For-løkka', kode('total = 0\nfor pris in [120, 80, 50]:\n    total = total + pris\nprint(total)'), [['Hvor mange runder går løkka?', 3, 'runder', 'Én for hvert tall i lista.'], ['Hva skrives ut?', 250, '', '120 + 80 + 50 = 250'], ['Hva er total etter to runder?', 200, '', '120 + 80 = 200']]],
      [2, 'While-løkka', kode('verdi = 400000\naar = 0\nwhile verdi > 200000:\n    verdi = verdi * 0.8\n    aar = aar + 1\nprint(aar)'), [['Hvor mange prosent synker verdien per runde?', 20, '%', '1 − 0,8 = 0,20'], ['Hva er verdi etter to runder?', 256000, '', '400 000 · 0,8^{2} = 256 000'], ['Hva skrives ut?', 4, '', 'Etter 3 runder: 204 800. Etter 4: 163 840, som er under 200 000.'], ['Forklar med en setning hva programmet finner ut.', null, '', 'Hvor mange år det tar før noe som er verdt 400 000 kr og synker 20 % i året, er verdt høyst 200 000 kr.', { aapen: true }]]],
      [2, 'If og else', kode('def pris(antall):\n    if antall >= 10:\n        return antall * 80\n    else:\n        return antall * 100\n\nprint(pris(8))\nprint(pris(12))'), [['Hva er det første tallet som skrives ut?', 800, '', '8 er under 10: 8 · 100 = 800'], ['Hva er det andre tallet som skrives ut?', 960, '', '12 er minst 10: 12 · 80 = 960'], ['Hva koster 10 stykker?', 800, '', '>= betyr større enn eller lik. 10 · 80 = 800']]],
      [3, 'Sett i rekkefølge', `Linjene er stokket. Programmet skal finne når 5000 kr har doblet seg med 6 % rente.<br>A: <code>print(aar)</code><br>B: <code>while belop < 10000:</code><br>C: <code>belop = 5000</code> og <code>aar = 0</code><br>D: <code>belop = belop * 1.06</code> og <code>aar = aar + 1</code>`.replace('< 10000', '&lt; 10000'), [['Hva er riktig rekkefølge?', 'C, B, D, A', '', 'Startverdier, betingelse, det som gjentas og til slutt utskriften.', { v: ['C, B, D, A', 'B, C, D, A', 'C, D, B, A'] }], ['Hvilken linje skal ha innrykk?', 'D', '', 'Det som skal gjentas, står med innrykk under while.', { v: ['A', 'B', 'D'] }], ['Hva skrives ut?', 12, '', '1,06^{11} ≈ 1,90 og 1,06^{12} ≈ 2,01']]],
      [3, 'Rett programmet', `${kode('tall = [4, 7, 10]\ntotal = 0\nfor t in tall:\n    total = total + t\nprint(total * 3)')}Programmet skal skrive ut gjennomsnittet.`, [['Hva skriver det ut nå?', 63, '', '21 · 3 = 63'], ['Hva bør siste linje være?', 'print(total / 3)', '', 'Gjennomsnittet er summen delt på antallet.', { v: ['print(total / 3)', 'print(total - 3)', 'print(tall / 3)'] }], ['Hva skriver det ut da?', 7, '', '21 : 3 = 7']]]
    ] },
  { id: '8-4', kort: 'Kodelab', nr: '8.4', navn: 'Kodelab: prøv selv', rb: 'side 45', km: ['digital', 'premiss', 'variabel'], lab: [LAB.bsu, LAB.lonn, LAB.halv, LAB.fart],
    hvorfor: 'Den beste måten å forstå kode på er å endre den. Kjør programmene på nettsiden, bytt ut tall, og se hva som skjer.',
    slik: ['Les programmet, og gjett hva det skriver ut.', 'Kjør det. Stemte det?', 'Endre ett tall om gangen.', 'Skriv med egne ord hva programmet gjør.'],
    regelnavn: 'Halveringsmetoden',
    regel: ['Metoden finner x når f(x) skal bli et bestemt tall.', 'Start med et intervall der svaret må ligge.', 'Regn ut midten. Er f(midt) for liten eller for stor?', 'Behold halvdelen der svaret ligger, og gjenta.'],
    fig: 'halvering',
    eks: [{ o: 'Et beløp på 2000 kr vokser 7 % per år. Når er det 5000 kr? Bruk halveringsmetoden på [0, 16].', l: ['f(8) ≈ 3436, for lite. f(12) ≈ 4504, for lite. f(14) ≈ 5157, for mye.', 'Svaret ligger mellom 12 og 14. f(13) ≈ 4820, for lite.', 'Det 14. året. Programmet gir <b>x ≈ 13,54</b>.'] },
      { o: 'Hvor lite er intervallet fra 0 til 16 etter 4 runder?', l: ['16 : 2 : 2 : 2 : 2 = <b>1</b>'] }],
    feil: ['Programmet virker ikke når det står belop = 20 000', 'Python tåler ikke mellomrom i tall og bruker punktum som desimaltegn: 20000 og 1.04.'],
    kan: ['kjøre og endre et program', 'forklare halveringsmetoden', 'bruke kode til å utforske en modell', 'finne enkle feil i kode'],
    oppg: [
      [1, 'Spareprogrammet', 'Bruk programmet «Når har jeg nok?»: start 20 000 kr, 4 % rente og 10 000 kr inn på slutten av hvert år.', [['Hva er beløpet etter 1 år?', 30800, 'kr', '20 000 · 1,04 + 10 000 = 30 800'], ['Hvor mange år tar det å nå 100 000 kr?', 7, 'år', 'Etter 6 år: 91 636 kr. Etter 7 år: 105 302 kr.']]],
      [2, 'Endre programmet', 'Endre bare tallene i spareprogrammet.', [['Du sparer 15 000 kr i året i stedet. Hvor mange år tar det?', 5, 'år', 'Etter 4 år: 87 094 kr. Etter 5 år: 105 578 kr.'], ['Du sparer 10 000 kr, men renta er 0 %. Hvor mange år tar det?', 8, 'år', '(100 000 − 20 000) : 10 000 = 8']]],
      [2, 'Halver for hånd', 'Finn x slik at x^{3} = 20. Start med intervallet fra 2 til 3.', [['Hva er midten?', 2.5, '', '(2 + 3) : 2 = 2,5'], ['Hva er 2,5^{3}?', 15.625, '', '2,5 · 2,5 · 2,5 = 15,625', { t: .006 }], ['Hvilket intervall fortsetter du med?', '2,5 til 3', '', '15,625 er for lite, så svaret er større enn 2,5.', { v: ['2 til 2,5', '2,5 til 3'] }], ['Hva er x med to desimaler?', 2.71, '', `${rot('20', '3')} ≈ 2,71`, { t: .006 }]]],
      [3, 'Lønnsprogrammet', 'Bruk programmet «Statistikk med for-løkke».', [['Hva er gjennomsnittet?', 600, 'tusen kr', '4200 : 7 = 600'], ['Hva er standardavviket? Rund av til hele tusen.', 360, 'tusen kr', 'Programmet gir 359,7.', { t: .8 }], ['Ta bort 1480 fra lista. Hva er gjennomsnittet nå? Rund av til én desimal.', 453.3, 'tusen kr', '2720 : 6 ≈ 453,3', { t: .06 }]]],
      [3, 'Lag din egen', 'Bruk «Halveringsmetoden» som mal.', [['Endre programmet så det finner når 300 000 · 0,85^{x} = 100 000. Hva er x? Rund av til to desimaler.', 6.76, '', '300 000 · 0,85^{6,76} ≈ 100 000', { t: .011 }], ['Hvilken linje må du endre i tillegg til f og mal når funksjonen synker?', 'if f(midt) < mal:', '', 'Når f synker, må du bytte til if f(midt) > mal:', { v: ['if f(midt) < mal:', 'lav = 0', 'midt = (lav + hoy) / 2'] }]]]
    ] }
  ],
  oppdrag: { type: 'skjema', navn: 'Oppdrag: Hva om renta endrer seg?', kort: 'simuler et lån i regneark eller Python',
    intro: 'Dere bygger et regneark eller et lite program for et lån, og undersøker hva som skjer når renta eller nedbetalingstiden endrer seg.',
    steg: ['Velg et serielån, for eksempel 400 000 kr.', 'Lag et regneark med lån, år og rente i egne celler.', 'Regn ut hvor mye renter dere betaler til sammen.', 'Endre renta og antall år. Skriv resultatene i skjemaet.'],
    rad: 'Forsøk', antall: 4, felt: [['p', 'Lån (kr)', 'decimal'], ['q', 'År', 'decimal'], ['r', 'Rente (%)', 'decimal'], ['s', 'Renter i alt (kr)', 'decimal']], kol: ['Terminbeløp, første år (kr)'],
    regn: x => { if (!(x.p > 0 && x.q > 0 && x.r > 0 && x.s > 0)) return null; const s = x.p * x.r / 100 * (x.q + 1) / 2; return Math.abs(s - x.s) <= s * .002 ? `Riktig. Det første terminbeløpet er ${komma(Math.round(x.p / x.q + x.p * x.r / 100))} kr.` : `Vi får ${komma(Math.round(s))} kr i renter for et serielån med én termin i året.`; },
    snakk: ['Hva betyr mest for totalprisen, renta eller antall år?', 'Hvilke premisser har dere gjort? Er renta den samme i 20 år?'] }
});
}
