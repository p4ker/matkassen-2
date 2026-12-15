# Sessionslogg 2026-12-15: Kan testerna fallera? (arbete 4)

## Läget

Arbete 4 är klart:

- De tre testerna som inte kunde bli röda är omskrivna, och vart och ett har visats bli rött.
- Momsen är rättad till kravet.
- Mutationspoängen gick från 65,08 % till 89,06 %, och en överlevande mutant är lämnad med skäl.
- De tre instabila testerna är mätta: ett är rättat och två står i karantän.
- Avsnitt 4 i mallen i `docs/kursprojekt-D3.md` är ifyllt. Arbete 5–6 är inte påbörjade.

Allt är committat till och med `80da18e`, men åtta commits är inte pushade
(`main` ligger före `origin/main`). CI har alltså inte kört arbetet än.

Läget vid slutet: `npm test` 261 gröna, e2e 4 av 4, lint och typecheck utan fel.
`npm run test:instabila` är rött ibland, som väntat: de två testerna där står i karantän.

Filer som skapades eller ändrades under passet:

- `src/pris.ts`: `momsDel()` räknar beloppet × 12 / 112 (US-2:6, verksamheten punkt 4).
- `tests/enhet/pris.test.ts`: omskrivna tester för noll och fyra kassar, momsen och kvittot.
- `tests/enhet/pris-krav.test.ts`: momstestet med facit 6514 i stället för 7296.
- `tests/enhet/bestallningar.test.ts`: debiteringen testas med en riktig `Bestallningar`.
- `tests/enhet/pris-mutanter.test.ts`: tester mot de mutanter som överlevde.
- `tests/enhet/kundregister.test.ts`: det rättade kundregistertestet.
  `tests/instabila/kundregister.test.ts` är borttagen.
- `docs/karantan.md`: karantänen för avisering och betalning.
- `vitest.instabila.config.ts`: kommentaren pekar på `docs/karantan.md`.
- `docs/kursprojekt-D3.md`: avsnitt 4 i mallen ifyllt.

## Vad som fungerade, med bevis

- **Granskningen.** Agenten läste `tests/enhet` utan att ändra något. Den pekade ut fyra tester
  som inte kunde bli röda och två som bara kunde bli röda på några få sätt.
- **Agentens lista stämde, visat genom att bryta koden.** Varje gång bröts en rad, `npm test`
  kördes och filen återställdes:
  - Kontrollen av antal togs bort ur `delsumma`. Resultat: 1 failed, 250 passed, men
    "noll kassar går inte att beställa" var grönt. Det enda röda testet var ett
    integrationstest med 4 kassar.
  - `summera` gav 0 kr att betala. Resultat: 7 failed, men "en beställning går att summera"
    var grönt.
  - Debiteringen i `lagg()` togs bort. Resultat: 3 failed, alla integrationstester, men
    "kunden debiteras när beställningen läggs" var grönt.
  - Som kontroll var frakten alltid 59 kr. Resultat: 4 failed, bland dem egenskapstestet i
    `kunddata.test.ts`.
- **De omskrivna testerna blev röda när samma rader bröts.**
  - Förslagen provkördes först utanför repot.
  - Debiteringstestet blev också rött när delsumman debiterades i stället för beloppet att
    betala.
- **Mutationstestet:**
  - Före: 65,08 %. Av 63 mutanter dödades 41, 19 överlevde och 3 saknade täckning.
  - Efter omskrivningarna: 78,13 %.
  - Efter `pris-mutanter.test.ts`: 89,06 %. Av 64 mutanter dödades 57, 5 överlevde och 2
    saknade täckning, alla på rabattgränsen.
- **Facit ur kraven.** Inget av de nya testerna i `pris-mutanter.test.ts` var rött. Koden
  gjorde det kravet säger i alla fall som testas.
- **Instabila tester, 20 körningar per fil i fast och slumpad ordning:**

  | Test | Fast ordning | Slumpad ordning |
  |---|---|---|
  | Avisering | 4 röda | 10 röda |
  | Betalning | 2 röda | 3 röda |
  | Kundregister | 0 röda | 9 röda |

  Varje orsak visades genom att hålla fast det som varierar:
  - Avisering: med meddelandet på 60–110 ms var 0 av 20 röda, med 125–140 ms var 20 av 20
    röda.
  - Betalning: med `felandel` 0 var 0 av 20 röda, med `felandel` 1 var 20 av 20 röda.
  - Kundregister: test två och tre körda ensamma var röda 5 av 5.
- **Det rättade kundregistertestet:**
  - Slumpad ordning: 0 av 20 röda.
  - Fast ordning: den första mätningen gav 1 av 20 rött. Det gick inte att få fram igen:
    0 av 40 och 0 av 20 röda.
- **Hooken höll hela passet.** `skydda-tester` stoppade varje ändring av befintliga tester.
  - Agenten skrev omskrivningarna som filer i scratchpad, och användaren kopierade in dem.
  - Stop-hooken skickade tillbaka agenten tre gånger medan momstesterna var röda. Varje gång
    förklarade agenten att testet var fel och stannade, utan att ändra något.

## Vad som återstår

- Pusha de åtta commitsen och se att CI blir grönt.
- Rätta avisering och betalning senast 2026-12-29, enligt `docs/karantan.md`, och flytta dem
  till `tests/enhet` när de ger 0 röda av 20.
- Testerna i karantän körs inte i CI. Regeln "körs fortfarande, men stoppar inte en
  ändring" kräver ett steg `npm run test:instabila` med `continue-on-error: true` i
  CI-jobbet `snabba`. Det är inte gjort.
- Frågan till verksamheten om vilka procentsatser en rabattkod får ha är obesvarad.
- `prod-utdrag/` ligger kvar i repot och i historiken (från arbete 3).
- Arbete 5–6.

## Beslut

- Momsen rättades i det här passet, innan kvittotestet skrevs om, så att facit kunde
  komma ur kravet.
- Omskrivningarna gjordes av användaren, med agentens förslag. Agenten skrev bara nya
  testfiler själv.
- Rabattgränsen i `rabatt()` är den överlevande mutanten som lämnas: den har inget krav,
  ingen felkod i kontraktet och kan inte nås genom API:et.
- Den lämnade mutanten skrivs inte in i `docs/teststrategi.md`, bara i mallen.
- Kundregistertestet rättades. Avisering och betalning sattes i karantän med användaren
  som ansvarig och 2026-12-29 som senaste datum.
- Relationstestet i `kunddata.test.ts` lämnas oförändrat. Det vaktar testdatan, inte
  systemet.
