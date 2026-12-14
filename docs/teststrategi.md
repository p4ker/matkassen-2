# Teststrategi för Matkassen (förenklad)

20 risker från de fyra user storyna och 30 testfall som täcker de 16 viktigaste av dem.
Riskerna blandar det som agenten hittade i kraven, kontraktet och koden med det som kommer
från det verksamheten vet ([krav-verksamheten.md](krav-verksamheten.md)).

Källor: `krav/user-stories.md`, `openapi.yaml`, det verksamheten vet (punkt 1–8) och beslut
om öppna frågor 2026-12-13.

S = sannolikhet 1–3, K = konsekvens 1–3, Värde = S × K. Riskerna är sorterade efter värde.
Kolumnen "Från" anger om risken kommer från verksamheten eller om agenten hittade den.

## Risker

| Id | Risk | S | K | Värde | Källa | Från |
|----|------|---|---|-------|-------|------|
| R1 | Beställningar tas emot efter bryttiden, eftersom koden räknar den i UTC. Kunden betalar men får ingen kasse, eftersom beställningen inte finns på plocklistan. | 3 | 3 | 9 | US-1:3, verksamheten punkt 1 och 8 | Verksamheten |
| R2 | Betalda beställningar försvinner när servern startas om och kommer inte med på plocklistan | 3 | 3 | 9 | Verksamheten punkt 1 | Verksamheten |
| R3 | Vem som helst kan hämta en kunds uppgifter, även allergier, eftersom `GET /kunder/{id}` saknar inloggning och kundnumren går i följd | 3 | 3 | 9 | Kontraktet, US-3:5 | Agenten |
| R4 | Vem som helst kan avboka en annan kunds beställning, eftersom ingen inloggning krävs och beställnings-id:n går i följd | 3 | 3 | 9 | Kontraktet, US-4:1 | Agenten |
| R5 | Bryttiden blir fel de veckor då Sverige byter mellan sommartid och vintertid | 2 | 3 | 6 | US-1:3, verksamheten punkt 1 | Verksamheten |
| R6 | Kunden debiteras två gånger, till exempel när hen försöker igen efter ett långsamt svar | 2 | 3 | 6 | Verksamheten punkt 7 | Verksamheten |
| R7 | Momsen på kvittot är fel för alla kunder, eftersom koden räknar 12 % av beloppet i stället för beloppet × 12 / 112 | 3 | 2 | 6 | US-2:6, verksamheten punkt 4 | Verksamheten |
| R8 | Två snabbkassar för exakt 800 kr får 59 kr i frakt, och kunden betalar för mycket | 3 | 2 | 6 | US-2:5, verksamheten punkt 5 | Verksamheten |
| R9 | Postnummer med mellanslag, som `114 55`, avvisas, och kunden kan inte registrera sig | 3 | 2 | 6 | US-3:2, verksamheten punkt 2 | Verksamheten |
| R10 | Etiketten kraschar för namn med ett ord och visar fel efternamn för "von Essen". Felet märks först vid packningen. | 3 | 2 | 6 | US-3:6, verksamheten punkt 3 | Verksamheten |
| R11 | Allergier hamnar i loggar, i meddelanden eller på etiketten | 2 | 3 | 6 | US-3:5, verksamheten punkt 6 | Verksamheten |
| R12 | Gränsen för leveransområdet (10–19) blir fel, så kunder tas emot eller avvisas felaktigt | 2 | 3 | 6 | US-3:3 | Agenten |
| R13 | `EPOST_FINNS` svarar 400 i stället för 409, och en klient som följer kontraktet visar fel meddelande | 3 | 2 | 6 | US-3:4, kontraktet | Agenten |
| R14 | Två samtidiga avbokningar, till exempel ett dubbelklick, ger två återbetalningar | 2 | 3 | 6 | US-4:3 | Agenten |
| R15 | Aviseringstjänsten misslyckas och servern stannar för alla kunder | 2 | 3 | 6 | US-1:1 | Agenten |
| R16 | VALKOMMEN20 används flera gånger, till exempel vid samtidiga beställningar | 2 | 2 | 4 | US-2:3 | Agenten |
| R17 | Servern blir långsam under toppen på söndagskvällen, och beställningar hinner inte bli klara före bryttiden | 2 | 2 | 4 | Verksamheten punkt 8 | Verksamheten |
| R18 | Kunden får fel felkod när flera fel finns samtidigt | 2 | 1 | 2 | US-1:2–5 | Agenten |
| R19 | En rabattkod skriven med små bokstäver eller mellanslag avvisas | 2 | 1 | 2 | US-2:2 | Agenten |
| R20 | Kunden vill avboka en av flera kassar, men det går bara att avboka hela beställningen | 2 | 1 | 2 | US-4:1 | Agenten |

## Gränsvärden

| Regel | Krav | Gränsvärden |
|-------|------|-------------|
| Bryttid | US-1:3, verksamheten punkt 1 | Söndag 23.59.59 svensk tid godtas, måndag 00.00.00 avvisas. Gäller både vintertid (UTC+1) och sommartid (UTC+2). |
| Fri frakt | US-2:5, verksamheten punkt 5 | 799,99 kr ger frakt, 800,00 kr ger fri frakt |
| Leveransområde | US-3:3 | Postnummer `09999` och `20000` avvisas, `10000` och `19999` godtas |
| Postnummer | US-3:2, verksamheten punkt 2 | 5 siffror godtas, även med ett mellanslag (`114 55`). 4 och 6 siffror avvisas. |

## Testfall

Tider anges i UTC, med svensk tid inom parentes. Om inget annat anges är klockan onsdag
4 nov 2026, kunden är registrerad och inloggad, och beställningen gäller `2026-W46`.
Beloppen är uträknade ur kraven, oberoende av koden. **Gräns** markerar ett gränsvärde.

| Id | Risk | Nivå | Skäl | Indata | Förväntat resultat |
|----|------|------|------|--------|--------------------|
| TF-1 | R1 | enhet | Tidsregeln är en funktion. Testet bestämmer tidpunkten på sekunden. | **Gräns.** Beställ sön 8 nov 22:59:59 (23.59.59) | Beställningen godtas |
| TF-2 | R1 | enhet | Samma funktion, sekunden efter gränsen. Ett anrop på några millisekunder. | **Gräns.** Beställ sön 8 nov 23:00:00 (mån 00.00.00) | `BRYTTID_PASSERAD`. Ingen debitering. |
| TF-3 | R1 | integration | Felet syns först när beställningen och plocklistan möts i servern. | Beställningar före och efter bryttiden, läs sedan plocklistan | Plocklistan har alla beställningar som fick 201, och inga andra |
| TF-4 | R2 | integration | Felet uppstår mellan servern och lagringen. Det syns bara när servern startas om. | Beställ, starta om servern, läs plocklistan | Beställningen finns kvar och står på plocklistan |
| TF-5 | R3 | integration | Åtkomst kontrolleras i API:et. Det syns först genom ett anrop. | Inloggad som en annan kund, `GET /kunder/{id}` | Åtkomst nekas, och svaret innehåller inga allergier |
| TF-6 | R3 | integration | Samma kontroll som TF-5, från andra hållet. Visar att rätt kund inte nekas. | Inloggad som kunden, `GET /kunder/{id}` för det egna kundnumret | 200 med kundens uppgifter, även allergierna |
| TF-7 | R4 | integration | Felet uppstår mellan inloggningen och avbokningen. Det syns först genom ett anrop. | Inloggad som kund A, avboka kund B:s beställning | `BESTALLNING_SAKNAS` (404). Kund B:s beställning är fortfarande `BETALD`. |
| TF-8 | R4 | integration | Att anropet nekas utan inloggning syns bara genom API:et. | Avboka utan inloggning | Åtkomst nekas. Ingen återbetalning. |
| TF-9 | R5 | enhet | Tidsregeln är en funktion. Sommartid går att testa med en tidpunkt som testet bestämmer. | **Gräns.** Sommarvecka `2026-W27`, beställ sön 28 juni 21:59:59 (23.59.59), sedan 22:00:00 (mån 00.00) | Först godtas beställningen, sedan `BRYTTID_PASSERAD` |
| TF-10 | R5 | enhet | Samma funktion, natten då tiden ställs om. Behöver ingen server. | **Gräns.** `2026-W44`, beställ sön 25 okt 22:58 (23.58), sedan 23:00 (mån 00.00). Vintertiden börjar samma dygn. | Först godtas beställningen, sedan `BRYTTID_PASSERAD` |
| TF-11 | R6 | integration | Felet uppstår mellan klientens nyckel, betalningen och sparandet. | Samma beställning skickas två gånger med samma `Idempotency-Key` | Samma svar och samma beställnings-id båda gångerna. Kunden debiteras en gång. |
| TF-12 | R6 | integration | Felet uppstår mellan betaltjänsten och sparandet. Kräver en stubbe för betaltjänsten. | Betaltjänsten debiterar, men svaret kommer aldrig fram | Beställningen skapas med status `BETALD`. Kunden debiteras en gång. |
| TF-13 | R7 | enhet | Felet sitter i en uträkning. Den går att anropa direkt. | Moms för beloppet 112,00 kr | 12,00 kr |
| TF-14 | R7 | enhet | En uträkning av pris, frakt och moms. Ett anrop till en funktion. | 1 vegokasse | Att betala 608,00 kr (549 + 59 i frakt), moms 65,14 kr |
| TF-15 | R8 | enhet | En gräns i en funktion. Två gränsvärden på några millisekunder. | **Gräns.** Frakt för 799,99 kr och 800,00 kr | 59 kr och 0 kr |
| TF-16 | R8 | integration | Visar att API:et debiterar det belopp som funktionen räknar ut, mellan priset och betalningen. | 2 snabbkassar, ingen rabattkod | Kunden debiteras 80000 öre (800 kr, fri frakt) |
| TF-17 | R9 | enhet | Valideringen är en funktion. Indata in, sparat värde ut. | Postnummer `114 55` | Kunden skapas, och postnumret sparas som `11455` |
| TF-18 | R9 | enhet | Gränsvärden i samma validering. Två anrop. | **Gräns.** Postnummer `1145` och `114555` | `OGILTIGT_POSTNUMMER` |
| TF-19 | R10 | enhet | Etiketten byggs av en funktion. Ett namn in, en rad text ut. | Namn `Madonna`, postnummer `11455`, etikett | `MADONNA, 11455` |
| TF-20 | R10 | enhet | Samma funktion med ett namn i flera delar. | Namn `Anna von Essen`, postnummer `11455`, etikett | `A. VON ESSEN, 11455` |
| TF-21 | R11 | enhet | Samma funktion. Visar att allergierna inte följer med ut. | Kund med allergier `["nötter"]`, etikett | Etiketten innehåller inga allergier |
| TF-22 | R11 | integration | Loggen skrivs av servern. Det syns bara när hela registreringen körs. | Registrera kund med allergier `["nötter"]`, läs loggen | Loggen innehåller inte `nötter` |
| TF-23 | R12 | enhet | En gräns i valideringen. Två gränsvärden på några millisekunder. | **Gräns.** Postnummer `09999` och `20000` | `UTANFOR_LEVERANSOMRADE` |
| TF-24 | R12 | enhet | Samma gräns från andra hållet. Två anrop till en funktion. | **Gräns.** Postnummer `10000` och `19999` | Kunden skapas |
| TF-25 | R13 | integration | Statuskoden 409 sätts i API:et. Det syns först genom ett anrop. | Registrera `anna@example.com` två gånger | Andra gången: `EPOST_FINNS` med status 409 |
| TF-26 | R14 | integration | Felet uppstår när två anrop möts samtidigt i servern och betaltjänsten. | Två avbokningar av samma beställning samtidigt | Båda får 200 med status `AVBOKAD`. Beloppet återbetalas en gång, och kunden får ett meddelande. |
| TF-27 | R14 | enhet | Regeln för en redan avbokad beställning går att anropa direkt med en stubbe för betaltjänsten. | Avboka en redan avbokad beställning | Status `AVBOKAD`. Ingen ny återbetalning och inget nytt meddelande. |
| TF-28 | R15 | integration | Felet uppstår mellan beställningen och aviseringstjänsten. Det syns i om servern svarar efteråt. | Aviseringstjänsten misslyckas tre gånger vid en beställning | Beställningen har status `BETALD`, och servern svarar fortfarande på nya anrop |
| TF-29 | R16 | integration | Regeln kräver en tidigare beställning och ska stoppa debiteringen. Det syns genom API:et. | VALKOMMEN20, kund med en tidigare betald beställning | `RABATTKOD_BARA_FORSTA` (400). Ingen debitering. |
| TF-30 | R16 | integration | Felet uppstår när två anrop möts samtidigt i servern. | En ny kund skickar två beställningar med VALKOMMEN20 samtidigt | Högst en av dem får rabatten. Den andra får `RABATTKOD_BARA_FORSTA`. |

## Det vi inte testar, och varför

- R17 Belastning söndag kväll (värde 4): testet kan inte köras förrän
  verksamheten har tagit fram siffran för den högsta toppen hittills.
- R18 Fel felkod när flera fel finns samtidigt (värde 2): kunden får ändå
  ett fel, rättar det och får nästa.
- R19 Rabattkod skriven med små bokstäver (värde 2): felet syns direkt, och
  kunden kan skriva koden igen.
- R20 Delvis avbokning (värde 2): beslutat att det inte ska gå, så det finns
  inget att testa.

## Frågor till verksamheten

Frågorna som gäller riskerna i urvalet, med beslutade svar från 2026-12-13.

- R1, R5: Gäller hela minuten 23.59 vid bryttiden? Svar: ja. Allt före måndag 00.00.00
  svensk tid godtas, samma tidpunkt som plocklistan skapas (verksamheten punkt 1).
- R2: Ska beställningarna finnas kvar när servern startas om? Svar: ja.
- R3: Får vem som helst hämta en kund med kundnummer? Svar: nej, kunden måste vara inloggad
  och ser bara sina egna uppgifter.
- R3, R11: Vem får se allergierna? Svar: bara packningen och kunden själv. De får aldrig
  finnas i loggar, testdata, meddelanden eller på etiketten (verksamheten punkt 6).
- R11: Hur länge sparas allergierna? Svar: så länge kunden finns registrerad i systemet.
- R4: Måste kunden vara inloggad för att avboka? Svar: ja, och hen kan bara avboka sina egna
  beställningar. En annan kunds beställning ger `BESTALLNING_SAKNAS` (404).
- R6: Hur undviker vi dubbel debitering? Svar: klienten skickar `Idempotency-Key`. Samma
  nyckel ger samma svar utan ny debitering. Om svaret uteblev frågar vi betaltjänsten med
  nyckeln (verksamheten punkt 7).
- R7: Hur avrundas exakt ett halvt öre? Svar: uppåt, så 73,725 kr blir 73,73 kr.
- R9: Ska postnummer med mellanslag godtas? Svar: ja, och de sparas utan mellanslag
  (verksamheten punkt 2).
- R10: Vad ska etiketten visa för namn med ett ord eller i flera delar? Svar: ett namn med
  ett ord skrivs helt med stora bokstäver. Annars skrivs det första ordets initial följd av
  alla övriga ord med stora bokstäver.
- R14: Hur undviker vi dubbel återbetalning? Svar: bara en avbokning per beställning får
  pågå åt gången. Betalningsreferensen skickas till betaltjänsten som nyckel, så att den
  bara återbetalar en gång. Om svaret uteblev frågar vi betaltjänsten med referensen
  (verksamheten punkt 7).
- R14: Vad får kunden för svar när en redan avbokad beställning avbokas? Svar: 200 med
  status `AVBOKAD`, samma svar som första gången, även efter bryttiden. Ingen ny
  återbetalning och inget nytt meddelande.
- R15: Vad händer när ett meddelande inte går fram? Svar: det skickas igen upp till 3 gånger.
  Misslyckas alla försök loggas det för kundtjänst. Beställningen påverkas inte, och servern
  får aldrig stanna.
- R16: Räknas en avbokad beställning som tidigare betald för VALKOMMEN20? Svar: nej.
- R3, R4: Vilka svar och felkoder gäller vid inloggning och nekad åtkomst? Svar: öppen fråga.
  Kontraktet beskriver ingen inloggning idag. Det påverkar TF-5 till TF-8.
