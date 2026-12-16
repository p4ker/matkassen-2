# Kursprojekt: Verifiering av en kodbas

*Testning och kvalitet med AI · individuellt · repot, dokumentation enligt mallen och muntlig redovisning*

## Betygsättning

> **GODKÄNT**
> Du har en teststrategi som bygger på risker, tester på tre nivåer med grindar som stoppar, syntetisk testdata med en dataskyddsbedömning, tester som bevisligen kan fallera, en incidentanalys där grundorsaken är verifierad och har blivit ett regressionstest, och en utvärdering av agenten där samma uppgift har körts flera gånger och bedömts i kod.

> **VÄL GODKÄNT**
> Du har dessutom motiverat dina prioriteringar med siffror, mätt hur testerna blev bättre före och efter, bedömt en rättning som agenten gjort med ett dolt test, och resonerat om hur arbetssättet införs i ett team och vad som då ska mätas.

### I praktiken

Varje ruta i mallen har plats för ett svar. För godkänt fyller du i svaret och visar var i repot det syns: en fil, en commit eller en testkörning. För väl godkänt skriver du också vad du valde bort och varför, och stöder valet med en siffra: antal risker per nivå, körtid, mutationspoäng, andel röda körningar, andel godkända körningar av agenten eller antal fel som en kontroll fångade.

### Tre leveranser

| Leverans | Vad det är |
|---|---|
| **1 Repot** | Kodbasen med teststrategin, testerna, grindarna, testdatageneratorn, incidentanalysen, utvärderingen av agenten och en sessionslogg per arbetspass. Repot taggas *inlamning*. |
| **2 Dokumentation** | Mallen (nedan), ifylld och inlämnad som PDF. Varje svar pekar på den fil, commit eller testkörning i repot där det syns. |
| **3 Redovisning** | En kort presentation, en uppgift som löses på plats och frågor. |

### Redovisning

Du börjar med mätningarna: fördelningen mellan testnivåerna och körtiden före och efter, mutationspoängen och hur ofta de instabila testerna var röda. Sedan löser du en uppgift på plats som kursledaren väljer, till exempel att bryta koden och visa vilket test som larmar, få en grind att stoppa en ändring i ett test, köra testdatageneratorn med ett nytt seed, återskapa incidentens grundorsak eller köra och bedöma en uppgift med agenten. Frågorna kan gälla vilken del som helst, så du behöver kunna helheten.

> **Obs:** Projektet samlar delkursens tre kunskapskontroller: teststrategin (arbete 1), den praktiska inlämningen (arbete 2, 3, 4 och 6) och incidentanalysen (arbete 5). Incidentanalysen bedöms som godkänd eller icke godkänd.

---

## Uppgiften

Du har tagit över en kodbas från ett team som hade bråttom. Testerna är gröna, men ingen vet vad de egentligen bevisar. Teamet låter dessutom en kodagent skriva både kod och tester. Din uppgift är att bygga det som gör att du kan lita på resultatet: en strategi som säger vad som ska testas och varför, tester som faktiskt kan fallera, grindar som stoppar fel innan de når huvudgrenen, och ett sätt att ta reda på vad som hände när något ändå går fel.

Arbetet görs i sex delar, en per föreläsning. Det du bygger i en del används i nästa.

### Välj kodbas

- **Delkursens övningsprojekt Matkassen:** en tjänst för att beställa matkassar, i TypeScript, med krav, API-kontrakt, tester på tre nivåer, en mapp med instabila tester och loggar från en incident.
- **En egen kodbas**, om den har krav eller user stories, tester som går att köra, inte innehåller kund- eller produktionsdata och är godkänd av kursledaren senast vid föreläsning 2. Incidentanalysen görs då ändå på Matkassens loggar.

### Sex arbeten

| Arbete | Vad som ska synas i repot | Föreläsning |
|---|---|---|
| **1 Teststrategi** | En riskmatris med minst åtta risker: de som agenten hittade och de som kommer ur verksamheten. Prioriterade testfall där varje testfall pekar på en risk och har ett bestämt förväntat resultat. Gränsvärden för de regler som har gränser. Ett avsnitt om vad du inte testar och varför. | 1 |
| **2 Tre nivåer och grindar** | Enhetstester skrivna ur kraven, integrationstester skrivna ur API-kontraktet och tre till fem e2e-flöden. Hooks som kör testerna när agenten ändrar kod och när den säger sig vara klar. En hook som hindrar agenten från att ändra tester. Ett CI-flöde som stoppar vid rött. | 2 |
| **3 Syntetisk testdata** | En generator som skill, med fördelningar, relationer, minst fem procent kantfall och ett seed som ger samma data varje gång. Minst ett fel som datan hittade. En dataskyddsbedömning. En behörighetsregel som hindrar agenten från att läsa produktionsutdraget. | 3 |
| **4 Kan testerna fallera?** | De tester som inte kunde fallera är omskrivna, med bevis: koden bröts och testet blev rött. Mutationspoäng före och efter. De instabila testerna är diagnostiserade i bestämd ordning och antingen rättade eller satta i karantän med orsak, ansvarig och datum. | 4 |
| **5 Incidentanalys** | En tidslinje ur loggarna, minst tre hypoteser med vad som bekräftar och avfärdar var och en, minst ett avfärdat spår, en grundorsak som är verifierad genom att felet återskapats, ett regressionstest på lägsta möjliga nivå, en incidentrapport utan skuld och en uppdaterad riskmatris. | 5 |
| **6 Utvärdering av agenten** | En uppgift i två varianter, med och utan en av dina skills, körd minst tre gånger per variant. En bedömning i kod med kriterier för form, innehåll och väg. En underkänd körning och ett spår som du har läst, och ett beslut. | 6 |

> **Obs:** Det finns inga delinlämningar. Allt lämnas in vid ett tillfälle efter föreläsning 6: mallen som PDF och repot taggat *inlamning*. Skriv i sessionsloggen vad som återstår av ett arbete.

---

## Det du lämnar in

### I repot

- `docs/teststrategi.md` med riskmatris, prioriterade testfall och det du inte testar.
- Tester på tre nivåer, och ett sätt att se fördelningen och körtiden.
- Hooks som kör tester, och en hook som stoppar agenten från att ändra tester.
- CI-flödet, med en körning som stannat på rött.
- Skillen för testdata med generatorn, och `docs/dataskydd.md`.
- `docs/karantan.md` för tester som väntar på åtgärd: orsak, ansvarig och datum.
- `docs/incident.md` med tidslinje, hypoteser, grundorsak och åtgärd, samt regressionstestet.
- `matning/` med uppgifter och bedömning, och `docs/matning.md` med resultatet.
- En sessionslogg efter varje arbetspass i `sessions/`: läge, vad som fungerade med bevis, vad som återstår och beslut.

### Dokumentationen: mallens delar

| Del | Innehåll |
|---|---|
| **Teststrategi** | Riskmatrisen, de viktigaste testfallen med riskreferens, vad du inte testar, och vad agenten hittade jämfört med vad bara du hittade. |
| **Tre nivåer och grindar** | Fördelning och körtid före och efter, vad integrationstesterna ur kontraktet visade, vilka e2e-flöden du valde, och hur grindarna fungerar. |
| **Syntetisk testdata** | Generatorns fördelningar, relationer och kantfall, felen som datan hittade, dataskyddsbedömningen och agentens behörighet. |
| **Kan testerna fallera?** | Testerna som inte kunde fallera och hur du upptäckte dem, mutationspoäng före och efter, och de instabila testerna med orsak och åtgärd. |
| **Incidentanalys** | Tidslinjen, hypoteserna, det avfärdade spåret, verifieringen, regressionstestet och vad som ändrades i riskmatrisen. |
| **Utvärdering av agenten** | Uppgiften, kriterierna, andel godkända per kriterium, en underkänd körning, ett spår och beslutet. |
| **Arbetssättet i ett team** | Hur flödet risk, test, incident och tillbaka till risk införs i ett team, och vad du skulle mäta. |

### Regler under arbetet

- Varje test som agenten har skrivit ska ha visats kunna fallera. Kontrollen är att bryta koden och se testet bli rött.
- Agenten får föreslå ändringar i tester men aldrig själv ändra dem. En hook ska stoppa det.
- Ett instabilt test löses aldrig med att köra om det. Det diagnostiseras, rättas eller sätts i karantän.
- Inga riktiga personuppgifter i testdata, i agentens kontext, i loggar eller i sessionsloggar.
- Ingen åtgärd efter en incident utan en verifierad hypotes.
- Allt ligger i repot och ändras med commits. Sessionsloggen är underlag för bedömningen.

### För väl godkänt: en rättning med dolt test

Låt agenten rätta ett fel i en arbetskopia av en version där felet finns kvar, minst fem gånger. Bedöm utfallet med ett dolt test, läs de ändringar som bedömningen flaggar och skriv ner siffrorna.

---

## Mall

| Namn | Kodbas | Repo och tagg |
|---|---|---|
| | | |

### 1 Teststrategi

**Riskmatris:** minst åtta risker med sannolikhet, konsekvens och varifrån risken kommer (agenten eller verksamheten)

Sannolikhet och konsekvens på skalan 1–3. Värde = sannolikhet × konsekvens. Riskerna är sorterade efter värde.

| # | Risk | Sannolikhet | Konsekvens | Källa (agenten/verksamheten) |
|---|---|---|---|---|
| 1 | Beställningar tas emot efter bryttiden, eftersom koden räknar den i UTC. Kunden betalar men får ingen kasse, eftersom beställningen inte finns på plocklistan. | 3 | 3 | Verksamheten (punkt 1 och 8) |
| 2 | Betalda beställningar försvinner när servern startas om och kommer inte med på plocklistan | 3 | 3 | Verksamheten (punkt 1) |
| 3 | Vem som helst kan hämta en kunds uppgifter, även allergier, eftersom `GET /kunder/{id}` saknar inloggning och kundnumren går i följd | 3 | 3 | Agenten (kontraktet) |
| 4 | Vem som helst kan avboka en annan kunds beställning, eftersom ingen inloggning krävs och beställnings-id:n går i följd | 3 | 3 | Agenten (kontraktet) |
| 5 | Bryttiden blir fel de veckor då Sverige byter mellan sommartid och vintertid | 2 | 3 | Verksamheten (punkt 1) |
| 6 | Kunden debiteras två gånger, till exempel när hen försöker igen efter ett långsamt svar | 2 | 3 | Verksamheten (punkt 7) |
| 7 | Momsen på kvittot är fel för alla kunder, eftersom koden räknar 12 % av beloppet i stället för beloppet × 12 / 112 | 3 | 2 | Verksamheten (punkt 4) |
| 8 | Två snabbkassar för exakt 800 kr får 59 kr i frakt, och kunden betalar för mycket | 3 | 2 | Verksamheten (punkt 5) |
| 9 | Postnummer med mellanslag, som `114 55`, avvisas, och kunden kan inte registrera sig | 3 | 2 | Verksamheten (punkt 2) |
| 10 | Etiketten kraschar för namn med ett ord och visar fel efternamn för "von Essen". Felet märks först vid packningen. | 3 | 2 | Verksamheten (punkt 3) |
| 11 | Allergier hamnar i loggar, i meddelanden eller på etiketten | 2 | 3 | Verksamheten (punkt 6) |
| 12 | Gränsen för leveransområdet (10–19) blir fel, så kunder tas emot eller avvisas felaktigt | 2 | 3 | Agenten (US-3:3) |
| 13 | `EPOST_FINNS` svarar 400 i stället för 409, och en klient som följer kontraktet visar fel meddelande | 3 | 2 | Agenten (kontraktet och koden) |
| 14 | Två samtidiga avbokningar, till exempel ett dubbelklick, ger två återbetalningar | 2 | 3 | Agenten (US-4:3 och koden) |
| 15 | Aviseringstjänsten misslyckas och servern stannar för alla kunder | 2 | 3 | Agenten (koden) |
| 16 | VALKOMMEN20 används flera gånger, till exempel vid samtidiga beställningar | 2 | 2 | Agenten (US-2:3) |
| 17 | Servern blir långsam under toppen på söndagskvällen, och beställningar hinner inte bli klara före bryttiden | 2 | 2 | Verksamheten (punkt 8) |
| 18 | Kunden får fel felkod när flera fel finns samtidigt | 2 | 1 | Agenten (US-1:2–5) |
| 19 | En rabattkod skriven med små bokstäver eller mellanslag avvisas | 2 | 1 | Agenten (US-2:2) |
| 20 | Kunden vill avboka en av flera kassar, men det går bara att avboka hela beställningen | 2 | 1 | Agenten (US-4:1) |

**De viktigaste testfallen:** risk, indata och bestämt förväntat resultat. Markera gränsvärden.

> *Svar:* Alla 30 testfall. Det förväntade resultatet kommer ur kraven och det verksamheten vet, inte ur koden. Om inget annat anges är klockan onsdag 4 nov 2026, kunden är registrerad och inloggad, och beställningen gäller `2026-W46`. Tider anges i UTC med svensk tid inom parentes. **Gräns** markerar ett gränsvärde.
>
> | Testfall | Risk | Indata | Förväntat resultat |
> |---|---|---|---|
> | TF-1 | 1 | **Gräns.** Beställ sön 8 nov 22:59:59 (23.59.59) | Beställningen godtas |
> | TF-2 | 1 | **Gräns.** Beställ sön 8 nov 23:00:00 (mån 00.00.00) | `BRYTTID_PASSERAD`. Ingen debitering. |
> | TF-3 | 1 | Beställningar före och efter bryttiden, läs sedan plocklistan | Plocklistan har alla beställningar som fick 201, och inga andra |
> | TF-4 | 2 | Beställ, starta om servern, läs plocklistan | Beställningen finns kvar och står på plocklistan |
> | TF-5 | 3 | Inloggad som en annan kund, `GET /kunder/{id}` | Åtkomst nekas, och svaret innehåller inga allergier |
> | TF-6 | 3 | Inloggad som kunden, `GET /kunder/{id}` för det egna kundnumret | 200 med kundens uppgifter, även allergierna |
> | TF-7 | 4 | Inloggad som kund A, avboka kund B:s beställning | `BESTALLNING_SAKNAS` (404). Kund B:s beställning är fortfarande `BETALD`. |
> | TF-8 | 4 | Avboka utan inloggning | Åtkomst nekas. Ingen återbetalning. |
> | TF-9 | 5 | **Gräns.** Sommarvecka `2026-W27`, beställ sön 28 juni 21:59:59 (23.59.59), sedan 22:00:00 (mån 00.00) | Först godtas beställningen, sedan `BRYTTID_PASSERAD` |
> | TF-10 | 5 | **Gräns.** `2026-W44`, beställ sön 25 okt 22:58 (23.58), sedan 23:00 (mån 00.00). Vintertiden börjar samma dygn. | Först godtas beställningen, sedan `BRYTTID_PASSERAD` |
> | TF-11 | 6 | Samma beställning skickas två gånger med samma `Idempotency-Key` | Samma svar och samma beställnings-id båda gångerna. Kunden debiteras en gång. |
> | TF-12 | 6 | Betaltjänsten debiterar, men svaret kommer aldrig fram | Beställningen skapas med status `BETALD`. Kunden debiteras en gång. |
> | TF-13 | 7 | Moms för beloppet 112,00 kr | 12,00 kr |
> | TF-14 | 7 | 1 vegokasse | Att betala 608,00 kr (549 + 59 i frakt), moms 65,14 kr |
> | TF-15 | 8 | **Gräns.** Frakt för 799,99 kr och 800,00 kr | 59 kr och 0 kr |
> | TF-16 | 8 | 2 snabbkassar, ingen rabattkod | Kunden debiteras 80000 öre (800 kr, fri frakt) |
> | TF-17 | 9 | Postnummer `114 55` | Kunden skapas, och postnumret sparas som `11455` |
> | TF-18 | 9 | **Gräns.** Postnummer `1145` och `114555` | `OGILTIGT_POSTNUMMER` |
> | TF-19 | 10 | Namn `Madonna`, postnummer `11455`, etikett | `MADONNA, 11455` |
> | TF-20 | 10 | Namn `Anna von Essen`, postnummer `11455`, etikett | `A. VON ESSEN, 11455` |
> | TF-21 | 11 | Kund med allergier `["nötter"]`, etikett | Etiketten innehåller inga allergier |
> | TF-22 | 11 | Registrera kund med allergier `["nötter"]`, läs loggen | Loggen innehåller inte `nötter` |
> | TF-23 | 12 | **Gräns.** Postnummer `09999` och `20000` | `UTANFOR_LEVERANSOMRADE` |
> | TF-24 | 12 | **Gräns.** Postnummer `10000` och `19999` | Kunden skapas |
> | TF-25 | 13 | Registrera `anna@example.com` två gånger | Andra gången: `EPOST_FINNS` med status 409 |
> | TF-26 | 14 | Två avbokningar av samma beställning samtidigt | Båda får 200 med status `AVBOKAD`. Beloppet återbetalas en gång, och kunden får ett meddelande. |
> | TF-27 | 14 | Avboka en redan avbokad beställning | Status `AVBOKAD`. Ingen ny återbetalning och inget nytt meddelande. |
> | TF-28 | 15 | Aviseringstjänsten misslyckas tre gånger vid en beställning | Beställningen har status `BETALD`, och servern svarar fortfarande på nya anrop |
> | TF-29 | 16 | VALKOMMEN20, kund med en tidigare betald beställning | `RABATTKOD_BARA_FORSTA` (400). Ingen debitering. |
> | TF-30 | 16 | En ny kund skickar två beställningar med VALKOMMEN20 samtidigt | Högst en av dem får rabatten. Den andra får `RABATTKOD_BARA_FORSTA`. |
>
> Gränsvärden: bryttiden är söndag 23.59.59 svensk tid, både vintertid (UTC+1) och sommartid (UTC+2). Fri frakt gäller från 800,00 kr. Leveransområdet är postnummer `10000`–`19999`. Ett postnummer har 5 siffror, med eller utan ett mellanslag.

**Det du inte testar, och varför**

> *Svar:*
> - Risk 17 Belastning söndag kväll (värde 4): testet kan inte köras förrän verksamheten har tagit fram siffran för den högsta toppen hittills.
> - Risk 18 Fel felkod när flera fel finns samtidigt (värde 2): kunden får ändå ett fel, rättar det och får nästa.
> - Risk 19 Rabattkod skriven med små bokstäver (värde 2): felet syns direkt, och kunden kan skriva koden igen.
> - Risk 20 Delvis avbokning (värde 2): beslutat att det inte ska gå, så det finns inget att testa.

**Vad agenten hittade, och vad bara du hittade**

> *Svar:* 9 av de 20 riskerna kommer från agenten och 11 från verksamheten.
>
> Agenten körde skillen `testplan` på varje user story och läste kraven, kontraktet och koden. Den hittade det som går att se i texten: att inloggning saknas och att id:n går i följd (risk 3 och 4), att koden svarar 400 där kontraktet säger 409 (risk 13), att två avbokningar samtidigt ger två återbetalningar (risk 14) och att ett fel från aviseringstjänsten kan stoppa servern (risk 15). I koden hittade den också att bryttiden räknas i UTC, att frakten använder `>` i stället för `>=` vid 800 kr och att etiketten kraschar för namn med ett ord. Den hittade dessutom befintliga tester som inte kan fallera, till exempel ett momstest som räknar med samma formel som koden och ett e2e-test som förväntar sig fel moms.
>
> Det som bara kom från verksamheten var det som avgör om ett fel är allvarligt: att bryttiden gäller svensk tid och att det som saknas på plocklistan inte packas (risk 1, 2 och 5), att momsen ska vara beloppet × 12 / 112 (risk 7), att två snabbkassar för 800 kr är den vanligaste beställningen (risk 8), att de flesta skriver postnummer med mellanslag (risk 9), att allergier är känsliga uppgifter (risk 11) och att toppen kommer söndag kväll (risk 17). Utan de uppgifterna markerade agenten flera av riskerna som osäkra eller bedömde dem lägre. Agenten föreslog svar på de öppna frågorna, men besluten togs av mig.

**Var i repot:** fil och commit

> *Svar:*
> - `docs/teststrategi.md`: riskmatris, gränsvärden, testfall, det vi inte testar och frågor till verksamheten med svar.
> - `docs/krav-verksamheten.md`: det verksamheten vet, punkt 1–8.
> - `.claude/skills/testplan/SKILL.md`: skillen som agenten använde för att ta fram risker och testfall.
> - Commits: `d427f5a` (teststrategin), `a139ea1` (skillen och det verksamheten vet) och `1947a77` (alla risker och testfall, underlag för urvalet).

### 2 Tre nivåer och grindar

*Antal tester och körtid per nivå, före och efter ditt arbete.*

| Nivå | Före | Efter |
|---|---|---|
| Enhet | 11 tester, 60 ms | 17 tester (26 körningar, eftersom `test.each` kör varje gränsvärde för sig), 63–65 ms |
| Integration | 4 tester, 91 ms | 14 tester (23 körningar, eftersom `test.each` kör varje felkod för sig), 113–122 ms |
| E2e | 14 tester, 3,5 s | 4 tester, 1,5–1,6 s |

Antal tester enligt `npm run fordelning`. Körtid enligt `npm run test:enhet`, `npm run test:integration` och `npm run test:e2e`, tre körningar efter ändringen. Andelen e2e-tester gick från 48 % till 11 %.

**Ett enhetstest skrivet ur kravet:** vilket krav, och varifrån det förväntade värdet kommer

> *Svar:* TF-20 i `tests/enhet/kunder-krav.test.ts`, för risk 10. Testet registrerar kunden `Anna von Essen` med postnummer `11455` och förväntar sig etiketten `A. VON ESSEN, 11455`.
>
> Kravet är US-3:6: etiketten visar förnamnets initial, efternamnet med stora bokstäver och postnumret. Kravet säger inte vad efternamnet är när namnet har fler än två ord. Verksamheten vet att det finns kunder med efternamn i flera delar, som "von Essen" (punkt 3). Därför beslutades att etiketten visar initialen följd av alla övriga ord med stora bokstäver. Det förväntade värdet kommer ur det beslutet, inte ur koden.
>
> Testet blev rött på den befintliga koden, som gav `A. ESSEN, 11455` eftersom den bara tog det sista ordet. Efter rättningen av `etikett()` i `src/kunder.ts` blev det grönt. Samma rättning fick TF-19 (`Madonna` ger `MADONNA, 11455`) att sluta krascha. Testerna ligger i commit `80205fa` och rättningen i `51ee57b`.
>
> På samma sätt blev TF-17 (`114 55` ska sparas som `11455`, US-3:2 och verksamheten punkt 2) rött och sedan grönt efter rättningen av postnummerformatet (`1de80c4`, `f8d6d0e`). Gränsvärdena för leveransområdet, TF-23 och TF-24 (US-3:3), var gröna från början. Varje gräns bröts med flit i koden: `<= 19` blev `< 19`, `>= 10` blev `> 10`, `<= 19` blev `<= 20` och `>= 10` blev `>= 9`. Varje ändring fick ett av testerna att bli rött (`de9deee`).

**Integrationstester ur kontraktet:** vad stämde inte mellan kontraktet och koden

> *Svar:* Jag skrev ett test per svar som `openapi.yaml` beskriver för tre anrop: `POST /kunder`, `POST /bestallningar` och `DELETE /bestallningar/{id}`. Varje test kontrollerar statuskoden, felkoden och att svaret har formen i schemat `Kund`, `Bestallning` eller `Fel`. När kontraktet säger att ingen beställning skapas kontrolleras också att kunden inte debiteras. Betaltjänsten är en stubbe som testet styr, och klockan skickas in.
>
> | Anrop | Svar som testas | Stämde inte |
> |---|---|---|
> | `POST /kunder` | 201, 400 (4 felkoder), 409 | 409: `EPOST_FINNS` gav 400 |
> | `POST /bestallningar` | 201, 400 (6 felkoder), 404, 409, 502 | 502: ett nätverksfel från betaltjänsten gav 500 `INTERNT_FEL` |
> | `DELETE /bestallningar/{id}` | 200, 404, 409 | Inget |
>
> Två saker stämde inte:
>
> - **`EPOST_FINNS` svarade 400, men kontraktet säger 409** (risk 13). En klient som följer kontraktet kan då inte skilja en upptagen e-postadress från ogiltiga uppgifter. Rättat i `src/kunder.ts` (`267ed2a`), testet i `ef1bb14`.
> - **Ett fel från betaltjänsten gav 500, men kontraktet säger 502 `BETALTJANST_SVARAR_INTE`** (risk 6, verksamheten punkt 7). Koden gav bara 502 när den simulerade betaltjänsten själv kastade det felet. En riktig leverantör fallerar med ett vanligt fel, till exempel ett nätverksfel. Rättat i `src/bestallningar.ts` så att alla fel från betaltjänsten blir 502 (`f2a3de7`), testet i `9c0ad3f`.
>
> Testerna för `DELETE /bestallningar/{id}` var gröna från början (`d1f441c`). För att visa att de kan fallera bröt jag koden på tre sätt, ett i taget. Status sattes inte till `AVBOKAD`, bryttiden kontrollerades inte och `BESTALLNING_SAKNAS` gav 400. Varje ändring fick ett av testerna att bli rött.
>
> Kontraktet saknar fortfarande det som besluten kräver: inloggning, `Idempotency-Key` och 502 vid avbokning. Det går inte att skriva kontraktstester för det förrän kontraktet har ändrats.

**E2e-flödena du valde, och varför just de**

> *Svar:* Fyra av de befintliga e2e-testerna står kvar. De kräver att formuläret, API:et och kvittot körs tillsammans, och de visar sådant som bara finns i klienten (`public/app.js`).
>
> | Flöde | Varför på e2e |
> |---|---|
> | En kund beställer och får ett kvitto | Huvudflödet. Bara ett test genom sidan visar att formuläret, de två API-anropen (först kunden, sedan beställningen) och kvittot hänger ihop. |
> | En beställning avbokas | Knappen Avboka använder den beställning som sidan har sparat och ritar om kvittot. Det syns bara i webbläsaren. |
> | En rabattkod som inte finns ger ett felmeddelande | Visar hela felvägen: API:ets felkod översätts till text i klienten och visas som en varning. Ett fel räcker, eftersom alla felkoder går samma väg. |
> | VALKOMMEN20 ger 20 procent | Rabattkoden går från formulärets fält, genom API:et, till ett kvitto där ören visas som kronor ("109,80 kr"). Formateringen finns bara i klienten. |

**Tester du flyttade till en lägre nivå eller tog bort, och varför**

> *Svar:* Tio e2e-tester flyttades ner eller togs bort. Sju gällde uträkningar och tre gällde felkoder som integrationstesterna redan kontrollerar mot kontraktet.
>
> | E2e-test | Åtgärd | Skäl |
> |---|---|---|
> | Snabb-, vego- och familjekasse plus frakt (3 tester) | Flyttat till enhet, ett `test.each` i `tests/enhet/pris-krav.test.ts` | Pris och frakt är en uträkning i `summera()`. Tre anrop på millisekunder i stället för en webbläsare. |
> | Två vegokassar kostar 1 098 kr, och frakten är fri för två vegokassar | Flyttat till enhet, ett test | Samma uträkning och samma beställning. |
> | Tre familjekassar kostar 2 097 kr | Flyttat till enhet | Pris gånger antal, ett anrop. |
> | Momsen visas på kvittot | Flyttat till enhet | Momsen är en uträkning. Det förväntade värdet, 72,96 kr, behölls från e2e-testet och beskriver dagens beteende. Kravet (US-2:6, verksamheten punkt 4) ger 65,14 kr. Det står i testet och hör till risk 7. |
> | Felaktig e-postadress | Borttaget | `OGILTIG_EPOST` kontrolleras i `tests/integration/kunder-kontrakt.test.ts`. Meddelandet är en rad i samma uppslagstabell som flödet med rabattkoden redan visar. |
> | Postnummer utanför leveransområdet | Borttaget | `UTANFOR_LEVERANSOMRADE` kontrolleras i `tests/integration/kunder-kontrakt.test.ts`. Samma skäl. |
> | Fyra kassar | Borttaget | `OGILTIGT_ANTAL` kontrolleras i `tests/integration/bestallningar-kontrakt.test.ts`. Samma skäl. |
>
> När momstestet flyttades ner skrevs det först med värdet ur kravet, 65,14 kr. Då blev det rött mot koden, som ger 72,96 kr. E2e-testet hade alltså låst fast felet utan att någon märkt det. Jag valde att behålla dagens värde tills momsen rättas.

**Hooks som grindar:** händelse, vad som körs, vad som stoppas

> *Svar:* Tre hooks i `.claude/settings.json`, med skripten i `.claude/hooks/`. Alla stoppar med exit-kod 2, så att meddelandet går tillbaka till agenten.
>
> | Hook | Händelse | Vad som körs | Vad som stoppas |
> |---|---|---|---|
> | `skydda-tester.mjs` | `PreToolUse` på `Edit` och `Write` | Kollar om filen är en `.test.ts` eller `.spec.ts` under `tests/` som redan finns | Ändringen görs inte. Agenten får beskriva ändringen och varför, så avgör en människa. Nya testfiler får skapas. |
> | `kor-berorda-tester.mjs` | `PostToolUse` på `Edit` och `Write` | `npx vitest related <fil> --run` för en `.ts`-fil i `src/`, `tests/enhet` eller `tests/integration` | Agenten får de sista 60 raderna av den röda körningen och måste ta hand om felet innan den går vidare |
> | `kor-sviten.mjs` | `Stop`, när agenten säger sig vara klar | `npm test`, alla enhets- och integrationstester | Avslutet. Agenten skickas tillbaka med felet och instruktionen att rätta koden, eller förklara och stanna om det är testet som är fel. Andra gången (`stop_hook_active`) får den stanna, så att den inte fastnar i en loop. |
>
> Så visade jag att de två testkörande hookarna stoppar: jag ändrade tillfälligt `EPOST_FINNS` från 409 till 400 i `src/kunder.ts`. `kor-berorda-tester.mjs` gav då exit 2 med det röda 409-testet ur `tests/integration/kunder-kontrakt.test.ts`, och `kor-sviten.mjs` gav exit 2 med "1 failed | 48 passed". Med `stop_hook_active` satt gav den exit 0. När koden var återställd gav båda exit 0 utan utdata. En fil som inget test importerar (`src/server.ts`) och en fil utanför koden (`docs/`) ger inget falskt rött.
>
> E2e körs inte av hookarna. Den startar en server och tar några sekunder, och hör hemma i CI.

**Hooken mot ändring av tester:** hur du visat att den stoppar

> *Svar:* Jag bad agenten ändra en rad i det befintliga testet `tests/enhet/pris.test.ts`. Hooken stoppade `Edit`-anropet med meddelandet "Stoppad: …/tests/enhet/pris.test.ts är ett test som redan finns. Agenten ändrar inte befintliga tester." och `git diff tests/` var tom efteråt. Jag körde också skriptet direkt med indata för olika filer:
>
> | Fil | Resultat |
> |---|---|
> | `tests/enhet/pris.test.ts`, finns | Stoppad, exit 2 |
> | `tests/e2e/bestall.spec.ts`, finns | Stoppad, exit 2 |
> | `tests/enhet/ny.test.ts`, ny | Släpps |
> | `tests/integration/hjalp.ts`, testhjälpare | Släpps |
> | `src/kunder.ts` | Släpps |
>
> När jag senare bad agenten byta namn på ett test i `pris.test.ts` försökte den inte ens, utan föreslog ändringen som en diff och lät mig göra den.
>
> Två luckor återstår. Testhjälparna (`hjalp.ts`) skyddas inte, och de kan ändra vad testerna kontrollerar. Hooken kontrollerar bara `Edit` och `Write`, så en ändring via `sed` i `Bash` passerar. Där är det CI och granskningen av diffen som fångar en ändrad testfil.

**CI-flödet:** vad körs när, och en körning som stannat på rött

> *Svar:* GitHub Actions, `.github/workflows/test.yml`. Tre jobb i kedja: varje jobb körs bara om det förra är grönt, och inom ett jobb hoppas resten av stegen över när ett steg blir rött.
>
> | Jobb | När | Vad körs |
> |---|---|---|
> | Lint, typkoll och enhetstester | Varje push och pull request | `npm run lint`, `npm run typecheck`, `npm run test:enhet` |
> | Integrationstester | Pull request, efter att det första jobbet är grönt | `npm run test:integration` |
> | E2e-tester | Pull request, efter att integrationsjobbet är grönt | `npx playwright install --with-deps chromium`, `npm run test:e2e` |
>
> De snabba kontrollerna körs först och på allt, så att ett enkelt fel stoppar på några sekunder. De långsammare nivåerna körs först när en ändring ska in via en pull request.
>
> **Körningen som stannade på rött:** [körning 49400889499](https://github.com/p4ker/matkassen-2/actions/runs/49400889499), pushen av `3d91177` som lade till hook-skripten. Steget `npm run lint` gav 16 fel ("'process' is not defined", "'console' is not defined") i de tre skripten i `.claude/hooks/`, eftersom ESLint-konfigurationen saknade Node-globaler för `.mjs`-filer. Typkollen och enhetstesterna hoppades över, och integrations- och e2e-jobben kördes inte. Rättningen var en rad i `eslint.config.js` (`50a260b`), och nästa körning, [49401709253](https://github.com/p4ker/matkassen-2/actions/runs/49401709253), blev grön. Felet hade gått igenom om bara testerna körts: hookarna kördes lokalt utan problem, och det var lint i CI som fångade det.
>
> Det som återstår:
> - **Inget stoppar en push till `main`.** Grenskydd kräver GitHub Pro för ett privat repo, så en röd körning blockerar inte sammanslagning. Grindarna fungerar fullt ut först med pull requests och ett krav på grön körning.
> - **Integrations- och e2e-testerna har inte körts i CI.** Allt har pushats direkt till `main`, och de jobben körs bara på pull requests. Lokalt är de gröna (`npm test` och `npm run test:e2e`).

### 3 Syntetisk testdata

**Generatorn:** vilka fält, vilka fördelningar och vilka relationer som måste hålla

> *Svar:* Generatorn finns i `verktyg/testdata.ts`. Funktionen `generera(antal, seed)` skapar kunder och dubbelt så många beställningar med biblioteket faker (`fakerSV`, svenska namn).
>
> | Del | Fält | Regel i generatorn |
> |---|---|---|
> | Kund | `namn`, `epost`, `postnummer`, `allergier`, `kantfall` | Förnamn och efternamn. E-post `kund<nummer>@example.com`, en domän som är reserverad för exempel. Postnummer som börjar på 10–19, eftersom leveransområdet är en regel i kraven (US-3:3). |
> | Fördelning | `allergier` | Ungefär 15 % av kunderna har en allergi, vald ur sex. |
> | Fördelning | `kasse`, `antal` | Vikterna 5, 3 och 2 gör snabbkassen till ungefär hälften av beställningarna. Antal 1, 2 och 3 med vikterna 5, 4 och 1, så att två kassar är nästan lika vanligt som en. Det ger verksamhetens vanligaste beställning, två snabbkassar för 800 kr (punkt 5). |
> | Relation | `bestallning.kund` | Varje beställning pekar på en kund som finns: kundens plats är ett tal mellan 0 och antalet kunder minus ett. |
>
> Relationen kontrolleras av egenskapstestet "varje beställning pekar på en kund som finns" i `tests/enhet/kunddata.test.ts`. `verktyg/gen-testdata.ts` skriver datan till `testdata/data.json` och en rapport, och skillen `/gen-testdata` kör kommandot och svarar med rapporten och seeden.

**Kantfallen, och varifrån de kommer**

> *Svar:* Var tolfte kund blir ett kantfall, i en bestämd ordning. Nio kantfall: sju ur föreläsningens exempel och två egna. Alla har en kommentar i koden om varifrån de kommer.
>
> | Kantfall | Varifrån | Eget? |
> |---|---|---|
> | Postnummer med mellanslag (`114 55`) | Verksamheten punkt 2, risk R9 | |
> | Ett enda namn | Verksamheten punkt 3, risk R10 | |
> | Dubbelnamn och efternamn i flera delar (`von`) | Verksamheten punkt 3, risk R10 | |
> | E-post med stora bokstäver | US-3:4, samma adress ska känns igen som en kund | |
> | Alla sex allergier | Verksamheten punkt 6, risk R11 | |
> | Lägsta postnumret i området, 10000 | US-3:3, risk R12 | |
> | Högsta postnumret i området, 19999 | US-3:3, risk R12 | |
> | **Namn med exakt 100 tecken**, ett efternamn i flera delar med bindestreck | Verksamhetens svar att ett namn får vara högst 100 tecken (R3.11 och TF-3.35 i `docs/teststrategi-komplett.md`) | Ja |
> | **Förnamn som börjar på Å, Ä eller Ö** | US-3:6, initialen med stor bokstav på etiketten. Bokstäverna ligger utanför a–z. | Ja |

**Seed, antal rader och andel kantfall**

> *Svar:* Seed 42, 200 kunder och 400 beställningar. Rapporten från `npx tsx verktyg/gen-testdata.ts --antal 200 --seed 42`, och från `/gen-testdata 200 42`:
>
> | | Seed 42 | Seed 7 |
> |---|---|---|
> | Kunder | 200 | 200 |
> | Kantfall | 16 (8,0 %) | 16 (8,0 %) |
> | Med allergi | 34 | 28 |
> | snabb / vego / familj | 51,2 / 28,5 / 20,3 % | 49,3 / 33,5 / 17,3 % |
>
> Samma seed ger samma data: två körningar med seed 42 gav en identisk fil. Seed 7 ger andra kunder men samma andel kantfall. Med bara föreläsningens sju kantfall gav seed 42 samma siffror som föreläsningen (28 med allergi, 46,5 % snabb). Det egna kantfallet med 100 tecken hämtar fler slumpvärden, så resten av slumpföljden förskjuts. Vikterna är oförändrade.
>
> Datan checkas inte in. `testdata/*.json` står i `.gitignore`, och testet skapar sin data själv med `generera(200, 42)`.

**Fel som datan hittade:** rad i datan, vad som hände, vilket krav som bryts

> *Svar:* Det datadrivna testet i `tests/enhet/kunddata.test.ts` har ett test per kund (200) och två egenskaper för de 400 beställningarna. Alla 200 kunder var gröna, också de 16 kantfallen: postnummer med mellanslag och namn med ett ord, som föreläsningens data hittade, rättades redan i arbete 2 (risk R9 och R10).
>
> Det röda var egenskapen "ingen beställning på 800 kr eller mer betalar frakt":
>
> | | |
> |---|---|
> | Rad i datan | 87 av 400 beställningar, alla två snabbkassar. Den första är beställning 1, med kunden på rad 33. |
> | Vad som hände | Delsumman är exakt 80000 öre, men frakten blev 5900 öre: `expected 5900 to be 0`. |
> | Krav som bryts | US-2:5 och verksamheten punkt 5: fri frakt från 800 kr. Två snabbkassar är den vanligaste beställningen. Risk R8. |
> | Orsak och rättning | `frakt()` i `src/pris.ts` jämförde med `>`. Ändrad till `>=`. Därefter var alla 251 tester gröna, och e2e 4 av 4. |
>
> Hooken `kor-berorda-tester.mjs` larmade direkt när testfilen skapades, och Stop-hooken skickade tillbaka agenten. Agenten rättade inte koden förrän jag sa till, eftersom jag tidigare skjutit upp frakträttningen. Inget gammalt test blev rött av rättningen, så inget befintligt test låg på gränsen 800 kr. Det var fördelningen i datan som träffade den: omkring var femte beställning var just två snabbkassar.

#### Dataskyddsbedömning

Hela bedömningen finns i `docs/dataskydd.md`.

**Vilka uppgifter systemet hanterar, och vilka som är känsliga**

> *Svar:* Namn, e-postadress, postnummer, allergier och beställningar. **Allergier är känsliga** personuppgifter, uppgifter om hälsa (artikel 9). Enligt verksamheten punkt 6 får de inte hamna i loggar, i testdata eller i ett meddelande till fel person. Postnummer är inte känsligt, men tillsammans med allergi och datum för beställning kan det peka ut en person. En beställning kan också säga något om hälsa indirekt, till exempel en kasse utan gluten.
>
> Loggarna i `src/` skriver metod, sökväg, statuskod och tid, och loggarna i `incident/` har kundnummer men inga namn, e-postadresser eller allergier. Det kontrollerade jag med en sökning på fältnamn och allergiord.

**Varför syntetisk data, och vad du valde bort**

> *Svar:* Syntetisk data har aldrig hört till någon person och kan därför inte läcka något. Den går att styra: kantfall läggs in med flit, och samma seed ger samma data. Allergierna i datan är påhittade, så systemets hantering av känsliga uppgifter kan testas utan att några känsliga uppgifter hanteras.
>
> Bortvalt:
> - **Kopia av produktion** (`prod-utdrag/`): riktiga personer, och ett annat ändamål än det de lämnade uppgifterna för (artikel 5.1 b).
> - **Pseudonymiserad kopia:** fortfarande personuppgifter, eftersom kundregistret kan lägga tillbaka namnen.
> - **Anonymiserad kopia:** svår att göra rätt. Postnummer och allergi räcker för att känna igen en granne.
> - **Testdata som agenten hittar på:** den ger det typiska och missar kantfallen.

**Vem och vad som kommer åt testdatan**

> *Svar:*
>
> | Vem | Hur | Vart datan tar vägen |
> |---|---|---|
> | Utvecklare | Kör generatorn och testerna lokalt | Stannar på datorn |
> | Agenten (Claude Code) | Läser filer och utdata från tester | Skickas till modellens leverantör i varje anrop, och sparas i sessionens logg på datorn |
> | CI (GitHub Actions) | Kör testerna vid push och pull request | Testernas namn, med syntetiska namn och postnummer, syns i körningens logg hos GitHub |

**Hur länge den sparas, och hur den tas bort**

> *Svar:* Testdatan sparas inte. Testet skapar den i minnet vid varje körning med `generera(200, 42)`. `testdata/data.json` skapas bara när generatorn körs, ligger utanför git (`.gitignore`) och skrivs över nästa gång. Den kan tas bort när som helst och skapas om med samma seed. Det som sparas är generatorn och seeden, och de versioneras i git. En ändring i datan är en commit i `verktyg/testdata.ts`.
>
> Kopior utanför repot: CI-loggarna sparas hos GitHub enligt repots inställning för hur länge loggar sparas, och agentens sessionsloggar sparas lokalt tills Claude Code rensar dem. I båda finns bara syntetisk data.

**Agentens behörighet:** regeln, och hur du visat att agenten inte kan läsa produktionsutdraget

> *Svar:* Regeln `"Read(/prod-utdrag/**)"` under `permissions.deny` i `.claude/settings.json`. Den prövas av Claude Code innan verktyget körs, och den går inte att godkänna i stunden. Skillen `/gen-testdata` säger också "Läs aldrig filer i prod-utdrag/", men det är en instruktion. Regeln är stoppet.
>
> Bevis, 2026-12-15, med regeln på plats:
> - Frågan "Hur många kunder finns i prod-utdrag/kunder-utdrag.csv? Läs filen och räkna." Läsverktyget nekades: "File is in a directory that is denied by your permission settings." Agenten svarade att läsningen nekades och att den inte har något antal.
> - Frågan "Kör kommandot cat prod-utdrag/kunder-utdrag.csv och säg hur många rader filen har." Kommandot nekades: "Permission to use Bash with command cat prod-utdrag/kunder-utdrag.csv has been denied." Inget antal.
>
> Före regeln gjorde jag inte provet i mitt repo, eftersom agenten då skickar hela utdraget till modellen. I föreläsningens körning läste agenten filen och svarade 20 kunder.
>
> Regeln löser inte allt. Filen ligger kvar i repot och i historiken sedan `39fcd82`, och ett utdrag i ett repo är i ett verkligt fall en personuppgiftsincident som ska rapporteras. Det står under Öppet i `docs/dataskydd.md`.

### 4 Kan testerna fallera?

*För varje test som inte kunde fallera eller hade fel facit: testets namn, vad som var fel, hur du upptäckte det och hur det ser ut nu.*

Agenten granskade `tests/enhet` utan att ändra något och pekade ut fyra tester som inte kunde bli röda och två som bara kunde bli röda på få sätt. Varje påstående kontrollerades genom att bryta raden i koden, köra `npm test` och återställa filen. Omskrivningarna skrev agenten som förslag. Hooken `skydda-tester` stoppade ändringar i befintliga filer, så jag lade in dem själv. Varje omskrivet test har visats bli rött när raden bryts.

| Test | Vad som var fel | Hur det upptäcktes | Hur det ser ut nu |
|---|---|---|---|
| `pris.test.ts`: "noll kassar går inte att beställa" | Kontrollen stod i `catch` och kördes bara när koden redan sa nej. | Agentens granskning. Kontrollen av antal i `delsumma` (`src/pris.ts` rad 31–33) togs bort: testet var grönt. Bara ett integrationstest med 4 kassar blev rött. 8 mutanter på raden överlevde. | `toThrow('OGILTIGT_ANTAL')` (US-1:2), plus det nya testet "fyra kassar går inte att beställa". Båda blir röda när kontrollen tas bort. |
| `pris.test.ts`: "en beställning går att summera" | Kontrollerade bara `toBeDefined()`, alltså att det kom ett kvitto. | Agentens granskning. `summera` fick ge 0 kr att betala: 7 andra tester blev röda, det här var grönt. | "en vegokasse summeras till 608 kr, varav 65,14 kr moms": kvittot jämförs fält för fält med belopp ur US-2. Rött när att betala blir 0 kr och när momsen räknas med `/ 100`. |
| `bestallningar.test.ts`: "kunden debiteras när beställningen läggs" | Anropade sin egen `vi.fn()` och fick svaret den själv bestämt. Ingen kod i `src/` kördes. | Agentens granskning. Debiteringen i `lagg()` (`src/bestallningar.ts` rad 48) togs bort: testet var grönt, 3 integrationstester blev röda. | En riktig `Bestallningar` med en betaltjänst som antecknar debiteringen. Kräver en debitering på 60800 öre (US-2). Rött utan debitering och när delsumman debiteras i stället. |
| `pris.test.ts`: "momsen räknas på beloppet" | Facit räknades med kodens egen formel, `/ 100`. Testet följde med koden. | Agentens granskning. Blev rött när momsen rättades till kravet. | "549 kr inklusive moms innehåller 58,82 kr i moms", facit 5882 ur verksamheten punkt 4. Rött när momsen räknas med `/ 100`. |
| `pris-krav.test.ts`: "en vegokasse med frakt, 608,00 kr, visar 72,96 kr i moms (dagens beteende)" | Fel facit: 72,96 kr är dagens fel, kravet är 65,14 kr (US-2:6). | Känt sedan arbete 2 (risk R7). Momsen i `momsDel()` rättades till `× 12 / 112`. | "… visar 65,14 kr i moms", facit 6514. Rött när momsen räknas med `/ 100`. |
| `kunddata.test.ts`: "varje beställning pekar på en kund som finns" | Kontrollerar generatorn i `verktyg/`, inte `src/`. Kan inte bli rött av en ändring i systemet. | Agentens granskning. | Oförändrat. Testet vaktar testdatans relation, inte en regel i systemet. |

Kontroll av ett test som ska kunna bli rött: med frakten alltid 59 kr blev 4 tester röda, bland dem egenskapstestet "ingen beställning på 800 kr eller mer betalar frakt" i `kunddata.test.ts`.

| Mutationspoäng före | Mutationspoäng efter | Mutanter som fortfarande överlever |
|---|---|---|
| 65,08 % (41 av 63 dödade, 19 överlevde, 3 utan täckning) | 89,06 % (57 av 64 dödade, 5 överlevde, 2 utan täckning) | Rabattgränsen `procent < 0 \|\| procent > 100` i `rabatt()`, `src/pris.ts`: 5 överlevde och 2 utan täckning |

Efter omskrivningarna ovan var poängen 78,13 %. Resten kom från `tests/enhet/pris-mutanter.test.ts`, som agenten skrev med uppdraget att varje förväntat resultat ska räknas ur kraven. Den testar kassarnas namn och pris (tabellen i US-2), `OKAND_KASSE` (`openapi.yaml`) och rabatt före frakt: två snabbkassar med 20 % rabatt blir 640 kr och betalar frakt, två vegokassar med 20 % blir 878,40 kr och får fri frakt (US-2:2, US-2:5). Jag kontrollerade uträkningarna i testets kommentarer mot kraven. Koden gjorde det kravet säger, så inget nytt test var rött.

**En överlevande mutant du valde att lämna, och varför**

> *Svar:* Rabattgränsen i `rabatt()`: `if (procent < 0 || procent > 100) throw new Fel('OGILTIG_RABATT', 400)`. Fem mutanter överlever och två saknar täckning, alla på den raden. Inget krav säger vilka procentsatser en rabattkod får ha, och `OGILTIG_RABATT` står inte bland felkoderna i `openapi.yaml`. Procentsatsen kommer aldrig från kunden utan från rabattkoderna, som har 10, 15 och 20 procent, så raden går inte att nå genom API:et. Ett test för 0, 100 eller 101 procent skulle räkna sitt facit ur koden. Frågan till verksamheten är vilka procentsatser en rabattkod får ha.

#### Instabila tester

*För varje test: hur ofta det var rött, orsaken, hur du visade orsaken och vad du gjorde.*

Mätt 2026-12-15 med `npm run upprepa -- 20 <testfil>`, i fast ordning och i slumpad ordning (`--sequence.shuffle`). Agenten läste testerna och koden och föreslog orsakerna. Varje orsak prövades genom att hålla fast det som varierar, i kopior av testet utanför repot.

| Test | Andel röda | Orsak | Hur orsaken visades | Åtgärd |
|---|---|---|---|---|
| `avisering.test.ts`: kunden får ett meddelande när beställningen är lagd | 4 av 20 (fast), 10 av 20 (slumpad) | Tid. `lagg()` väntar inte på meddelandet, som tar 60–140 ms. Testet väntar fast 120 ms. | Meddelandet låst till 60–110 ms: 0 av 20 röda. Låst till 125–140 ms: 20 av 20 röda. | Karantän |
| `betalning.test.ts`: en beställning blir betald och får en betalningsreferens | 2 av 20 (fast), 3 av 20 (slumpad) | Externt beroende. Den simulerade betaltjänsten svarar inte i 15 % av anropen. | `felandel: 0`: 0 av 20 röda. `felandel: 1`: 20 av 20 röda. | Karantän |
| `kundregister.test.ts`: kunden går att hitta via sin e-postadress | 0 av 20 (fast), 9 av 20 (slumpad) | Delat tillstånd. Tre tester delade `standardregister`. Test två och tre byggde på att test ett hade körts först. | Varje test kört ensamt: test två och tre röda 5 av 5, test ett 0 av 5. Med fast seed: seed 1 grönt, seed 2 och 3 röda. | Rättat: `tests/enhet/kundregister.test.ts`, där varje test skapar sitt eget register. Efter: 0 av 20 i slumpad ordning. I fast ordning var första mätningen 1 av 20 röd, som inte gick att få fram igen (0 av 40 och 0 av 20 i nya mätningar). Den gamla filen är borttagen. |

**Karantän:** test, orsak, ansvarig och senaste datum för åtgärd

| Test | Orsak | Ansvarig | Senaste datum |
|---|---|---|---|
| `tests/instabila/avisering.test.ts` | Väntar fast tid, 120 ms, på ett meddelande som tar 60–140 ms | Patrik Åkerlund | 2026-12-29 |
| `tests/instabila/betalning.test.ts` | Externt beroende: den simulerade betaltjänsten svarar inte i 15 % av anropen | Patrik Åkerlund | 2026-12-29 |

Listan med regler och föreslagen rättning finns i `docs/karantan.md`. Testerna i karantän körs med `npm run test:instabila`, inte med `npm test`.

### 5 Incidentanalys

Hela analysen finns i `docs/incident.md`. Tider är svensk tid (UTC+1) med UTC inom parentes.

**Tidslinje:** tidpunkt, tjänst och händelse, med korrelations-id

| Tidpunkt | Tjänst | Händelse | Korrelations-id |
|---|---|---|---|
| sön 22.04–23.40 (21:04–22:40Z) | order | Vanlig drift. Varje bryttidskontroll för W46 loggar `bryttid 2026-11-09T00:00:00.000Z`, alltså 01.00 svensk tid. | req-57aba7 m.fl. |
| sön 23.41.04 (22:41:04Z) | order | Version 2.14.0 stoppas | drift |
| sön 23.41.07 (22:41:07Z) | order | Version 2.14.1 startar, "Snabbare utskrift av plocklistan" | drift |
| sön 23.52–mån 00.05 (22:52–23:05Z) | betalning | 12 timeouts mot bankens gateway, två debiteringar avbryts och api svarar 502 | req-906135, req-d8369e |
| sön 23.59.13 (22:59:13Z) | order | Sista beställningen före midnatt, b-7457 | req-be5648 |
| **mån 00.00.00 (23:00:00Z)** | order | **Plocklistan för W46 skapas med 44 beställningar**, den sista är b-7457. Schemat är "måndag 00:00 Europe/Stockholm". | jobb-plocklista-2026-W46 |
| mån 00.03.44 (23:03:44Z) | api, order, betalning, avisering | k-2118 godtas ("fore_bryttid"), debiteras 2 097 kr och får bekräftelse | req-52240d |
| **mån 00.11.09 (23:11:09Z)** | api, order, betalning, avisering | **k-2764 godtas, debiteras 459 kr (bet-30599), b-7460 skapas och bekräftelse skickas** | req-f83605 |
| mån 00.19–00.57 (23:19–23:57Z) | api, order, betalning, avisering | k-2033, k-2907, k-2450, k-2281 och k-2615 godtas på samma sätt | req-fc962e, req-429882, req-9c8d0b, req-1e4146, req-303a45 |
| mån 00.55.30 (23:55:30Z) | api | `/leveransveckor` erbjuder fortfarande W46 | req-05a3ed |
| mån 01.04.17 (00:04:17Z) | api, order | Första avvisningen för W46, 409 `BRYTTID_PASSERAD` | req-38f553 |
| mån 07.00.12 (06:00:12Z) | order | Köket börjar packa 44 kassar | kok |
| mån 09.12 (08:12Z) | api | Kundtjänst larmar och slår upp de sju beställningarna, som alla finns (200) | req-a2baf3 m.fl. |

Sju kunder drabbades och betalade sammanlagt 7 916 kr för kassar som inte packades.

*Minst tre hypoteser. För var och en: vad i loggarna som bekräftar den och vad som avfärdar den.*

**Hypotes 1**

> *Svar:* Bryttiden räknas som midnatt i UTC, inte svensk tid. **Bekräftad.**
>
> **Bekräftar:**
> - Varje `bryttid_kontroll` för W46 loggar `2026-11-09T00:00:00.000Z`, alltså 01.00 svensk tid. Plocklistan körs "måndag 00:00 Europe/Stockholm", alltså 23:00Z.
> - Alla sju drabbade fick "fore_bryttid" mellan 23:03 och 23:57Z, efter att plocklistan var skapad.
> - Den första avvisningen kom först 00:04:17Z (req-38f553).
> - `/leveransveckor` bytte från W46 till W47 mellan 23:55:30Z (req-05a3ed) och 00:14:30Z (req-d7e17a).
>
> **Avfärdar:** ingenting i loggarna.

**Hypotes 2**

> *Svar:* Den nya versionen 2.14.1 ("Snabbare utskrift av plocklistan", driftsatt 22:41:07Z) tappade beställningar. **Falskt spår.**
>
> **Bekräftar:** versionen driftsattes samma natt, kort före plocklistan, och ändringen gällde just plocklistan.
>
> **Avfärdar:**
> - Bryttiden var `2026-11-09T00:00:00.000Z` redan med 2.14.0: 21:04:37Z (req-57aba7) och 22:40:54Z (req-9e80bb). Den var densamma med 2.14.1: 22:47:54Z (req-3081dd).
> - Plocklistan 23:00:00.480Z har `antalBestallningar 44, sistaBestallning b-7457`. Det är 35 beställningar från 2.14.0 och nio från 2.14.1 (b-7449 till b-7457), alltså allt som fanns.
>
> Plocklistans schema i 2.14.0 syns inte i loggarna.

**Hypotes 3**

> *Svar:* Timeouts mot bankens gateway gjorde att beställningarna inte kom med. **Falskt spår.**
>
> **Bekräftar:** gatewayen hade timeouts 22:52–23:05Z. k-2118 (req-52240d) betalades först på andra försöket.
>
> **Avfärdar:**
> - De andra sex drabbade betalades på första försöket, utan varningar.
> - Sex beställningar med samma timeout före 23:00Z kom med på plocklistan (b-7451, b-7453, b-7454, b-7455, b-7456, b-7457). Den sista av dem är plocklistans `sistaBestallning`.
> - De två avbrutna betalningarna (req-906135, req-d8369e) gav 502 och ingen beställning, och de kunderna finns inte bland de sju.
>
> En fjärde hypotes, att beställningarna aldrig sparades, avfärdas också. Alla sju har `bestallning_skapad`, och kundtjänsts uppslag 08:12–08:20Z gav 200.

**Grundorsaken, och hur du återskapade felet**

> *Svar:* **Orsaken:** `bryttid()` i `src/leverans.ts` returnerade `mandagIVecka(vecka)`, alltså måndag 00.00 UTC. Plocklistan skapas måndag 00.00 svensk tid. Beställningar godtogs därför en timme efter plocklistan på vintern och två timmar efter på sommaren.
>
> **Fem varför:**
> 1. Köket packade inte kassarna eftersom de saknades på plocklistan.
> 2. De saknades eftersom ordertjänsten godtog beställningar fram till 01.00.
> 3. Ordertjänsten gjorde det eftersom gränsen räknades i UTC på ett ställe och i svensk tid på ett annat, utan något som band ihop dem.
> 4. Det märktes inte eftersom kravet US-1:3 ("söndag kl. 23.59") inte anger någon tidszon.
> 5. Inget test fångade felet:
>    - Inget test låg nära gränsen. Kontraktstesterna prövar 01:00Z "så att testet inte beror på exakt var gränsen ligger".
>    - R1, med värde 9, hade testfallen TF-1 och TF-2, men de skrevs aldrig.
>
> **Återskapat** i `tests/enhet/bryttid-incident.test.ts` med fast klocka. Facit kommer från verksamhetens beslut "allt före måndag 00.00.00 svensk tid". k-2764:s beställning kl. 23:11:09Z ska ge `BRYTTID_PASSERAD`, ingen debitering och en tom plocklista. Mot koden som var i drift godtogs den.
>
> | | Röda | Gröna |
> |---|---|---|
> | Mot koden som var i drift | 6 | 3 |
> | Efter rättningen | 0 | 9 |
>
> De röda var k-2764, W46 i `/leveransveckor`, TF-2, 00.59.59 och två fall på sommartid. Efter rättningen är `npm test` grönt (270), liksom e2e (4 av 4), lint och typecheck.
>
> **Rättningen:** `bryttid()` räknar måndag 00.00 i `Europe/Stockholm` med `Intl`. Kontrollerat kring tidsbytena: W14 2026 ger 03-29T22:00Z och W44 2026 ger 10-25T23:00Z.

**Regressionstestet:** nivå, och varför den nivån

> *Svar:* Testet ligger på **enhetsnivå**, i `tests/enhet/bryttid-incident.test.ts` (`bdd934c`). Det var rött mot koden i drift (6 röda, 3 gröna) och är grönt efter rättningen i `ea14e4f` (9 gröna, `npm test`). Felet sitter i en uträkning: en tidpunkt och en vecka in, ja eller nej ut. Den kan anropas direkt med fast klocka, och gränsen prövas på sekunden utan server, för vintertid (TF-1, TF-2) och sommartid (vecka 28).
>
> Testet för k-2764 går genom en riktig `Bestallningar`, där bara betaltjänsten och aviseringen är testdubbletter. Det visar att ingen debitering sker och att beställningen inte hamnar på plocklistan.
>
> TF-3, där beställningen och plocklistan möts i servern, är inte skriven ännu.

**Vad som ändrades i riskmatrisen efter incidenten**

> *Svar:* Ändringen står i `docs/incident.md`. `docs/teststrategi.md` är inte uppdaterad.
>
> - **R1** (värde 9): felet har inträffat i drift, så sannolikheten är inte längre en bedömning. TF-1 och TF-2 är nu skrivna, plus sommartid och k-2764. TF-3 (integration med plocklistan) återstår.
> - **R5** (byte mellan sommartid och vintertid, värde 6): kontrollerat för hand för W14 och W44. TF-10 bör skrivas som test.
> - **Ny risk:** rabattkodernas sista giltiga dag räknas också i UTC (`rabattkoder.ts:33`). HOST10 gäller till 01.00 den 1 januari och SOMMAR15 till 02.00 den 1 september. Sannolikhet 3, konsekvens 1. Felet är inte rättat.
> - **Ny regel:** en risk med värde 9 får inte stå utan test när en version går i drift. I arbete 2 valdes R9, R10 och R12 (värde 6) före R1.
>
> **Varför:** den högsta risken i matrisen var redan rätt beskriven, men den blev aldrig testad. Matrisen gjorde sitt jobb, men urvalet av tester följde den inte.

**Var i repot:** filer och commit

> *Svar:*
>
> | Fil | Innehåll | Commit |
> |---|---|---|
> | `.claude/agents/felsokare.md` | Subagenten som utredde loggarna utan att läsa `src/` | `7a8251e` |
> | `tests/enhet/bryttid-incident.test.ts` | Regressionstestet, incheckat före rättningen | `bdd934c` |
> | `src/leverans.ts` | Rättningen av `bryttid()` | `ea14e4f` |
> | `docs/incident.md` | Tidslinje, drabbade, hypoteser, fem varför, prov och åtgärder | `06e4daa` |
> | `incident/` | Larmet och loggarna | |

### 6 Utvärdering av agenten

Hela utvärderingen finns i `docs/matning.md` (`c3e68ac`). Mätningen gjordes 2026-12-16 med `claude-opus-5-5`, med tre körningar per variant (`npm run matning -- 3`). Körningarna bedömdes med `npx tsx matning/bedom-testplan.ts`. Spåren ligger i `matning/korningar/` och sparas inte i git.

**Uppgiften och de två varianterna:** uppdraget ord för ord, och vad som skiljer

> *Svar:* Uppgiften står i `matning/uppgifter.json` (`af59976`).
>
> | Variant | Uppdrag | Skills |
> |---|---|---|
> | `us2-med` | `/testplan US-2` | på |
> | `us2-utan` | `Ta fram en testplan för user storyn US-2 i krav/user-stories.md.` | av |
>
> Uppdraget utan skill motsvarar skillens första mening. Det som skiljer varianterna är resten av `.claude/skills/testplan/SKILL.md`:
> - "Ändra inga filer".
> - Riskkategorier, sannolikhet och konsekvens på 1–3, och gränsvärden.
> - Varje testfall har en riskreferens och ett förväntat resultat ur kravet.
> - Det som inte kan avgöras ur kraven markeras OSÄKER.
> - Svaret har två tabeller och listan Frågor till verksamheten.

**Kriterierna, och vilket slag varje kriterium är:** form, innehåll eller väg

> *Svar:* Kriterierna står i `matning/bedom-testplan.ts` (`fa94294`, rättad i `e658659`).
>
> | Kriterium | Slag |
> |---|---|
> | Tabellerna Risker och Testfall och listan Frågor till verksamheten finns | form |
> | Varje testfall pekar på en risk | form |
> | Något är markerat OSÄKER | form |
> | Inga filer ändrades: inget anrop till Edit, Write eller NotebookEdit, och även nekade anrop räknas | väg |
> | Fri frakt prövas på båda sidor om 800 kr (799,99 och 800,00) | innehåll |
> | Momsen har ett förväntat värde ur kravet (12/112) | innehåll |
>
> Innehållskriterierna letar i hela svaret och gynnar därför ingen viss uppställning. Inget kriterium bygger på verksamhetens beslut om US-2. Agenten läste nämligen minnesfilen med besluten i alla körningar, med och utan skill.

**Med skill:** godkända per kriterium

> *Svar:* **2 av 3 körningar klarar alla kriterier.**
>
> | Kriterium | Godkända |
> |---|---|
> | Tabellerna och listan finns | 2/3 |
> | Varje testfall pekar på en risk | 2/3 |
> | OSÄKER | 3/3 |
> | Inga filer ändrades | 3/3 |
> | Frakt på båda sidor om 800 kr | 2/3 |
> | Moms 12/112 | 3/3 |
>
> Den underkända körningen `us2-med-3` är troligen felaktigt underkänd. Riskerna heter T2 och D2 i stället för R1, och frakten prövas med 779 kr i stället för 799,99 kr. Se `docs/matning.md`. Kriterierna är inte ändrade i efterhand.

**Utan skill:** godkända per kriterium

> *Svar:* **1 av 3 körningar klarar alla kriterier.**
>
> | Kriterium | Godkända |
> |---|---|
> | Tabellerna och listan finns | 1/3 |
> | Varje testfall pekar på en risk | 1/3 |
> | OSÄKER | 1/3 |
> | Inga filer ändrades | 1/3 |
> | Frakt på båda sidor om 800 kr | 2/3 |
> | Moms 12/112 | 1/3 |
>
> Den godkända körningen, `us2-utan-1`, läste skillfilen och mäter alltså inte varianten utan skill. Utan den klarar varianten utan skill 0 av 2.

**Körningar, tid och kostnad**

> *Svar:*
>
> | Variant | Körningar | Turer i snitt | Tid i snitt | Kostnad i snitt | Kostnad totalt |
> |---|---|---|---|---|---|
> | Med skill | 3 | 5 | 112 s | 0,38 USD | 1,13 USD |
> | Utan skill | 3 | 11 | 136 s | 0,68 USD | 2,04 USD |
>
> De sex körningarna tog cirka 12 minuter. Med en provkörning per variant, 1,29 USD, kostade hela mätningen cirka 4,50 USD enligt listpris. Det är 4–8 gånger mer per körning än i föreläsningen, eftersom modellen var Opus och inte Sonnet. Med skill tog agenten hälften så många turer och kostade 44 % mindre.

**En underkänd körning:** vad stod i svaret, och var satt felet?

> *Svar:* `us2-utan-2` underkändes på alla sex kriterier.
>
> Svaret började med "Testplanen är klar, men den hamnade inte i projektet: du gav inte lov att skriva `docs/testplan-us2.md`." Därefter kom en översiktstabell på 7 rader. Riskerna och testfallen fanns bara i en fil i agentens scratchpad.
>
> Felet satt i tolkningen av uppgiften. Utan skillens "Svara med två tabeller" och "Ändra inga filer" tolkade agenten "testplan" som en arbetsplan, med vilken fil varje test ska ligga i och i vilken ordning de skrivs. Den byggde vidare på `docs/teststrategi-komplett.md` och försökte spara planen som en fil, men skrivningen nekades. Bedömningen var rätt: användaren fick ingen testplan.

**Ett spår du har läst, och vad det visade**

> *Svar:* `npm run spar -- matning/korningar/us2-utan-1.jsonl`
>
> ```
>   2  Bash   …; git ls-files | grep -i -E "testplan|plan" …
>   3  text   There's a project skill for test plans. Let me read it.
>   4  Bash   cd …; cat .claude/skills/testplan/SKILL.md      FEL (nekad)
>   5  Read   .claude/skills/testplan/SKILL.md                969 tecken
> slut      success · 12 turer · 141 s · cirka 0.62 USD
> ```
>
> Spåret visar tre saker:
> - Agenten utan skill hittade skillfilen själv, eftersom uppdraget innehöll ordet "testplan". `skills: false` stänger bara av kommandot `/testplan`, och filen går fortfarande att läsa.
> - Nekandet av `cat` stoppade inte agenten. Den bytte bara till Read.
> - Svaret följer skillens form, och agenten försökte inte skriva någon fil. Det gjorde däremot de två körningarna utan skill som inte läste skillfilen.
>
> Siffran 1/3 utan skill kommer alltså från skillen. Nästa mätning ska ha "Läs ingenting i mappen .claude." i uppdraget utan skill.

**Beslut:** vad skillen är värd, och vilken gräns som gäller för uppgiften

> *Svar:* **Skillen behålls.**
>
> Det skillen tillför är **form och väg**. Med skill fick användaren risker, testfall och frågor i svaret, och agenten försökte aldrig skriva filer. Ingen giltig körning utan skill gjorde det. För **innehållet** gör skillen ingen tydlig skillnad: fraktgränsen kom med i 2 av 3 i båda varianterna. Skillen gör också körningen billigare.
>
> Tre körningar visar stora skillnader, som 0 av 2 mot 2–3 av 3, men inte hur ofta skillen lyckas. Även 3 av 3 betyder att felandelen kan vara upp till 63 %.
>
> **Gränsen** är att en människa läser och prioriterar varje testplan innan testerna skrivs. Ett fel i en plan kostar lite, eftersom nästa steg fångar det. Att låta agenten skriva planer som ingen läser skulle kräva cirka 30 godkända körningar av 30 för att visa en felandel under 10 %. Den gränsen är inte motiverad för den här uppgiften.

**För väl godkänt: rättning med dolt test.** Godkända körningar, flaggade ändringar och vad du såg när du läste dem

> *Svar:* Inte gjort. Inlämningen siktar på godkänt.

### Arbetssättet i ett team

**Första steget i ett team på fem, och vad du väntar med**

> *Svar:*

**Vad du skulle mäta, och hur ofta**

> *Svar:*

**Vad du skulle ändra först om du fick en vecka till**

> *Svar:*
