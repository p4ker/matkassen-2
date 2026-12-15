# Sessionslogg 2026-12-15: Felsökning och grundorsak (arbete 5)

## Läget

Arbete 5 är klart:

- Incidenten natten mot måndag 9 november 2026 är utredd två gånger: av agenten i huvudsessionen och av subagenten felsokare.
- Grundorsaken är visad med ett regressionstest som var rött mot koden i drift och är grönt efter rättningen.
- `bryttid()` är rättad till svensk tid.
- `docs/incident.md` är skriven, och avsnitt 5 i mallen i `docs/kursprojekt-D3.md` är ifyllt. Arbete 6 är inte påbörjat.

Allt är committat till och med `d9050ef`. Fem commits är inte pushade (`main` ligger före `origin/main`), så CI har inte kört arbetet än.

Läget vid slutet:
- `npm test`: 270 gröna (14 filer).
- e2e: 4 av 4.
- lint och typecheck utan fel.

Filer som skapades eller ändrades under passet:

- `.claude/agents/felsokare.md` (`7a8251e`): subagenten. Den läser bara loggarna och läser inte `src/` förrän hypoteserna är skrivna.
- `tests/enhet/bryttid-incident.test.ts` (`bdd934c`): regressionstestet. Det är incheckat före rättningen.
- `src/leverans.ts` (`ea14e4f`): `bryttid()` räknar måndag 00.00 i `Europe/Stockholm` med `Intl`.
- `docs/incident.md` (`06e4daa`): incidentrapporten.
- `docs/kursprojekt-D3.md` (`d9050ef`): avsnitt 5 i mallen ifyllt.

## Vad som fungerade, med bevis

- **Utredningen ur loggarna.** Agenten läste `incident/README.md` och de fyra loggarna med jq, utan att ändra något.
  - Sju beställningar till W46 godtogs mellan 00.03 och 00.57 svensk tid, efter plocklistan kl. 00.00.00. Det är exakt kundtjänsts sju kunder, och de betalade sammanlagt 7 916 kr.
  - 44 beställningar skapades före plocklistan, samma antal som köket packade.
  - Varje bryttidskontroll loggade `2026-11-09T00:00:00.000Z`, alltså 01.00 svensk tid.
- **Falska spår uteslutna med rader:**
  - **Den nya versionen 2.14.1.** Bryttiden var densamma med 2.14.0 (req-57aba7, req-9e80bb) och med 2.14.1 (req-3081dd). Plocklistan innehöll alla 35 + 9 = 44 beställningar som fanns.
  - **Banken.** Sex av de sju drabbade betalades på första försöket. Sex beställningar med timeout före midnatt kom med på listan.
- **Felsokare som andra utredare.** Den fick det neutrala uppdraget utan några slutsatser och läste inte `src/`. Den kom fram till samma grundorsak och hittade två saker som den första utredningen missade:
  - Kravtexten säger "söndag kl. 23.59", men verksamhetens beslut säger "före 00.00.00".
  - `/leveransveckor` bytte vecka vid midnatt i UTC (req-05a3ed, req-d7e17a).

  Båda kontrollerades mot loggarna och kravet.
- **Regressionstestet.** Facit kommer ur verksamhetens beslut för R1, inte ur koden.
  - Mot koden i drift var 6 röda och 3 gröna. De röda var k-2764, W46 i `/leveransveckor`, TF-2, 00.59.59 och två fall på sommartid.
  - Efter rättningen var alla 9 gröna.
- **Rättningen kontrollerad kring tidsbytena.** W14 2026 ger 2026-03-29T22:00Z och W44 2026 ger 2026-10-25T23:00Z. Kontraktstesterna vid 01:00Z ger fortfarande `BRYTTID_PASSERAD`.
- **Gränsfrågorna besvarade av testerna.**
  - Sön 23.59.30 svensk tid godtas.
  - En söndag i juli är sista beställningstid 23.59.59 svensk tid, alltså 21:59:59Z.
- **Fem varför.** Kedjan gick från de saknade kassarna, via två ställen som räknar samma gräns olika och ett krav utan tidszon, till att R1 (värde 9) aldrig fick sina testfall TF-1, TF-2 och TF-3. Kontraktstesterna undvek gränsen med avsikt.
- **Bred sökning.** All tidshantering i `src/` och `public/` gicks igenom. Samma sorts fel finns i rabattkodernas sista dag (`rabattkoder.ts:33`, `T23:59:59.999Z`). Avbokningen och `/leveransveckor` rättades i och med `bryttid()`.

## Det som inte var förutsättningslöst

Agenten i huvudsessionen hade läst `src/leverans.ts` och R1 tidigare och visste om UTC-felet innan loggarna lästes. Därför gjordes utredningen om av felsokare. Detta står också i `docs/incident.md`.

## Vad som återstår

- Pusha de fem commitsen och se att CI blir grönt.
- **Rabattkodernas sista dag räknas i UTC.**
  - HOST10 gäller till 01.00 den 1 januari och SOMMAR15 till 02.00 den 1 september.
  - Användaren valde "inte nu". Felet är inte rättat och har inget test.
- **TF-3** (beställning och plocklista ihop i servern) och **TF-10** (natten då vintertiden börjar) är inte skrivna.
- **Verksamhetens beslut:**
  - Vad de sju kunderna ska få.
  - Att ändra US-1:3 och US-4 till "före måndag 00.00.00 svensk tid".
- **Inte kontrollerat:**
  - Plocklistans schema i 2.14.0.
  - Att koden i repot är densamma som i drift.
  - Plocklistejobbet, som inte finns i repot.
- **Från tidigare arbeten:**
  - Testerna i karantän ska rättas senast 2026-12-29.
  - CI-steget för `test:instabila` är inte gjort.
  - Frågan om rabattprocentsatser är obesvarad.
  - `prod-utdrag/` ligger kvar i repot och historiken.
- Arbete 6.

## Beslut

- Facit för regressionstestet tas från verksamhetens beslut för R1, "allt före måndag 00.00.00 svensk tid", inte från kravtextens "23.59".
- Testet är en ny fil på enhetsnivå. Inga befintliga tester ändrades.
- Ändringen i riskmatrisen skrivs bara i `docs/incident.md` och mallen, inte i `docs/teststrategi.md`.
- Rabattkodernas tidszonsfel rättas inte nu. Det står som känt fel i incidentrapporten.
