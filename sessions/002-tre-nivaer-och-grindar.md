# Sessionslogg 2026-12-14: Tre nivåer och grindar (arbete 2)

## Läget

Arbete 2 är klart: tester på tre nivåer, tre hooks och ett CI-flöde som stoppar vid rött.
Sektion 2 i mallen i `docs/kursprojekt-D3.md` är ifylld, inklusive hooks och CI.
Arbete 3–6 är inte påbörjade.

Allt är committat. Sektion 2 i mallen, med fälten för hooks och CI, finns i `7666534`.

Filer som skapades eller ändrades under passet:

- `docs/teststrategi.md`: kolumnen Nivå ifylld (15 enhet, 15 integration) och en ny
  kolumn Skäl.
- `src/kunder.ts`: postnummer med mellanslag godtas, etiketten klarar namn med ett ord
  och flera efternamn, och `EPOST_FINNS` ger 409.
- `src/bestallningar.ts`: ett fel från betaltjänsten ger 502 `BETALTJANST_SVARAR_INTE`.
- `tests/enhet/kunder-krav.test.ts`: enhetstester för risk 9, 10 och 12.
- `tests/enhet/pris-krav.test.ts`: pristester flyttade ner från e2e.
- `tests/integration/kunder-kontrakt.test.ts`, `bestallningar-kontrakt.test.ts`,
  `avboka-kontrakt.test.ts`: ett test per svar i kontraktet för tre anrop.
- `tests/e2e/bestall.spec.ts`, `tests/e2e/pris.spec.ts`: neddragna till fyra flöden.
- `.claude/settings.json` och `.claude/hooks/`: tre hooks.
- `eslint.config.js`: Node-globaler för hook-skripten.
- `docs/kursprojekt-D3.md`: sektion 2 i mallen ifylld.

## Vad som fungerade, med bevis

- Enhetstester ur kraven, en risk i taget, röda före rättningen:
  - Risk 9: `114 55` gav `OGILTIGT_POSTNUMMER`. Rättad, grön.
  - Risk 10: ett namn med ett ord kraschade, och `Anna von Essen` gav `A. ESSEN`. Rättad, grön.
  - Risk 12: gränserna 09999, 10000, 19999 och 20000 var gröna från början. Fyra mutanter
    i gränsen gjorde var sin test röd, så testerna kan fallera.
- Integrationstester ur kontraktet hittade två avvikelser:
  - `POST /kunder` gav 400 för `EPOST_FINNS`. Kontraktet säger 409.
  - `POST /bestallningar` gav 500 när betaltjänsten inte svarade. Kontraktet säger 502.
  - `DELETE /bestallningar/{id}` var grön från början. Tre mutanter (status inte satt,
    ingen kontroll av bryttiden, 400 i stället för 404) fångades var och en.
- Fördelningen (`npm run fordelning`):

  | Nivå | Före | Efter |
  |---|---|---|
  | Enhet | 11 (38 %) | 17 (49 %) |
  | Integration | 4 (14 %) | 14 (40 %) |
  | E2e | 14 (48 %) | 4 (11 %) |

  Körtiden för e2e gick från 3,5 s till 1,5–1,6 s. `npm test` ger 49 gröna körningar.
- Täckningen gick från 71,42 % till 72,05 % av raderna och från 51,17 % till 52,9 % av
  grenarna.
- Hooks, provade både med egen indata och i sessionen:
  - `skydda-tester.mjs` stoppade agentens `Edit` i `tests/enhet/pris.test.ts`, och
    `git diff tests/` var tom efteråt.
  - `kor-berorda-tester.mjs` och `kor-sviten.mjs` gav exit 2 när `EPOST_FINNS` tillfälligt
    sattes till 400, och exit 0 när koden var återställd.
  - `kor-sviten.mjs` släpper agenten när `stop_hook_active` är satt.
- CI stannade på rött: körning 49400889499 på `3d91177` stoppades av lint, 16 fel i
  hook-skripten. Efter `50a260b` blev körning 49401709253 grön.

## Vad som återstår

- Namnbytet av testet "två vegokassar kostar 1 098 kr" i `tests/enhet/pris.test.ts`
  (rad 16) är inte gjort. Agenten fick inte göra det och föreslog ändringen som en diff.
- CI:
  - Integrations- och e2e-jobben har aldrig körts i CI, eftersom de bara körs på pull
    requests och allt har pushats direkt till `main`.
  - Ett rött test i CI, inte bara rött lint, skulle visa grindarna tydligare. En pull
    request med ett avsiktligt rött test ger båda.
  - Grenskydd finns inte för ett privat repo utan GitHub Pro, så en röd körning blockerar
    inte en push till `main`.
- Hooken mot ändring av tester skyddar inte testhjälparna (`hjalp.ts`) och kontrollerar
  inte ändringar som görs via `Bash`.
- Kända fel som inte är rättade:
  - bryttiden räknas i UTC, inte svensk tid
  - frakten använder `>` i stället för `>=` vid 800 kr
  - inget anrop kräver inloggning
  - ingen tidsgräns mot betaltjänsten
  - två samtidiga avbokningar kan ge två återbetalningar
  - ett fel från aviseringstjänsten fångas inte
- Arbete 3–6.

## Beslut

- Momsfelet (12 / 100 i stället för 12 / 112) rättades inte. Enhetstestet som flyttades
  ner från e2e förväntar sig dagens värde, 72,96 kr. Kravet ger 65,14 kr, och det står i
  testet och hör till risk 7.
- Fyra e2e-flöden står kvar: beställning med kvitto, avbokning, okänd rabattkod och
  VALKOMMEN20. Sju pristester flyttades till enhet och tre felkodstester togs bort,
  eftersom integrationstesterna redan kontrollerar felkoderna.
- De tre hook-skripten är användarens egna versioner. Agenten skrev första versionen, och
  användaren bytte ut alla tre. De stoppar med exit 2.
- Hooken mot ändring av tester släpper nya testfiler. Den stoppar bara befintliga
  `.test.ts`- och `.spec.ts`-filer under `tests/`.
- Lintfelen i hook-skripten rättades i `eslint.config.js`, inte i skripten.
- Hookarna kör inte e2e, eftersom den startar en server. E2e körs i CI på pull requests.
