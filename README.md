# Matematikk for påbygg

Lærebok i Matematikk 2P-Y (MAT1151), påbygging til generell studiekompetanse. Boka finnes som nettside og som PDF.

- **Nettside:** https://rolldan.github.io/MAT1151/ (når GitHub Pages er slått på)
- **Uten nett:** last ned mappen og åpne `index.html`
- **Skriftlig utgave:** `nettside/pdf/hele-boka.pdf` og én PDF per kapittel

## Innhold

| Kapittel | Navn |
|---|---|
| 0 | Verktøykassen |
| 1 | Prosent |
| 2 | Potenser og røtter |
| 3 | Likninger og formler |
| 4 | Proporsjonalitet og tallmønstre |
| 5 | Funksjoner |
| 6 | Modellering |
| 7 | Statistikk |
| 8 | Digitale verktøy |
| 9 | Eksamenstrening |
| 10 | Vise kompetanse |

Kapittelnumrene følger regelboka til 2P-Y, og hvert delkapittel viser til riktig side i den. Hvert delkapittel har regel, to eksempler, en vanlig feil og oppgaver på tre nivåer. Alle oppgavene er laget til denne boka.

## Slik er koden bygd

Alt er rene filer. Det er ikke noe byggesteg for nettsiden.

- `nettside/kap0.js` til `kap10.js`: innholdet. Endre en oppgave her, så endres både nettsiden og PDF-en.
- `nettside/figurer.js`: figurene, tegnet som SVG
- `nettside/app.js`: nettsiden, retting av svar, utforskere og kodelab
- `nettside/trykk.html?kap=3` eller `?kap=alle`: den skriftlige utgaven
- `verktoy/`: kontroll, test og PDF

Svarene til eleven lagres bare i nettleseren. Kodelaben i 8.4 henter Python (Pyodide 0.27.0) fra cdn.jsdelivr.net når eleven trykker Kjør. Resten virker uten eksterne tjenester.

## Kommandoer

PDF og test krever Node, Playwright og `pdftotext`.

```
python3 -m http.server --directory nettside   # se nettsiden lokalt
node verktoy/kontroll.js                      # regner fasiten på nytt
node verktoy/test.js [mappe med pyodide]      # prøver alle svarfelt i en nettleser
node verktoy/pdf.js                           # lager alle PDF-ene
node verktoy/pdf.js 3                         # lager bare kapittel 3
```

Kjør `kontroll.js` og `pdf.js` etter hver endring i innholdet.

## Kilder

- Læreplan i matematikk fellesfag MAT06-04, og Utdanningsdirektoratets eksempelsett for eksamen fra våren 2027
- Tall merket SSB er hentet fra Statistisk sentralbyrå
- Skrifttypene Barlow og Barlow Condensed har SIL Open Font License, se `nettside/fonter/OFL.txt`
