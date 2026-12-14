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
| Enhet | | |
| Integration | | |
| E2e | | |

**Ett enhetstest skrivet ur kravet:** vilket krav, och varifrån det förväntade värdet kommer

> *Svar:*

**Integrationstester ur kontraktet:** vad stämde inte mellan kontraktet och koden

> *Svar:*

**E2e-flödena du valde, och varför just de**

> *Svar:*

**Tester du flyttade till en lägre nivå eller tog bort, och varför**

> *Svar:*

**Hooks som grindar:** händelse, vad som körs, vad som stoppas

> *Svar:*

**Hooken mot ändring av tester:** hur du visat att den stoppar

> *Svar:*

**CI-flödet:** vad körs när, och en körning som stannat på rött

> *Svar:*

### 3 Syntetisk testdata

**Generatorn:** vilka fält, vilka fördelningar och vilka relationer som måste hålla

> *Svar:*

**Kantfallen, och varifrån de kommer**

> *Svar:*

**Seed, antal rader och andel kantfall**

> *Svar:*

**Fel som datan hittade:** rad i datan, vad som hände, vilket krav som bryts

> *Svar:*

#### Dataskyddsbedömning

**Vilka uppgifter systemet hanterar, och vilka som är känsliga**

> *Svar:*

**Varför syntetisk data, och vad du valde bort**

> *Svar:*

**Vem och vad som kommer åt testdatan**

> *Svar:*

**Hur länge den sparas, och hur den tas bort**

> *Svar:*

**Agentens behörighet:** regeln, och hur du visat att agenten inte kan läsa produktionsutdraget

> *Svar:*

### 4 Kan testerna fallera?

*För varje test som inte kunde fallera eller hade fel facit: testets namn, vad som var fel, hur du upptäckte det och hur det ser ut nu.*

| Test | Vad som var fel | Hur det upptäcktes | Hur det ser ut nu |
|---|---|---|---|
| | | | |

| Mutationspoäng före | Mutationspoäng efter | Mutanter som fortfarande överlever |
|---|---|---|
| | | |

**En överlevande mutant du valde att lämna, och varför**

> *Svar:*

#### Instabila tester

*För varje test: hur ofta det var rött, orsaken, hur du visade orsaken och vad du gjorde.*

| Test | Andel röda | Orsak | Hur orsaken visades | Åtgärd |
|---|---|---|---|---|
| | | | | |

**Karantän:** test, orsak, ansvarig och senaste datum för åtgärd

| Test | Orsak | Ansvarig | Senaste datum |
|---|---|---|---|
| | | | |

### 5 Incidentanalys

**Tidslinje:** tidpunkt, tjänst och händelse, med korrelations-id

| Tidpunkt | Tjänst | Händelse | Korrelations-id |
|---|---|---|---|
| | | | |

*Minst tre hypoteser. För var och en: vad i loggarna som bekräftar den och vad som avfärdar den.*

**Hypotes 1**

> *Svar:*

**Hypotes 2**

> *Svar:*

**Hypotes 3**

> *Svar:*

**Grundorsaken, och hur du återskapade felet**

> *Svar:*

**Regressionstestet:** nivå, och varför den nivån

> *Svar:*

**Vad som ändrades i riskmatrisen efter incidenten**

> *Svar:*

**Var i repot:** filer och commit

> *Svar:*

### 6 Utvärdering av agenten

**Uppgiften och de två varianterna:** uppdraget ord för ord, och vad som skiljer

> *Svar:*

**Kriterierna, och vilket slag varje kriterium är:** form, innehåll eller väg

> *Svar:*

**Med skill:** godkända per kriterium

> *Svar:*

**Utan skill:** godkända per kriterium

> *Svar:*

**Körningar, tid och kostnad**

> *Svar:*

**En underkänd körning:** vad stod i svaret, och var satt felet?

> *Svar:*

**Ett spår du har läst, och vad det visade**

> *Svar:*

**Beslut:** vad skillen är värd, och vilken gräns som gäller för uppgiften

> *Svar:*

**För väl godkänt: rättning med dolt test.** Godkända körningar, flaggade ändringar och vad du såg när du läste dem

> *Svar:*

### Arbetssättet i ett team

**Första steget i ett team på fem, och vad du väntar med**

> *Svar:*

**Vad du skulle mäta, och hur ofta**

> *Svar:*

**Vad du skulle ändra först om du fick en vecka till**

> *Svar:*
