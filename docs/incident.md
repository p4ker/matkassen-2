# Incident: betalda kassar till vecka 46 saknades hos köket

Natten mot måndag 9 november 2026 tog Matkassen emot sju beställningar till vecka 46 efter att plocklistan hade skapats. Kunderna betalade och fick en bekräftelse, men köket packade inte deras kassar.

Rapporten handlar om vad i systemet som gjorde felet möjligt, inte om vem.

Alla tider är svensk tid (UTC+1 i november) om inget annat står. Källan är loggarna i `incident/`, där `ts` är i UTC.

## 1. Vad hände

| Svensk tid | UTC | Tjänst | Händelse | Korrelations-id |
|---|---|---|---|---|
| sön 22.04–23.40 | 21:04–22:40Z | order, betalning, avisering | Vanlig drift. Varje bryttidskontroll för W46 loggar `"bryttid":"2026-11-09T00:00:00.000Z"`, alltså 01.00 svensk tid. | req-57aba7 m.fl. |
| sön 23.41.04 | 22:41:04Z | order | Version 2.14.0 stoppas | drift |
| sön 23.41.07 | 22:41:07Z | order | Version 2.14.1 startar, "Snabbare utskrift av plocklistan" | drift |
| sön 23.52–mån 00.05 | 22:52–23:05Z | betalning | 12 timeouts mot bankens gateway. Två debiteringar avbryts (k-2574, k-2112) och api svarar 502 `BETALTJANST_SVARAR_INTE`. | req-906135, req-d8369e |
| sön 23.59.13 | 22:59:13Z | order | Sista beställningen före midnatt, b-7457 | req-be5648 |
| **mån 00.00.00** | **23:00:00Z** | order | **Plocklistan för W46 skapas** med 44 beställningar, den sista är b-7457. Schemat är "måndag 00:00 Europe/Stockholm". | jobb-plocklista-2026-W46 |
| mån 00.00.00,9 | 23:00:00.900Z | order | Plocklistan skickas till köket | jobb-plocklista-2026-W46 |
| **mån 00.03–00.57** | **23:03–23:57Z** | api, order, betalning, avisering | **Sju beställningar till W46 godtas** ("fore_bryttid"). Alla debiteras, får svar 201 och bekräftelsen "Din kasse levereras tisdag vecka 46". | se avsnitt 2 |
| mån 00.55.30 | 23:55:30Z | api | `/leveransveckor` erbjuder fortfarande W46 | req-05a3ed |
| mån 01.04.17 | 00:04:17Z | api, order | Första avvisningen för W46: 409 `BRYTTID_PASSERAD` | req-38f553 |
| mån 01.14.30 | 00:14:30Z | api | `/leveransveckor` erbjuder W47, W48 och W49 | req-d7e17a |
| mån 07.00.12 | 06:00:12Z | order | Köket börjar packa 44 kassar | kok |
| mån 09.12 | 08:12Z | | Kundtjänst larmar. Uppslagen av de sju beställningarna ger alla 200. | req-a2baf3 m.fl. |

### Tidslinjen för en av kunderna, k-2764

| Svensk tid | UTC | Tjänst | Händelse |
|---|---|---|---|
| 00.11.09.000 | 23:11:09.000Z | api | POST /bestallningar |
| 00.11.09.006 | 23:11:09.006Z | order | bryttid_kontroll W46, bryttid `2026-11-09T00:00:00.000Z`, **fore_bryttid** |
| 00.11.09.011 | 23:11:09.011Z | betalning | debitering_begard, 45900 öre |
| 00.11.09.524 | 23:11:09.524Z | betalning | debitering_klar, bet-30599 |
| 00.11.09.527 | 23:11:09.527Z | order | bestallning_skapad b-7460, snabb × 1, W46 |
| 00.11.09.530 | 23:11:09.530Z | api | svar 201 |
| 00.11.11.012 | 23:11:11.012Z | avisering | bekräftelse, "Din kasse levereras tisdag vecka 46." |

Plocklistan hade då varit skickad till köket i elva minuter.

## 2. Vilka drabbades

Sju kunder betalade sammanlagt **7 916 kr** för kassar som inte packades.

| Svensk tid | Kund | Beställning | Kasse | Betalning | Belopp | Korrelations-id |
|---|---|---|---|---|---|---|
| 00.03.44 | k-2118 | b-7458 | familj × 3 | bet-30597 | 2 097 kr | req-52240d |
| 00.11.09 | k-2764 | b-7460 | snabb × 1 | bet-30599 | 459 kr | req-f83605 |
| 00.19.52 | k-2033 | b-7462 | vego × 1 | bet-30601 | 608 kr | req-fc962e |
| 00.27.30 | k-2907 | b-7463 | vego × 2 | bet-30602 | 1 098 kr | req-429882 |
| 00.38.14 | k-2450 | b-7464 | familj × 3 | bet-30603 | 2 097 kr | req-9c8d0b |
| 00.46.03 | k-2281 | b-7466 | vego × 2 | bet-30605 | 1 098 kr | req-1e4146 |
| 00.57.48 | k-2615 | b-7467 | snabb × 1 | bet-30606 | 459 kr | req-303a45 |

Siffrorna går ihop. 44 beställningar till W46 skapades före kl. 00.00, och de finns på plocklistan. Sju skapades mellan 00.00 och 01.00, och det är exakt kundtjänsts sju kunder. Inga andra beställningar till W46 skapades i det fönstret.

**Öppet för verksamheten:** vad kunderna ska få. Pengarna tillbaka, en kasse i efterhand eller en flytt till vecka 47.

## 3. Vad som prövades och föll

### H1: bryttiden räknas som midnatt i UTC, inte svensk tid. Bekräftad.

**Talar för:**
- Varje `bryttid_kontroll` för W46 loggar `2026-11-09T00:00:00.000Z`, alltså 01.00 svensk tid. Plocklistan körs enligt "måndag 00:00 Europe/Stockholm", alltså 23:00Z.
- Alla sju drabbade fick "fore_bryttid" mellan 23:03 och 23:57Z, efter att plocklistan var skapad.
- Den första avvisningen kom 00:04:17Z (req-38f553). Ingen beställning till W46 avvisades mellan 23:00 och 00:00Z.
- `/leveransveckor` bytte från W46 till W47 mellan 23:55:30Z och 00:14:30Z, också vid midnatt i UTC.

**Talar emot:** ingenting i loggarna.

### H2: den nya versionen 2.14.1 tappade beställningar. Falskt spår.

**Talar för:** versionen driftsattes kl. 23.41, kort före plocklistan, och ändringen gällde just plocklistan.

**Utesluts av raderna nedan.**

Bryttiden var redan fel med den gamla versionen:
```
21:04:37.416Z  order  req-57aba7  bryttid_kontroll  W46  bryttid 2026-11-09T00:00:00.000Z   ← 2.14.0
22:40:54.611Z  order  req-9e80bb  bryttid_kontroll  W46  bryttid 2026-11-09T00:00:00.000Z   ← 2.14.0
22:47:54.748Z  order  req-3081dd  bryttid_kontroll  W46  bryttid 2026-11-09T00:00:00.000Z   ← 2.14.1
```
Plocklistan som 2.14.1 skapade tappade ingenting:
```
23:00:00.480Z  order  jobb-plocklista-2026-W46  plocklista_skapad  W46  antalBestallningar 44  sistaBestallning b-7457
```
35 beställningar till W46 skapades med 2.14.0, och nio (b-7449 till b-7457) med 2.14.1 före kl. 00.00. Det blir 44, exakt det som plocklistan innehåller. De som saknas skapades alla efter att listan var gjord.

**Det loggarna inte visar:** vilket schema plocklistan hade i 2.14.0. Att 2.14.1 flyttade jobbet kan bara uteslutas helt med versionshistoriken.

### H3: timeouts mot bankens gateway. Falskt spår.

**Talar för:** gatewayen hade timeouts 22:52–23:05Z. En av de drabbade, k-2118 (req-52240d), betalades först på andra försöket.

**Utesluts av:**
- De andra sex drabbade (req-f83605, req-fc962e, req-429882, req-9c8d0b, req-1e4146, req-303a45) betalades på första försöket, utan varningar.
- Sex beställningar med samma timeout och omförsök före 23:00Z kom med på plocklistan: b-7451, b-7453, b-7454, b-7455, b-7456 och b-7457. Den sista av dem är plocklistans `sistaBestallning`.
- De två avbrutna betalningarna (req-906135 och req-d8369e) gav 502 och ingen beställning. Det är rätt beteende, och de kunderna är inte bland de sju.

### H4: beställningarna sparades aldrig. Falskt spår.

**Utesluts av:** alla sju har `bestallning_skapad` i `order.jsonl`, och kundtjänsts uppslag 08:12–08:20Z gav 200 för alla sju.

## 4. Orsaken och provet

### Grundorsaken

`bryttid()` i `src/leverans.ts` returnerade `mandagIVecka(vecka)`, alltså måndag 00.00 i UTC. Plocklistan skapas måndag 00.00 svensk tid. På vintern godtogs därför beställningar en timme efter plocklistan, och på sommaren två timmar.

### Fem varför

1. **Varför packade köket inte kassarna?** De fanns inte på plocklistan, som skapades kl. 00.00 och inte räknas om.
2. **Varför kunde kunderna beställa efter plocklistan?** Ordertjänsten släppte igenom dem med bryttiden 01.00 svensk tid, och webbsidan erbjöd fortfarande vecka 46.
3. **Varför låg bryttiden kl. 01.00?** Koden räknade midnatt i UTC, medan plocklistans schema räknar i svensk tid. Samma gräns räknades ut på två ställen, och ingenting band ihop dem.
4. **Varför skrevs koden i UTC utan att någon märkte det?** Kravet US-1:3 säger "söndag kl. 23.59" utan tidszon och utan att säga hur sekunderna räknas. `openapi.yaml` säger bara att bryttiden "har passerat".
5. **Varför fångade inget test felet?** Inget test låg nära gränsen.
   - Enhetstestet i `leverans.test.ts` prövar en fredag och en onsdag.
   - Kontraktstesterna prövar 01:00Z, och kommentaren säger att testet "inte beror på exakt var gränsen ligger".
   - Risken var känd: R1 i `docs/teststrategi.md` beskriver felet och har värde 9. Men testfallen TF-1, TF-2, TF-3 och TF-10 skrevs aldrig. Risker med värde 6 valdes före den.

**Det som gjorde felet möjligt:** gränsen hade ingen tidszon i kravet och ingen gemensam ägare i koden. Den högsta risken i riskmatrisen lämnades utan test.

### Hur felet återskapades

Klockan skickas in som ett beroende. Felet återskapas därför med en fast klocka i `tests/enhet/bryttid-incident.test.ts`. Facit kommer ur verksamhetens beslut för R1, "allt före måndag 00.00.00 svensk tid godtas". Facit är inte uträknat med koden.

| Test | Tid (UTC) | Förväntat | Koden som var i drift | Efter rättningen |
|---|---|---|---|---|
| k-2764 beställer en snabbkasse till W46 | 23:11:09Z | `BRYTTID_PASSERAD`, ingen debitering, inget meddelande, tom plocklista | **rött**: beställningen godtogs | grönt |
| W46 erbjuds inte i `/leveransveckor` | 23:11:09Z | W46 saknas | **rött**: W46, W47, W48 | grönt |
| TF-1: sön 23.59.59 | 22:59:59Z | godtas | grönt | grönt |
| sön 23.59.30 | 22:59:30Z | godtas | grönt | grönt |
| TF-2: mån 00.00.00 | 23:00:00Z | för sent | **rött** | grönt |
| mån 00.59.59 | 23:59:59Z | för sent | **rött** | grönt |
| Sommartid W28: sön 23.59.59 | 21:59:59Z | godtas | grönt | grönt |
| Sommartid W28: mån 00.00.00 | 22:00:00Z | för sent | **rött** | grönt |
| Sommartid W28: mån 01.30 | 23:30:00Z | för sent | **rött** | grönt |

Mot koden som var i drift: 6 röda och 3 gröna. Efter rättningen: 9 gröna. Hela sviten (`npm test`) är grön med 270 tester, liksom e2e (4 av 4), lint och typecheck.

### Rättningen

`bryttid()` räknar nu måndag 00.00 i tidszonen `Europe/Stockholm` med `Intl`, och tar hänsyn till sommartid. Kontroll kring tidsbytena:
- W14 2026 ger 2026-03-29T22:00Z.
- W44 2026 ger 2026-10-25T23:00Z.

Avbokningen och `/leveransveckor` använder samma funktion, så de är rättade samtidigt.

### Regressionstestets nivå

Testet ligger på enhetsnivå. Felet sitter i en uträkning som tar en tidpunkt och en vecka och ger ja eller nej. Den går att anropa direkt med en fast klocka, och gränsen kan prövas på sekunden utan server.

Testet för k-2764 går genom en riktig `Bestallningar`. Där är bara betaltjänsten och aviseringen testdubbletter, så testet visar också att ingen debitering sker och att plocklistan är tom.

TF-3, som prövar beställningen och plocklistan ihop i servern, är inte skriven.

## 5. Vad vi ändrar

### Testet blir kvar

`tests/enhet/bryttid-incident.test.ts` ligger kvar som regressionstest.

### Risken skrivs om

Det här står bara här och i mallen, inte i `docs/teststrategi.md`.

| | Före incidenten | Efter incidenten |
|---|---|---|
| R1 | Värde 9. TF-1, TF-2 och TF-3 planerade men inte skrivna. | Felet har inträffat i drift. Sannolikheten är inte längre en bedömning. TF-1 och TF-2 är skrivna, plus sommartid och k-2764. TF-3 (integration med plocklistan) och TF-10 (natten då vintertiden börjar) återstår. |
| R5 | Bryttiden blir fel de veckor då Sverige byter mellan sommartid och vintertid. Värde 6, inget test. | Kontrollerat för hand för W14 och W44. TF-10 bör skrivas som test. |
| Ny | | Rabattkodernas sista giltiga dag räknas i UTC (se nedan). Sannolikhet 3, konsekvens 1. |
| Regel | Risker valdes för test efter vad som var enklast att börja med | En risk med värde 9 får inte stå utan test när en version går i drift. |

### Kravet får en tidszon

US-1:3 och US-4 bör säga "före måndag 00.00.00 svensk tid". I dag säger de "söndag kl. 23.59". Det är verksamheten som ändrar kravet.

### Samma sorts fel på fler ställen

Jag sökte i hela `src/` och `public/` efter tidsberäkningar.

| Ställe | Läge |
|---|---|
| `rabattkoder.ts:33`, sista giltiga dag | **Samma fel, inte rättat.** Koden räknar `T23:59:59.999Z`. HOST10 gäller till 01.00 den 1 januari i stället för 00.00, och SOMMAR15 till 02.00 den 1 september. Kunden får rabatt för länge, så det kostar pengar men skadar ingen kund. Inget test ligger nära gränsen. |
| Avbokning, `/leveransveckor` | Rättade, eftersom de använder `bryttid()` |
| `mandagIVecka`, `isoVecka` | Räknar kalenderveckor. UTC är rätt här. |
| `skapad` och loggens `ts` | Lagrade tidpunkter i UTC, som det är tänkt |
| Plocklistejobbet | Finns inte i repot. Bara schemat i loggarna har kunnat läsas. |

### Lindra, bota, förebygga

| | Åtgärd | Läge |
|---|---|---|
| Begränsa skadan | Ta hand om de sju kunderna | Verksamheten avgör |
| Korrigerande åtgärd | Rätta `bryttid()` och lägga till regressionstestet | Gjort |
| Förebyggande åtgärd | Tidszon i kravet, TF-3 och TF-10, rätta rabattkoderna, låta plocklistan och bryttiden hämta gränsen från samma ställe | Återstår |

## 6. Vad agenten föreslog och hur det kontrollerades

**Claude, i huvudsessionen:**
- Utredde loggarna med jq och kom fram till H1.
- Hade läst `src/leverans.ts` tidigare i sessionen och visste därför om UTC-felet. Den utredningen var alltså inte förutsättningslös.
- Skrev regressionstestet och rättningen.

**Subagenten felsokare** (`.claude/agents/felsokare.md`):
- Fick samma neutrala uppdrag utan någon slutsats. Den läste bara loggarna, README:n och kravet, inte `src/`.
- Kom fram till samma grundorsak och avfärdade H2, H3 och H4 med korrelations-id.
- Hittade två saker som inte syntes i den första utredningen:
  - Kravtexten säger "23.59", medan verksamhetens beslut säger "före 00.00.00".
  - `/leveransveckor` byter också vecka vid midnatt i UTC.
- Föreslog ingen rättning innan hypotesen var verifierad.

**Kontrollerat mot loggarna:**
- kravraden;
- de två svaren från `/leveransveckor`;
- de sju uppslagen med svar 200;
- att 44 beställningar skapades före plocklistan och sju efter;
- att bryttiden var densamma före och efter driftsättningen;
- att de sju beloppen ger 7 916 kr.

**Inte kontrollerat:**
- att koden i repot är densamma som 2.14.0 och 2.14.1 i drift;
- plocklistans schema i 2.14.0;
- att loggarna är fullständiga;
- vad kunderna har fått sedan dess.

## Var i repot

- `src/leverans.ts`: rättningen av `bryttid()`
- `tests/enhet/bryttid-incident.test.ts`: regressionstestet
- `.claude/agents/felsokare.md`: subagenten
- `incident/`: larmet och loggarna
