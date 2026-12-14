# Teststrategi för Matkassen

Omfattning: US-1 Lägga en beställning, US-2 Pris, rabatt och frakt, US-3 Registrera kund
och US-4 Avboka en beställning.
Källor: `krav/user-stories.md`, `openapi.yaml`, det verksamheten vet (punkt 1–8)
och beslut om öppna frågor 2026-12-13.

S = sannolikhet 1–3, K = konsekvens 1–3, Värde = S × K. Riskerna är sorterade efter värde.
Id:n börjar med user storyns nummer: R1.x och TF-1.x hör till US-1, R2.x och TF-2.x till US-2,
R3.x och TF-3.x till US-3, R4.x och TF-4.x till US-4.

## Risker

### US-1 Lägga en beställning
| Id | Risk | S | K | Värde | Källa |
|----|------|---|---|-------|-------|
| R1.1 | Beställningar tas emot efter bryttiden, eftersom koden räknar den i UTC. Kunden betalar men får ingen kasse, eftersom beställningen inte finns på plocklistan. | 3 | 3 | 9 | US-1:3, verksamheten punkt 1 och 8 |
| R1.5 | Betalda beställningar försvinner när servern startas om och kommer inte med på plocklistan | 3 | 3 | 9 | Verksamheten punkt 1, beslut US-1 fråga 12 |
| R1.2 | Bryttiden blir fel de veckor då Sverige byter mellan sommartid och vintertid | 2 | 3 | 6 | US-1:3, verksamheten punkt 1 |
| R1.3 | Betaltjänsten svarar inte, och kunden väntar utan att få svar, eftersom koden saknar tidsgräns | 3 | 2 | 6 | US-1:4, verksamheten punkt 7, beslut US-1 fråga 3 |
| R1.4 | Kunden debiteras två gånger, till exempel när hen försöker igen efter ett långsamt svar | 2 | 3 | 6 | Verksamheten punkt 7, beslut US-1 fråga 4 |
| R1.6 | En beställning skickas före bryttiden, men betalningen blir klar efter att plocklistan har skapats. Kunden betalar men får ingen kasse. | 2 | 3 | 6 | Verksamheten punkt 1, 7 och 8, beslut US-1 fråga 2 |
| R1.7 | Aviseringstjänsten misslyckas och servern stannar för alla kunder | 2 | 3 | 6 | US-1:1, beslut US-1 fråga 6 |
| R1.9 | Vem som helst kan beställa på en annan kunds konto, och den kunden debiteras | 2 | 3 | 6 | Kontraktet, beslut US-1 fråga 11 |
| R1.14 | Två snabbkassar för 800 kr debiteras med 59 kr i frakt | 3 | 2 | 6 | US-2:5, verksamheten punkt 5 |
| R1.10 | Vem som helst kan läsa `/plocklista` och se alla beställningar | 2 | 2 | 4 | Beslut US-1 fråga 11 |
| R1.13 | Kunden kan beställa till en vecka långt fram, som 2030, som tjänsten inte planerar för | 2 | 2 | 4 | US-1:1, beslut US-1 fråga 7 |
| R1.16 | Servern blir långsam under toppen på söndagskvällen, och beställningar hinner inte bli klara före bryttiden | 2 | 2 | 4 | Verksamheten punkt 8, beslut US-1 fråga 13 |
| R1.8 | Meddelandet säger "tisdag vecka 46" i stället för ett datum, och kunden vet inte vilken dag kassen kommer | 3 | 1 | 3 | US-1:1, beslut US-1 fråga 5 |
| R1.11 | En vecka som inte finns, som `2027-W53`, tolkas som en annan vecka, och kassen levereras fel vecka | 1 | 3 | 3 | Kontraktet |
| R1.12 | Antal i fel form, som `"2"`, `true` eller `1.5`, tas emot eller ger fel felkod | 2 | 1 | 2 | US-1:2, kontraktet, beslut US-1 fråga 8 |
| R1.15 | Kunden får fel felkod när flera fel finns samtidigt | 2 | 1 | 2 | Beslut US-1 fråga 9 |

### US-2 Pris, rabatt och frakt
| Id | Risk | S | K | Värde | Källa |
|----|------|---|---|-------|-------|
| R2.1 | Momsen på kvittot är fel för alla kunder, eftersom koden räknar 12 % av beloppet i stället för beloppet × 12 / 112 | 3 | 2 | 6 | US-2:6, verksamheten punkt 4 |
| R2.2 | Två snabbkassar för exakt 800 kr får 59 kr i frakt, och kunden betalar för mycket | 3 | 2 | 6 | US-2:5, verksamheten punkt 5 |
| R2.3 | Kunden ser inte vad beställningen kostar förrän pengarna är dragna | 3 | 2 | 6 | US-2 (syftet), beslut US-2 fråga 1 |
| R2.13 | Befintliga tester låser fast fel eller kan inte hitta fel, så felen ovan upptäcks inte | 3 | 2 | 6 | `tests/enhet/pris.test.ts`, `tests/e2e/pris.spec.ts` |
| R2.4 | Fri frakt räknas på delsumman i stället för summan efter rabatt | 2 | 2 | 4 | US-2:2, US-2:5 |
| R2.6 | VALKOMMEN20 används flera gånger, till exempel vid samtidiga beställningar | 2 | 2 | 4 | US-2:3, beslut US-2 fråga 5 |
| R2.11 | En okänd rabattkod ignoreras utan felmeddelande, och kunden betalar fullt pris utan att veta om det | 2 | 2 | 4 | Kontraktet |
| R2.9 | Klienten skickar egna belopp, som `attBetalaOre`, och servern använder dem | 1 | 3 | 3 | Kontraktet |
| R2.5 | Rabattkoder gäller fel tid, eftersom koden räknar sista dagen i UTC | 2 | 1 | 2 | US-2:4, beslut US-2 fråga 2 och 3 |
| R2.7 | Avrundningen blir fel vid exakt ett halvt öre, och kvittot stämmer inte | 2 | 1 | 2 | US-2:7, beslut US-2 fråga 4 |
| R2.8 | En rabattkod skriven med små bokstäver eller mellanslag avvisas | 2 | 1 | 2 | Beslut US-2 fråga 6 |
| R2.10 | Två rabattkoder kombineras och ger dubbel rabatt | 1 | 2 | 2 | US-2:2 |
| R2.12 | Kvittot saknar fält, eller fälten stämmer inte med varandra | 1 | 2 | 2 | US-2:6 |

### US-3 Registrera kund
| Id | Risk | S | K | Värde | Källa |
|----|------|---|---|-------|-------|
| R3.1 | Vem som helst kan hämta en kunds uppgifter, även allergier, eftersom `GET /kunder/{id}` saknar inloggning och kundnumren går i följd | 3 | 3 | 9 | Kontraktet, verksamheten punkt 6, beslut US-3 fråga 7 |
| R3.12 | Kunderna försvinner när servern startas om, och kunden får `KUND_SAKNAS` när hen beställer | 3 | 3 | 9 | Verksamheten punkt 1, beslut US-3 fråga 9 |
| R3.2 | Allergier hamnar utanför packningen: i API-svar till fel person, i loggar, i meddelanden eller på etiketten | 2 | 3 | 6 | US-3:5, verksamheten punkt 6, beslut US-3 fråga 6 |
| R3.3 | `EPOST_FINNS` svarar 400 i stället för 409, och en klient som följer kontraktet visar fel meddelande | 3 | 2 | 6 | US-3:4, kontraktet |
| R3.5 | Postnummer med mellanslag, som `114 55`, avvisas, och kunden kan inte registrera sig | 3 | 2 | 6 | US-3:2, verksamheten punkt 2 |
| R3.6 | Gränsen för leveransområdet (10–19) blir fel, så kunder tas emot eller avvisas felaktigt | 2 | 3 | 6 | US-3:3 |
| R3.7 | Etiketten kraschar för namn med ett ord, och felet märks först vid packningen | 3 | 2 | 6 | US-3:6, verksamheten punkt 3 |
| R3.10 | Allergier i fel format försvinner utan felmeddelande, och kunden får mat hen inte tål | 2 | 3 | 6 | US-3:5, beslut US-3 fråga 8 |
| R3.4 | Samma person registrerar sig två gånger med olika bokstavsstorlek i e-postadressen och använder `VALKOMMEN20` igen | 2 | 2 | 4 | US-3:4, US-2:3, beslut US-3 fråga 2 |
| R3.8 | Etiketten visar fel namn för dubbelnamn och efternamn i flera delar, som "von Essen" | 2 | 2 | 4 | US-3:6, verksamheten punkt 3, beslut US-3 fråga 4 |
| R3.9 | Kunden får fel felkod när flera fält är ogiltiga samtidigt | 2 | 1 | 2 | US-3:2, beslut US-3 fråga 5 |
| R3.11 | Mycket långa eller konstiga värden förstör etiketten eller lagringen | 1 | 2 | 2 | Beslut US-3 fråga 3 |

### US-4 Avboka en beställning
| Id | Risk | S | K | Värde | Källa |
|----|------|---|---|-------|-------|
| R4.1 | Vem som helst kan avboka en annan kunds beställning, eftersom ingen inloggning krävs och beställnings-id:n går i följd. Kunden får ingen kasse. | 3 | 3 | 9 | Kontraktet, beslut US-4 fråga 4 |
| R4.2 | En avbokning tas emot efter att plocklistan har skapats, eftersom koden räknar bryttiden i UTC. Kassen packas ändå, och kunden får pengarna tillbaka. | 2 | 3 | 6 | US-4:2, verksamheten punkt 1 och 8, beslut US-1 fråga 1 |
| R4.3 | Två samtidiga avbokningar, till exempel ett dubbelklick, ger två återbetalningar | 2 | 3 | 6 | US-4:3, beslut US-4 fråga 3 |
| R4.4 | Betaltjänsten svarar inte vid återbetalningen, och kunden vet inte om beställningen är avbokad | 2 | 3 | 6 | US-4:1, verksamheten punkt 7, beslut US-4 fråga 2 |
| R4.5 | Återbetalningen lyckas men svaret kommer aldrig fram. Kunden avbokar igen och får pengarna två gånger. | 2 | 3 | 6 | US-4:3, verksamheten punkt 7, beslut US-4 fråga 3 |
| R4.9 | Aviseringstjänsten misslyckas och servern stannar för alla kunder | 2 | 3 | 6 | US-4:1, beslut US-1 fråga 6 |
| R4.11 | Fel i avbokningen upptäcks inte, eftersom bara ett e2e-test kör den | 3 | 2 | 6 | Testtäckningen (`bestallningar.ts` rad 74–81) |
| R4.7 | Fel belopp återbetalas, till exempel utan frakt eller före rabatt | 1 | 3 | 3 | US-4:1 |
| R4.6 | En avbokad beställning finns kvar på plocklistan och packas | 1 | 2 | 2 | US-4:1, verksamheten punkt 1 |
| R4.8 | Meddelandet säger inte vilken beställning som är avbokad eller hur mycket som återbetalas | 2 | 1 | 2 | US-4:1, beslut US-4 fråga 5 |
| R4.10 | Kunden avbokar en redan avbokad beställning och får ett svar som är svårt att förstå | 2 | 1 | 2 | US-4:3, beslut US-4 fråga 1 |
| R4.12 | Kunden vill avboka en av flera kassar, men det går bara att avboka hela beställningen | 2 | 1 | 2 | Beslut US-4 fråga 6 |

## Testfall

### US-1 Lägga en beställning

Tider anges i UTC, med svensk tid inom parentes. Om inget annat anges är klockan
onsdag 4 nov 2026, kunden är registrerad och inloggad, och `/leveransveckor` visar
`2026-W46`, `2026-W47` och `2026-W48`.

| Id | Risk | Nivå | Indata | Förväntat resultat |
|----|------|------|--------|--------------------|
| TF-1.1 | – | integration | 1 snabbkasse, vecka `2026-W46` | 201 med status `BETALD` och betalningsreferens. Kunden får ett meddelande. |
| TF-1.2 | – | enhet | antal `2` | Beställningen skapas med status `BETALD` |
| TF-1.3 | – | enhet | antal `3` | Beställningen skapas med status `BETALD` |
| TF-1.4 | – | enhet | antal `0` | `OGILTIGT_ANTAL`. Ingen debitering. |
| TF-1.5 | – | enhet | antal `4` | `OGILTIGT_ANTAL`. Ingen debitering. |
| TF-1.6 | R1.12 | enhet | antal `1.5`, `-1` eller saknas | `OGILTIGT_ANTAL` |
| TF-1.7 | R1.12 | integration | antal `"2"` eller `true` | `OGILTIGT_ANTAL` (400) |
| TF-1.8 | R1.1 | enhet | `2026-W46`, sön 8 nov 22:58:59 (23.58.59) | Beställningen godtas |
| TF-1.9 | R1.1 | enhet | `2026-W46`, sön 8 nov 22:59:59 (23.59.59) | Beställningen godtas |
| TF-1.10 | R1.1 | enhet | `2026-W46`, sön 8 nov 23:00:00 (mån 00.00.00) | `BRYTTID_PASSERAD`. Ingen debitering. |
| TF-1.11 | R1.1 | enhet | `2026-W46`, sön 8 nov 23:30 (mån 00.30) | `BRYTTID_PASSERAD` |
| TF-1.12 | R1.2 | enhet | Sommarvecka `2026-W27`, sön 28 juni 21:59:59 (23.59.59), sedan 22:00 (mån 00.00) | Först godtas beställningen, sedan `BRYTTID_PASSERAD` |
| TF-1.13 | R1.2 | enhet | `2026-W14`, sön 29 mars 21:58 (23.58), sedan 22:00 (mån 00.00). Sommartiden börjar samma dygn. | Först godtas beställningen, sedan `BRYTTID_PASSERAD` |
| TF-1.14 | R1.2 | enhet | `2026-W44`, sön 25 okt 22:58 (23.58), sedan 23:00 (mån 00.00). Vintertiden börjar samma dygn. | Först godtas beställningen, sedan `BRYTTID_PASSERAD` |
| TF-1.15 | R1.1 | integration | Beställningar till `2026-W46` före och efter bryttiden, sedan plocklistan | Plocklistan har alla beställningar som fick 201, och inga andra |
| TF-1.16 | R1.6 | integration | Beställningen kommer in sön 8 nov 22:59:55 (23.59.55), och betalningen blir klar efter 8 s (mån 00.00.03) | Beloppet återbetalas och kunden får `BRYTTID_PASSERAD` (409). Beställningen finns inte på plocklistan, och inget meddelande skickas. |
| TF-1.17 | R1.3 | integration | Betaltjänsten svarar inte alls | `BETALTJANST_SVARAR_INTE` (502) efter 10 s. Ingen beställning skapas, och inget meddelande skickas. |
| TF-1.18 | R1.3 | integration | Betaltjänsten svarar efter 9 s | 201 |
| TF-1.19 | R1.3 | integration | Betaltjänsten svarar efter 11 s | `BETALTJANST_SVARAR_INTE` (502) |
| TF-1.20 | R1.3 | integration | Betaltjänsten svarar med ett nätverksfel | `BETALTJANST_SVARAR_INTE` (502). Ingen beställning skapas. |
| TF-1.21 | R1.4 | integration | Samma beställning skickas två gånger med samma `Idempotency-Key` | Samma svar och samma beställnings-id båda gångerna. Kunden debiteras en gång. |
| TF-1.22 | R1.4 | integration | Två beställningar med olika `Idempotency-Key` | Två beställningar och två debiteringar |
| TF-1.23 | R1.4 | integration | Betaltjänsten debiterar, men svaret kommer aldrig fram | Betaltjänsten tillfrågas med nyckeln, och beställningen skapas med status `BETALD`. Kunden debiteras en gång. |
| TF-1.24 | R1.4 | integration | Betaltjänsten svarar inte, och kunden är inte debiterad | `BETALTJANST_SVARAR_INTE` (502). Ingen beställning skapas. |
| TF-1.25 | R1.5 | integration | Beställ, starta om servern, läs plocklistan | Beställningen finns kvar och står på plocklistan |
| TF-1.26 | R1.7 | integration | Aviseringstjänsten misslyckas två gånger och lyckas tredje gången | Kunden får ett meddelande. Beställningen har status `BETALD`. |
| TF-1.27 | R1.7 | integration | Aviseringstjänsten misslyckas tre gånger | Det loggas för kundtjänst. Beställningen har status `BETALD`, och servern svarar fortfarande på nya anrop. |
| TF-1.28 | R1.8 | integration | Läs meddelandet efter TF-1.1 | Meddelandet säger "tisdag 10 november" |
| TF-1.29 | R1.9 | integration | Beställ utan inloggning | Åtkomst nekas. Ingen debitering. |
| TF-1.30 | R1.9 | integration | Inloggad som kund A, beställ med kund B:s `kundId` | Beställningen läggs på kund A. Kund B debiteras inte. |
| TF-1.31 | R1.10 | integration | `GET /plocklista` som kund | Åtkomst nekas |
| TF-1.32 | R1.10 | integration | `GET /plocklista` som personal | 200 med veckans beställningar |
| TF-1.33 | – | integration | Inloggad med ett kundnummer som inte finns, `k-9999` | `KUND_SAKNAS` (404). Ingen debitering. |
| TF-1.34 | – | enhet | kasse `lyx` | `OKAND_KASSE` |
| TF-1.35 | R1.11 | enhet | vecka `2027-W53` | `OGILTIG_VECKA` |
| TF-1.36 | R1.11 | integration | vecka `2026-W53`, onsdag 16 dec 2026 | 201 (2026 har 53 veckor) |
| TF-1.37 | R1.11 | enhet | vecka `2026-W00`, `2026-W54`, `2026-46` eller tom | `OGILTIG_VECKA` |
| TF-1.38 | R1.13 | integration | vecka `2026-W48`, den tredje veckan i listan | 201 |
| TF-1.39 | R1.13 | integration | vecka `2026-W49` eller `2030-W01` | `OGILTIG_VECKA` (400) |
| TF-1.40 | R1.14 | integration | 2 snabbkassar, ingen rabattkod | Kunden debiteras 80000 öre (800 kr, fri frakt) |
| TF-1.41 | R1.15 | enhet | antal `4` och ett kundnummer som inte finns | `KUND_SAKNAS` |
| TF-1.42 | R1.15 | enhet | kasse `lyx` och antal `4` | `OKAND_KASSE` |
| TF-1.43 | R1.15 | enhet | antal `4`, bryttiden har passerat | `OGILTIGT_ANTAL` |
| TF-1.44 | – | integration | Samma kund beställer två gånger till samma vecka | Båda får 201, och båda finns på plocklistan |
| TF-1.45 | R1.16 | prestanda | 3 gånger den högsta toppen hittills, söndag kväll | 95 % av svaren kommer inom 2 s utöver betaltjänstens tid. Ingen kund debiteras två gånger. |

### US-2 Pris, rabatt och frakt

Beloppen anges i ordningen delsumma / rabatt / frakt / att betala / moms. Om inget annat
anges är klockan onsdag 4 nov 2026 och kunden har ingen tidigare beställning. De förväntade
beloppen är uträknade ur kraven, oberoende av koden.

| Id | Risk | Nivå | Indata | Förväntat resultat |
|----|------|------|--------|--------------------|
| TF-2.1 | – | enhet | 1 snabbkasse | 400,00 / 0,00 / 59,00 / 459,00 / 49,18 kr |
| TF-2.2 | R2.1 | enhet | 1 vegokasse | 549,00 / 0,00 / 59,00 / 608,00 / 65,14 kr |
| TF-2.3 | – | enhet | 3 familjekassar | 2 097,00 / 0,00 / 0,00 / 2 097,00 / 224,68 kr |
| TF-2.4 | R2.2 | enhet | 2 snabbkassar | 800,00 / 0,00 / 0,00 / 800,00 / 85,71 kr |
| TF-2.5 | R2.4 | enhet | 2 snabbkassar, HOST10 | 800,00 / 80,00 / 59,00 / 779,00 / 83,46 kr. Rabatten räknas före frakten. |
| TF-2.6 | R2.4 | enhet | 2 vegokassar, VALKOMMEN20 | 1 098,00 / 219,60 / 0,00 / 878,40 / 94,11 kr |
| TF-2.7 | R2.2 | enhet | Frakt för 799,99 kr, 800,00 kr och 800,01 kr | 59 kr, 0 kr, 0 kr |
| TF-2.8 | R2.1 | enhet | Moms för beloppet 112,00 kr | 12,00 kr |
| TF-2.9 | R2.7 | enhet | 1 familjekasse, HOST10 | 699,00 / 69,90 / 59,00 / 688,10 / 73,73 kr. Momsen 73,725 kr avrundas uppåt. |
| TF-2.10 | – | enhet | 1 vegokasse, SOMMAR15, 15 aug 2026 | 549,00 / 82,35 / 59,00 / 525,65 / 56,32 kr |
| TF-2.11 | R2.5 | enhet | HOST10, 31 dec 2026 22:59:59 UTC (23.59.59 svensk tid) | Koden godtas |
| TF-2.12 | R2.5 | enhet | HOST10, 31 dec 2026 23:00:00 UTC (1 jan 00.00 svensk tid) | `RABATTKOD_UTGANGEN` |
| TF-2.13 | R2.5 | enhet | SOMMAR15, 31 aug 2026 21:59:59 UTC (23.59.59 svensk tid), sedan 22:00:00 UTC (1 sep 00.00) | Först godtas koden, sedan `RABATTKOD_UTGANGEN` |
| TF-2.14 | R2.5 | enhet | SOMMAR15, 4 nov 2026 | `RABATTKOD_UTGANGEN` |
| TF-2.15 | R2.5 | integration | HOST10, beställt 31 dec 2026 23.00 svensk tid till en leveransvecka i januari 2027 | Koden godtas och ger 10 % rabatt (beställningsdagen avgör) |
| TF-2.16 | – | integration | VALKOMMEN20, kund utan tidigare beställning | 20 % rabatt på delsumman |
| TF-2.17 | – | integration | VALKOMMEN20, kund med en tidigare betald beställning | `RABATTKOD_BARA_FORSTA` (400). Ingen debitering. |
| TF-2.18 | R2.6 | integration | VALKOMMEN20, kundens enda tidigare beställning är avbokad | Koden godtas och ger 20 % rabatt |
| TF-2.19 | R2.6 | integration | VALKOMMEN20, kunden har en avbokad och en betald beställning | `RABATTKOD_BARA_FORSTA` (400) |
| TF-2.20 | R2.6 | integration | VALKOMMEN20, kundens enda tidigare försök fick `BETALTJANST_SVARAR_INTE` | Koden godtas och ger 20 % rabatt |
| TF-2.21 | R2.6 | integration | En ny kund skickar två beställningar med VALKOMMEN20 samtidigt | Högst en av dem får rabatten. Den andra får `RABATTKOD_BARA_FORSTA`. |
| TF-2.22 | R2.11 | integration | Rabattkod `GRATIS100` | `OKAND_RABATTKOD` (400). Ingen debitering. |
| TF-2.23 | R2.8 | enhet | Rabattkod `host10` | Godtas som HOST10 |
| TF-2.24 | R2.8 | enhet | Rabattkod ` HOST10 ` | Godtas som HOST10 |
| TF-2.25 | R2.8 | enhet | Rabattkod `HOST 10` (mellanslag inne i koden) | `OKAND_RABATTKOD` |
| TF-2.26 | R2.10 | enhet | Rabattkod `HOST10 VALKOMMEN20` | `OKAND_RABATTKOD`. Rabatten blir aldrig 30 %. |
| TF-2.27 | R2.9 | integration | Anropet innehåller `attBetalaOre: 100` och `rabattOre: 50000` | Värdena ignoreras. Kunden debiteras det belopp som priserna ger. |
| TF-2.28 | R2.12 | integration | Valfri betald beställning, se kvittot | Kvittot visar delsumma, rabatt, frakt, att betala och moms, och delsumma − rabatt + frakt = att betala |
| TF-2.29 | – | enhet | Rabattkod `""` (tom) | Ingen rabatt, beställningen godtas |
| TF-2.30 | – | integration | `GET /kassar` | 400 kr, 549 kr och 699 kr |
| TF-2.31 | R2.3 | integration | Förhandsvisning av 1 vegokasse | 549,00 / 0,00 / 59,00 / 608,00 / 65,14 kr. Ingen debitering, ingen beställning och inget meddelande. |
| TF-2.32 | R2.3 | integration | Förhandsvisning av 2 vegokassar med VALKOMMEN20, sedan en beställning med samma indata | Förhandsvisningen och kvittot visar samma belopp: 1 098,00 / 219,60 / 0,00 / 878,40 / 94,11 kr |
| TF-2.33 | R2.3 | integration | Förhandsvisning med rabattkoden `GRATIS100` | `OKAND_RABATTKOD` (400). Ingen debitering. |
| TF-2.34 | R2.3 | integration | Förhandsvisning med SOMMAR15, 4 nov 2026 | `RABATTKOD_UTGANGEN` (400) |
| TF-2.35 | R2.3 | integration | Förhandsvisning med VALKOMMEN20 för en kund med en tidigare betald beställning | `RABATTKOD_BARA_FORSTA` (400) |
| TF-2.36 | R2.6 | integration | En ny kund förhandsvisar två gånger med VALKOMMEN20 och beställer sedan | Beställningen får 20 % rabatt. Förhandsvisningar räknas inte som beställningar. |
| TF-2.37 | R2.3 | integration | Förhandsvisning till vecka `2027-W53` | `OGILTIG_VECKA` (400) |
| TF-2.38 | R2.3 | integration | Förhandsvisning till `2026-W46`, mån 9 nov 00.00 svensk tid | `BRYTTID_PASSERAD` (409) |
| TF-2.39 | R2.13 | e2e | 1 vegokasse, se momsen på kvittot (det befintliga e2e-testet, rättat) | 65,14 kr |

Befintliga tester att rätta (R2.13):
- `tests/e2e/pris.spec.ts`, "momsen visas på kvittot": förväntar sig 72,96 kr, ska vara 65,14 kr (TF-2.39).
- `tests/enhet/pris.test.ts`, "momsen räknas på beloppet": räknar med samma formel som koden. Ersätts av TF-2.8.
- `tests/enhet/pris.test.ts`, "noll kassar går inte att beställa": passerar även om inget fel kastas.
- `tests/enhet/pris.test.ts`, "frakten är 59 kr för små beställningar och fri för stora": testar inte gränsen vid 800 kr. Ersätts av TF-2.7.

### US-3 Registrera kund
| Id | Risk | Nivå | Indata | Förväntat resultat |
|----|------|------|--------|--------------------|
| TF-3.1 | – | enhet | `Anna Svensson`, `anna@example.com`, `11455` | Kunden skapas och får ett kundnummer |
| TF-3.2 | R3.1 | integration | `GET /kunder/{id}` utan inloggning | Åtkomst nekas |
| TF-3.3 | R3.1 | integration | Inloggad som en annan kund, `GET /kunder/{id}` | Åtkomst nekas, och svaret innehåller inga allergier |
| TF-3.4 | R3.1 | integration | Inloggad som kunden, `GET /kunder/{id}` för det egna kundnumret | 200 med kundens uppgifter, även allergierna |
| TF-3.5 | R3.12 | integration | Registrera kund med allergier `["nötter"]`, starta om servern, hämta kunden som kunden själv | Kunden finns kvar med samma kundnummer och samma allergier |
| TF-3.6 | R3.2 | integration | Registrera kund med allergier `["nötter"]` | Svaret till kunden själv innehåller allergierna |
| TF-3.7 | R3.2 | enhet | Kund med allergier, etikett | Etiketten innehåller inga allergier |
| TF-3.8 | R3.2 | integration | Registrera kund med allergier `["nötter"]`, läs loggen | Loggen innehåller inte `nötter` |
| TF-3.9 | R3.2 | integration | Beställ som en kund med allergier, läs meddelandet till kunden | Meddelandet innehåller inga allergier |
| TF-3.10 | R3.3 | integration | Registrera `anna@example.com` två gånger | Andra gången: `EPOST_FINNS` med status 409 |
| TF-3.11 | R3.5 | enhet | postnummer `114 55` | Kunden skapas, och postnumret sparas som `11455` |
| TF-3.12 | R3.5 | enhet | postnummer `1145`, `114555`, `1145a` | `OGILTIGT_POSTNUMMER` |
| TF-3.13 | R3.6 | enhet | postnummer `09999` | `UTANFOR_LEVERANSOMRADE` |
| TF-3.14 | R3.6 | enhet | postnummer `10000` | Kunden skapas |
| TF-3.15 | R3.6 | enhet | postnummer `19999` | Kunden skapas |
| TF-3.16 | R3.6 | enhet | postnummer `20000` | `UTANFOR_LEVERANSOMRADE` |
| TF-3.17 | – | enhet | `Anna Svensson`, `11455`, etikett | `A. SVENSSON, 11455` |
| TF-3.18 | R3.7 | enhet | `Madonna`, etikett | `MADONNA, 11455` |
| TF-3.19 | R3.8 | enhet | `Anna Maria Svensson Berg`, etikett | `A. MARIA SVENSSON BERG, 11455` |
| TF-3.20 | R3.8 | enhet | `Anna von Essen`, etikett | `A. VON ESSEN, 11455` |
| TF-3.21 | R3.8 | enhet | `Anna-Karin Svensson`, etikett | `A. SVENSSON, 11455` |
| TF-3.22 | R3.8 | enhet | `Anna  Svensson` (två mellanslag), etikett | `A. SVENSSON, 11455` |
| TF-3.23 | R3.8 | enhet | `anna svensson`, etikett | `A. SVENSSON, 11455` |
| TF-3.24 | R3.8 | enhet | `Åsa Öberg`, etikett | `Å. ÖBERG, 11455` |
| TF-3.25 | R3.10 | integration | allergier `"nötter"` (en sträng, inte en lista) | `OGILTIGA_ALLERGIER` (400). Ingen kund skapas. |
| TF-3.26 | R3.4 | enhet | `anna@example.com`, sedan `Anna@Example.com` | Andra gången: `EPOST_FINNS` |
| TF-3.27 | R3.4 | enhet | `Anna@Example.com` | Kunden skapas, och e-postadressen sparas som `anna@example.com` |
| TF-3.28 | – | enhet | namn `""` | `NAMN_SAKNAS` |
| TF-3.29 | – | enhet | e-post `anna.example.com`, `anna@`, `a@@b.se` | `OGILTIG_EPOST` |
| TF-3.30 | R3.9 | enhet | namn saknas och e-posten är ogiltig | `NAMN_SAKNAS` |
| TF-3.31 | R3.9 | enhet | ogiltig e-post och postnummer `20000` | `OGILTIG_EPOST` |
| TF-3.32 | R3.9 | enhet | postnummer `2000` | `OGILTIGT_POSTNUMMER` |
| TF-3.33 | R3.9 | enhet | e-post som redan finns och postnummer `20000` | `UTANFOR_LEVERANSOMRADE` |
| TF-3.34 | R3.11 | enhet | namn `"   "` | `NAMN_SAKNAS` |
| TF-3.35 | R3.11 | enhet | namn med 100 tecken | Kunden skapas |
| TF-3.36 | R3.11 | enhet | namn med 101 tecken | Registreringen avvisas (400). Felkoden saknas i kontraktet. |

### US-4 Avboka en beställning

Om inget annat anges är klockan onsdag 4 nov 2026, kunden är inloggad, och beställningen
är betald och gäller `2026-W46`. Bryttiden är densamma som i US-1: allt före måndag 00.00
svensk tid. Testfallen på enhets- och integrationsnivå hanterar också R4.11.

| Id | Risk | Nivå | Indata | Förväntat resultat |
|----|------|------|--------|--------------------|
| TF-4.1 | – | integration | Avboka en betald beställning | 200 med status `AVBOKAD`. Beloppet återbetalas och kunden får ett meddelande. |
| TF-4.2 | R4.7 | integration | Avboka 1 snabbkasse (459,00 kr med frakt) | 459,00 kr återbetalas |
| TF-4.3 | R4.7 | integration | Avboka 2 vegokassar med VALKOMMEN20 (878,40 kr) | 878,40 kr återbetalas |
| TF-4.4 | R4.2 | enhet | Avboka sön 8 nov 22:59:59 UTC (23.59.59 svensk tid) | Status `AVBOKAD` |
| TF-4.5 | R4.2 | enhet | Avboka sön 8 nov 23:00:00 UTC (mån 00.00 svensk tid) | `BRYTTID_PASSERAD`. Ingen återbetalning, och status är fortfarande `BETALD`. |
| TF-4.6 | R4.2 | enhet | Sommarvecka `2026-W27`, avboka sön 28 juni 21:59:59 UTC, sedan 22:00:00 UTC | Först `AVBOKAD`, sedan `BRYTTID_PASSERAD` |
| TF-4.7 | R4.6 | integration | Avboka, läs sedan plocklistan för veckan | Beställningen finns inte på plocklistan |
| TF-4.8 | R4.10 | enhet | Avboka en redan avbokad beställning | Status `AVBOKAD`, samma svar som första gången. Ingen ny återbetalning och inget nytt meddelande. |
| TF-4.9 | R4.10 | enhet | Avboka en redan avbokad beställning efter bryttiden | Status `AVBOKAD`. Ingen återbetalning. |
| TF-4.10 | R4.3 | integration | Två avbokningar av samma beställning samtidigt | Båda får 200 med status `AVBOKAD`. Beloppet återbetalas en gång, och kunden får ett meddelande. |
| TF-4.11 | R4.4 | integration | Betaltjänsten svarar inte vid återbetalningen | `BETALTJANST_SVARAR_INTE` (502) efter 10 s. Status är fortfarande `BETALD`, och inget meddelande skickas. |
| TF-4.12 | R4.4 | integration | Efter TF-4.11 svarar betaltjänsten igen, och kunden avbokar på nytt före bryttiden | 200 med status `AVBOKAD`. Beloppet återbetalas en gång. |
| TF-4.13 | R4.4 | integration | Betaltjänsten svarar efter 9 s | 200 med status `AVBOKAD` |
| TF-4.14 | R4.4 | integration | Betaltjänsten svarar efter 11 s | `BETALTJANST_SVARAR_INTE` (502) |
| TF-4.15 | R4.5 | integration | Återbetalningen lyckas, men svaret kommer aldrig fram | Betaltjänsten tillfrågas med betalningsreferensen. Beställningen blir `AVBOKAD`, och beloppet återbetalas en gång. |
| TF-4.16 | R4.5 | integration | Två återbetalningar skickas till betaltjänsten med samma betalningsreferens | Betaltjänsten återbetalar en gång |
| TF-4.17 | – | integration | Avboka `b-9999` | `BESTALLNING_SAKNAS` (404) |
| TF-4.18 | R4.1 | integration | Inloggad som kund A, avboka kund B:s beställning | `BESTALLNING_SAKNAS` (404). Kund B:s beställning är fortfarande `BETALD`. |
| TF-4.19 | R4.1 | integration | Inloggad som kund A, avboka `b-9999` | Samma svar som i TF-4.18, så att det inte går att se vilka beställningar som finns |
| TF-4.20 | R4.1 | integration | Avboka utan inloggning | Åtkomst nekas. Ingen återbetalning. |
| TF-4.21 | R4.8 | integration | Avboka 2 vegokassar med VALKOMMEN20, läs meddelandet | "Din beställning av 2 Vegokassen till tisdag 10 november är avbokad. 878,40 kr återbetalas." |
| TF-4.22 | R4.8 | integration | Avboka en beställning från en kund med allergier, läs meddelandet | Meddelandet innehåller inga allergier |
| TF-4.23 | R4.9 | integration | Aviseringstjänsten svarar med fel vid avbokningen | Status `AVBOKAD`, beloppet är återbetalt, och servern svarar fortfarande på nya anrop |

Inga nya e2e-tester. Det finns redan fler e2e-tester än enhetstester, och alla risker
ovan går att testa på enhets-, integrations- eller prestandanivå. Det enda e2e-testet
i planen, TF-2.39, är ett befintligt test som rättas.

## Det vi inte testar, och varför
- R1.16 Belastning söndag kväll (TF-1.45): testet kan inte köras förrän verksamheten
  har tagit fram siffran för den högsta toppen hittills.
- Alla 36 kombinationer av kasse, antal och rabattkod (US-2): testfallen täcker
  varje kasse, varje rabattkod, gränsen för fri frakt och avrundningen. Resten av
  kombinationerna räknas med samma regler och skulle inte hitta nya fel.
- R3.2 Att allergierna tas bort när kunden tas bort: kraven och kontraktet har inget
  sätt att ta bort en kund. Testet läggs till när det finns en user story för avregistrering.
- R3.11 Konstiga tecken och mycket långa e-postadresser (värde 2): bara namnets längd
  testas. Det finns ingen gräns i kraven, och felet skulle synas direkt i packningen.
- R4.12 Delvis avbokning: beslutat att det inte ska gå, och API:et har inget sätt att
  ange antal kassar vid avbokning. Det finns inget att testa.

## Frågor till verksamheten

### US-1 Lägga en beställning
- Gäller hela minuten 23.59 vid bryttiden? Svar: ja. Allt före måndag 00.00.00 svensk tid godtas, samma tidpunkt som plocklistan skapas (verksamheten punkt 1).
- Vilken tid avgör när betalningen är långsam nära bryttiden? Svar: beställningen räknas när betalningen är klar. Blir den klar efter bryttiden återbetalas beloppet, och kunden får `BRYTTID_PASSERAD`.
- Hur länge väntar vi på betaltjänsten? Svar: 10 sekunder, sedan `BETALTJANST_SVARAR_INTE`.
- Hur undviker vi dubbel debitering? Svar: klienten skickar `Idempotency-Key`. Samma nyckel ger samma svar utan ny debitering. Om svaret uteblev frågar vi betaltjänsten med nyckeln (verksamheten punkt 7).
- Hur anges leveransdagen i meddelandet? Svar: som datum, till exempel "tisdag 10 november".
- Vad händer när ett meddelande inte går fram? Svar: det skickas igen upp till 3 gånger. Misslyckas alla försök loggas det för kundtjänst. Beställningen påverkas inte, och servern får aldrig stanna.
- Hur långt fram får man beställa? Svar: bara till de tre veckorna i `/leveransveckor`. Andra veckor ger `OGILTIG_VECKA`.
- Ska antal som text, `"2"`, godtas? Svar: nej. Bara heltal godtas.
- Vilken felkod gäller vid flera fel? Svar: det första i ordningen kund, kasse, antal, vecka, bryttid, rabattkod. Betalningen kommer sist.
- Får en kund lägga flera beställningar till samma vecka? Svar: ja.
- Måste kunden vara inloggad, och vem får läsa plocklistan? Svar: ja, kundnumret tas från inloggningen. Bara köket och personalen får läsa plocklistan.
- Ska beställningarna finnas kvar när servern startas om? Svar: ja.
- Vilken belastning måste tjänsten klara söndag kväll? Svar: 3 gånger den högsta toppen hittills, med 95 % av svaren inom 2 s utöver betaltjänstens tid. Siffran för den högsta toppen är en öppen fråga.

### US-2 Pris, rabatt och frakt
- Hur ska kunden se vad beställningen kostar innan hen betalar? Svar: med ett nytt anrop, `POST /bestallningar/forhandsvisning`, med samma indata som en beställning. Det ger alla belopp utan att debitera kunden och kontrollerar rabattkod, vecka och bryttid med samma felkoder. Kontraktet behöver ändras först.
- Gäller rabattkodernas sista dag i svensk tid? Svar: ja, till 23.59.59 svensk tid.
- Avgör beställningsdagen eller leveransdagen om en rabattkod gäller? Svar: beställningsdagen.
- Hur avrundas exakt ett halvt öre? Svar: uppåt, så 73,725 kr blir 73,73 kr.
- Räknas en avbokad beställning som tidigare betald för VALKOMMEN20? Svar: nej.
- Godtas rabattkoder oavsett stora och små bokstäver och mellanslag? Svar: ja, men bara mellanslag före och efter koden.

### US-3 Registrera kund
- Ska postnummer med mellanslag godtas? Svar: ja, och de sparas utan mellanslag (verksamheten punkt 2).
- Är `Anna@Example.com` och `anna@example.com` samma adress? Svar: ja, den andra ger `EPOST_FINNS`.
- Räknas ett namn med bara mellanslag som saknat, och finns en största längd? Svar: ja, och namnet får vara högst 100 tecken.
- Vad ska etiketten visa för namn med ett ord eller i flera delar? Svar: ett namn med ett ord skrivs helt med stora bokstäver. Annars skrivs det första ordets initial följd av alla övriga ord med stora bokstäver.
- Vilken felkod gäller när flera fält är ogiltiga? Svar: det första felet i ordningen namn, e-post, postnummer, leveransområde, e-post finns redan.
- Vem får se allergierna? Svar: bara packningen och kunden själv. De får aldrig finnas i loggar, testdata, meddelanden eller på etiketten (verksamheten punkt 6).
- Hur länge sparas allergierna? Svar: så länge kunden finns registrerad i systemet.
- Hur ska allergier i fel format hanteras? Svar: registreringen avvisas med `OGILTIGA_ALLERGIER` (400).
- Får vem som helst hämta en kund med kundnummer? Svar: nej, kunden måste vara inloggad och ser bara sina egna uppgifter.
- Ska kunderna finnas kvar när servern startas om? Svar: ja.
- Hur avregistrerar sig en kund, och vad händer då med beställningar som inte är levererade än? Svar: öppen fråga.
- Vilken felkod får ett namn som är för långt? Svar: öppen fråga. `NAMN_SAKNAS` passar inte, och kontraktet behöver ändras först.

### US-4 Avboka en beställning
- Vad får kunden för svar när en redan avbokad beställning avbokas? Svar: 200 med status `AVBOKAD`, samma svar som första gången, även efter bryttiden. Ingen ny återbetalning och inget nytt meddelande.
- Vad händer när betaltjänsten inte svarar vid återbetalningen? Svar: efter 10 sekunder får kunden `BETALTJANST_SVARAR_INTE` (502). Beställningen står kvar som `BETALD`, och kunden kan försöka igen. Kontraktet behöver få 502 för `DELETE` först.
- Hur undviker vi dubbel återbetalning? Svar: bara en avbokning per beställning får pågå åt gången. Betalningsreferensen skickas till betaltjänsten som nyckel, så att den bara återbetalar en gång. Om svaret uteblev frågar vi betaltjänsten med referensen (verksamheten punkt 7).
- Måste kunden vara inloggad för att avboka? Svar: ja, och hen kan bara avboka sina egna beställningar. En annan kunds beställning ger `BESTALLNING_SAKNAS` (404).
- Vad ska meddelandet innehålla? Svar: kassen, antal, leveransdagen som datum och beloppet som återbetalas. Inga allergier.
- Kan kunden avboka en del av en beställning? Svar: nej. Kunden avbokar hela och beställer på nytt.

### Gemensamt
- Vilka svar och felkoder gäller vid inloggning och nekad åtkomst? Svar: öppen fråga. Kontraktet beskriver ingen inloggning idag. Det gäller US-1, US-3 och US-4.
