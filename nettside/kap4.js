// Kapittel 4. Alt innholdet til boka og nettsiden ligger her. Forklaring av formatet står i felles.js.
{
const prikker = (f, t) => () => FIG.figurtall(f, 4, t);
kapittel({
  bilde: () => FIG.pinner(),
  nr: 4, navn: 'Proporsjonalitet og tallmønstre',
  intro: 'Når den ene størrelsen endrer seg, følger den andre etter. Her lærer du å kjenne igjen de vanligste sammenhengene og å beskrive et mønster med en formel. Det er starten på funksjoner.',
  maal: ['kjenne igjen proporsjonale størrelser', 'kjenne igjen omvendt proporsjonale størrelser', 'fortsette et tallmønster', 'lage en formel for figur nummer n'],
  deler: [
  { id: '4-1', kort: 'Proporsjonale', nr: '4.1a', navn: 'Proporsjonale størrelser', rb: 'side 19 og 20', km: ['prop', 'variabel'],
    hvorfor: 'Dobbelt så mye drivstoff koster dobbelt så mye. Slike størrelser er proporsjonale. De er de enkleste modellene vi har.',
    slik: ['Del y på x for hvert tallpar.', 'Er svaret likt hver gang, er størrelsene proporsjonale.', 'Svaret heter proporsjonalitetskonstanten, k.', 'Skriv formelen y = k · x, og bruk den til å finne nye verdier.'],
    regelnavn: 'Proporsjonale størrelser',
    regel: [`${br('y', 'x')} = k er det samme for alle tallpar.`, 'y = k · x', 'Grafen er en rett linje gjennom origo (0, 0).', 'Dobles x, så dobles y.'],
    fig: () => FIG.plott({ x: [0, 5, 1], y: [0, 120, 20], h: 230, f: [[x => 22 * x, 'kant', '']], p: [[1, 22, '22 kr', 8, 20], [4, 88, '88 kr', 8, 20]], xn: 'liter', yn: 'kr', navn: 'Rett linje gjennom origo. 1 liter koster 22 kroner og 4 liter koster 88 kroner.' }),
    eks: [{ o: `Er x og y proporsjonale? ${tab(['x', 2, 5, 8], ['y', 7, 17.5, 28].map(v => typeof v === 'number' ? komma(v) : v))}`, l: ['7 : 2 = 3,5, 17,5 : 5 = 3,5 og 28 : 8 = 3,5', '<b>Ja</b>, og y = 3,5x.'] },
      { o: '3 kg epler koster 87 kr. Hva koster 5 kg?', l: ['k = 87 : 3 = 29 kr per kg', 'y = 29 · 5 = <b>145 kr</b>'] }],
    feil: ['Prisen på en taxitur er proporsjonal med lengden når prisen er 15x + 60', 'Startprisen på 60 kr gjør at linja ikke går gjennom origo. Da er størrelsene ikke proporsjonale.'],
    kan: ['sjekke om to størrelser er proporsjonale', 'finne proporsjonalitetskonstanten', 'fylle ut en tabell', 'kjenne igjen grafen'],
    oppg: [
      [1, 'Fyll ut', `x og y er proporsjonale. ${tab(['x', 2, 6, 'b', 15], ['y', 8, 'a', 40, 'c'])}`, [['Hva er a?', 24, '', 'k = 8 : 2 = 4 og 4 · 6 = 24'], ['Hva er b?', 10, '', '40 : 4 = 10'], ['Hva er c?', 60, '', '4 · 15 = 60']]],
      [1, 'Proporsjonale eller ikke?', 'Svar ja eller nei.', [['Pris og antall liter bensin', 'Ja', '', 'Literprisen er den samme hele tiden.', JN], ['Alder og høyde', 'Nei', '', 'En på 40 er ikke dobbelt så høy som en på 20.', JN], ['Timelønn: lønn og antall timer', 'Ja', '', 'Lønn = timelønn · timer', JN], ['Mobilabonnement med fast månedspris og pris per GB: pris og antall GB', 'Nei', '', 'Den faste prisen gjør at linja ikke går gjennom origo.', JN]]],
      [2, 'Blanding', 'Et rengjøringsmiddel skal blandes med 15 mL middel per liter vann.', [['Hvor mye middel trengs til 8 L vann?', 120, 'mL', '15 · 8 = 120'], ['Du har 180 mL igjen. Hvor mye vann rekker det til?', 12, 'L', '180 : 15 = 12'], ['Hva er proporsjonalitetskonstanten?', 15, 'mL per L', 'Mengde middel delt på mengde vann.']]],
      [2, 'Valuta', '40 euro koster 460 kr.', [['Hva er prisen på 1 euro?', 11.5, 'kr', '460 : 40 = 11,50'], ['Hva koster 65 euro?', 747.5, 'kr', '65 · 11,50 = 747,50'], ['Hvor mange euro får du for 1380 kr?', 120, 'euro', '1380 : 11,50 = 120']]],
      [3, 'Sjekk tabellen', `En elev har målt lengden av en fjær med ulike lodd. ${tab(['Masse (g)', 50, 100, 200, 400], ['Strekk (cm)', '1,5', '3,0', '6,0', '11,0'])}`, [['Er masse og strekk proporsjonale for de tre første målingene?', 'Ja', '', '0,03 cm per gram i alle tre.', JN], ['Hvor langt skulle fjæra strukket seg ved 400 g?', 12, 'cm', '0,03 · 400 = 12'], ['Hva kan grunnen være til at den siste målingen ikke passer?', null, '', 'Modellen gjelder bare for små lodd. Fjæra kan bli stivere eller treffe noe når den strekkes langt. Det kan også være en målefeil.', { aapen: true }]]],
      [3, 'Kart', 'På et kart i målestokk 1 : 50 000 er et rektangelformet område 4 cm langt og 3 cm bredt.', [['Hvor langt er området i virkeligheten?', 2, 'km', '4 · 50 000 cm = 200 000 cm = 2 km'], ['Hva er arealet i virkeligheten?', 3, 'km²', '2 km · 1,5 km = 3 km²'], ['Er areal og side proporsjonale når et kvadrat vokser?', 'Nei', '', 'Dobles siden, blir arealet fire ganger så stort.', JN]]]
    ] },
  { id: '4-2', kort: 'Omvendt proporsjonale', nr: '4.1b', navn: 'Omvendt proporsjonale størrelser', rb: 'side 19 og 20', km: ['prop', 'variabel', 'premiss'],
    hvorfor: 'Jo flere som deler leia, jo mindre blir det på hver. Når den ene dobles, halveres den andre.',
    slik: ['Gang x og y for hvert tallpar.', 'Er svaret likt hver gang, er størrelsene omvendt proporsjonale.', `Skriv formelen y = ${br('k', 'x')}.`, 'Bruk formelen til å finne nye verdier.'],
    regelnavn: 'Omvendt proporsjonale størrelser',
    regel: ['x · y = k er det samme for alle tallpar.', `y = ${br('k', 'x')}`, 'Grafen er en bue som nærmer seg aksene, men aldri når dem.', 'Dobles x, så halveres y.'],
    fig: () => FIG.plott({ x: [0, 40, 10], y: [0, 2000, 500], h: 230, f: [[x => 15000 / x, 'kant', '', 7.5, 40]], p: [[10, 1500, '1500 kr', 12, 4], [30, 500, '500 kr', 8, -10]], xn: 'antall personer', yn: 'kr per person', navn: 'En synkende bue. 10 personer betaler 1500 kroner hver, og 30 personer betaler 500 kroner hver.' }),
    utforsk: { navn: 'Hvor mange deler på regningen?', skyv: [['k', 'Hele prisen (kr)', 3000, 15000, 1500, 9000], ['n', 'Antall personer', 2, 30, 1, 6]], vis: ({ k, n }) => [FIG.plott({ x: [0, 30, 5], y: [0, 8000, 2000], h: 250, f: [[x => k / x, 'kant', '', k / 8000, 30]], p: [[n, k / n, `${komma(Math.round(k / n))} kr`, 12, -8]], xn: 'antall personer', yn: 'kr per person', navn: 'Pris per person når en fast sum deles.' }), `${n} · ${komma(Math.round(k / n))} kr ≈ ${komma(k)} kr. Produktet er det samme hele tiden.`] },
    eks: [{ o: 'En buss koster 15 000 kr å leie. Hva betaler hver når 25 deler?', l: [`y = ${br('15 000', 'x')}`, `y = ${br('15 000', '25')} = <b>600 kr</b>`] },
      { o: '4 malere bruker 6 dager på en jobb. Hvor lang tid bruker 3 malere?', l: ['k = 4 · 6 = 24 dagsverk', `${br('24', '3')} = <b>8 dager</b>`] }],
    feil: ['Alt som synker når x øker, er omvendt proporsjonalt', 'Produktet x · y må være likt hele tiden. Et lys som brenner ned 2 cm i timen, synker lineært.'],
    kan: ['sjekke om to størrelser er omvendt proporsjonale', 'lage formelen y = k : x', 'skille proporsjonal og omvendt proporsjonal', 'vurdere når modellen gjelder'],
    oppg: [
      [1, 'Fyll ut', `x og y er omvendt proporsjonale. ${tab(['x', 2, 5, 'b', 20], ['y', 30, 'a', 6, 'c'])}`, [['Hva er a?', 12, '', 'k = 2 · 30 = 60 og 60 : 5 = 12'], ['Hva er b?', 10, '', '60 : 6 = 10'], ['Hva er c?', 3, '', '60 : 20 = 3']]],
      [1, 'Hvilken sammenheng?', 'Proporsjonal, omvendt proporsjonal eller ingen av delene?', [['Fart og tid på en fast strekning', 'omvendt proporsjonal', '', 'Dobbel fart gir halv tid.', { v: ['proporsjonal', 'omvendt proporsjonal', 'ingen av delene'] }], ['Antall brød og prisen i butikken', 'proporsjonal', '', 'Hvert brød koster like mye.', { v: ['proporsjonal', 'omvendt proporsjonal', 'ingen av delene'] }], ['Temperatur og klokkeslett', 'ingen av delene', '', 'Temperaturen går opp og ned i løpet av dagen.', { v: ['proporsjonal', 'omvendt proporsjonal', 'ingen av delene'] }]]],
      [2, 'Hytta', 'Noen venner leier en hytte for 7200 kr.', [['Hva betaler hver når de er 6?', 1200, 'kr', '7200 : 6 = 1200'], ['Hver vil betale høyst 800 kr. Hvor mange må de minst være?', 9, 'personer', '7200 : 800 = 9'], ['De er 8, men to trekker seg. Hvor mye mer må hver betale?', 300, 'kr', '7200 : 6 − 7200 : 8 = 1200 − 900 = 300']]],
      [2, 'Kjøretid', 'Turen til hytta er 240 km.', [['Hvor lang tid tar turen i 80 km/h?', 3, 'timer', '240 : 80 = 3'], ['Hvor lang tid tar den i 60 km/h?', 4, 'timer', '240 : 60 = 4'], ['Hvilken snittfart gir 2,5 timer?', 96, 'km/h', '240 : 2,5 = 96']]],
      [3, 'Arbeidslag', '6 personer rydder en skog på 10 dager.', [['Hvor mange dagsverk er jobben?', 60, 'dagsverk', '6 · 10 = 60'], ['Hvor mange dager bruker 15 personer etter modellen?', 4, 'dager', '60 : 15 = 4'], ['Hvorfor stemmer modellen dårlig for 600 personer?', null, '', 'Modellen sier 0,1 dag. Så mange personer går i veien for hverandre, og alle trenger utstyr og opplæring. Modellen gjelder bare for et rimelig antall.', { aapen: true }]]],
      [3, 'Tre tabeller', `Her er tre sammenhenger. ${tab(['x', 1, 2, 4], ['A', 12, 6, 3], ['B', 12, 24, 48], ['C', 12, 10, 6])}`, [['Hvilken er omvendt proporsjonal?', 'A', '', 'x · y = 12 hver gang.', { v: ['A', 'B', 'C'] }], ['Hvilken er proporsjonal?', 'B', '', 'y : x = 12 hver gang.', { v: ['A', 'B', 'C'] }], ['Den siste er en rett linje. Hvor mye synker y når x øker med 1?', 2, '', 'Fra 12 til 10 når x går fra 1 til 2.']]]
    ] },
  { id: '4-3', kort: 'Tallmønstre', nr: '4.2', navn: 'Tallmønstre og figurtall', rb: 'side 20 til 22', km: ['variabel'],
    hvorfor: 'Hvor mange stoler er det rundt 50 bord på rekke? Du slipper å tegne alle. Finn mønsteret, og lag en formel.',
    slik: ['Tell antallet i de første figurene, og lag en tabell.', 'Se på økningen fra figur til figur.', 'Er økningen lik hele tiden? Da er formelen F(n) = økning · n + tillegg.', 'Øker økningen? Se etter kvadrater, rektangler eller trekanter.'],
    regelnavn: 'Kjente mønstre',
    regel: ['Lik økning: 4, 7, 10, 13 gir F(n) = 3n + 1', 'Kvadrattall: 1, 4, 9, 16 gir F(n) = n^{2}', 'Rektangeltall: 2, 6, 12, 20 gir F(n) = n · (n + 1)', `Trekanttall: 1, 3, 6, 10 gir F(n) = ${br('n · (n + 1)', '2')}`, 'Lik faktor: 3, 6, 12, 24 gir F(n) = 3 · 2^{n − 1}', 'Sjekk alltid formelen på figur 1, 2 og 3.'],
    fig: 'pinner',
    eks: [{ o: 'Finn en formel for antall pinner i figur n over. Hvor mange pinner trengs til figur 20?', l: ['Økningen er 3. F(1) = 4, så tillegget er 4 − 3 = 1.', 'F(n) = 3n + 1', 'F(20) = 3 · 20 + 1 = <b>61 pinner</b>'] },
      { o: 'Hvilken figur har 100 pinner?', l: ['3n + 1 = 100', '3n = 99', 'n = 33, altså <b>figur 33</b>'] }],
    feil: ['5, 8, 11, 14 gir F(n) = 3n + 5', 'F(1) blir da 8. Tillegget er det første tallet minus økningen: 5 − 3 = 2, så F(n) = 3n + 2.'],
    kan: ['fortsette et mønster', 'lage formel når økningen er lik', 'kjenne igjen kvadrattall og trekanttall', 'finne figurnummeret fra antallet'],
    oppg: [
      [1, 'Fortsett', 'Hva er det neste tallet?', [['6, 10, 14, 18, …', 22, '', 'Øker med 4.'], ['1, 4, 9, 16, …', 25, '', 'Kvadrattall: 5 · 5'], ['5, 10, 20, 40, …', 80, '', 'Dobles hver gang.'], ['1, 3, 6, 10, …', 15, '', 'Øker med 2, 3, 4 og så 5.']]],
      [1, 'Bruk formelen', 'Antall prikker i figur n er F(n) = 5n − 2.', [['Hvor mange prikker har figur 1?', 3, 'prikker', '5 − 2 = 3'], ['Hvor mange prikker har figur 10?', 48, 'prikker', '50 − 2 = 48'], ['Hvilken figur har 73 prikker?', 15, '', '5n = 75, n = 15']]],
      [2, 'Bord og stoler', 'Ett bord har plass til 6. Hvert nytt bord på rekka gir 4 plasser til.', [['Hvor mange plasser er det ved 4 bord?', 18, 'plasser', '6 + 3 · 4 = 18'], ['Hvilken formel passer for n bord?', '4n + 2', '', 'Økningen er 4, og tillegget er 6 − 4 = 2.', { v: ['4n + 2', '6n + 4', '4n + 6'] }], ['Det kommer 90 gjester. Hvor mange bord trengs?', 22, 'bord', '4n + 2 = 90, n = 22']]],
      [2, 'Prikkene', 'Se på figurene.', [['Hvor mange prikker har figur 5?', 30, 'prikker', '5 rader med 6 prikker.'], ['Hvilken formel passer?', 'n · (n + 1)', '', 'Figur n har n rader og n + 1 kolonner.', { v: ['n · (n + 1)', 'n² + 1', '4n − 2'] }], ['Hvor mange prikker har figur 30?', 930, 'prikker', '30 · 31 = 930']], prikker(n => [...Array(n * (n + 1))].map((_, i) => [i % (n + 1), Math.floor(i / (n + 1))]), 'Rektangeltall: 2, 6, 12 og 20 prikker')],
      [3, 'To formler i én', 'Figur n er et kvadrat med n · n blå fliser. Rundt ligger en kant av hvite fliser.', [['Hvor mange hvite fliser er det rundt figur 3?', 16, 'fliser', '5 · 5 − 3 · 3 = 16'], ['Hvilken formel gir antall hvite?', '4n + 4', '', '(n + 2)^{2} − n^{2} = 4n + 4', { v: ['4n + 4', '4n', 'n² + 7'] }], ['Hvor mange fliser er det til sammen i figur 10?', 144, 'fliser', '(10 + 2)^{2} = 144']]],
      [3, 'Trekanttall', `Figur n har ${br('n · (n + 1)', '2')} prikker.`, [['Hvor mange prikker har figur 12?', 78, 'prikker', '12 · 13 : 2 = 78'], ['Hva er summen 1 + 2 + 3 + … + 100?', 5050, '', '100 · 101 : 2 = 5050'], ['10 lag møter hverandre én gang. Hvor mange kamper blir det?', 45, 'kamper', '9 + 8 + 7 + … + 1 = 9 · 10 : 2 = 45']], () => FIG.figurtall()]
    ] }
  ],
  oppdrag: { type: 'skjema', navn: 'Oppdrag: Test en sammenheng', kort: 'mål og sjekk om det er proporsjonalt',
    intro: 'Dere måler to størrelser i klasserommet og undersøker om de er proporsjonale, omvendt proporsjonale eller ingen av delene.',
    steg: ['Velg to størrelser, for eksempel antall bøker og høyden på bunken.', 'Mål minst fire par.', 'Skriv målingene i tabellen.', 'Se om y : x eller x · y er omtrent likt hele tiden.'],
    rad: 'Måling', antall: 5, felt: [['p', 'x', 'decimal'], ['q', 'y', 'decimal']], kol: ['y : x', 'x · y'],
    regn: x => x.p > 0 && x.q > 0 ? `y : x = ${komma(+(x.q / x.p).toPrecision(3))} og x · y = ${komma(+(x.p * x.q).toPrecision(3))}` : null,
    snakk: ['Målinger blir aldri helt nøyaktige. Hvor store forskjeller kan dere godta?', 'For hvilke verdier av x gjelder sammenhengen? Når slutter den å stemme?'] }
});
}
