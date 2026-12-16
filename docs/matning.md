# Utvärdering av agenten: testplan för US-2, med och utan skill

Mätningen gjordes 2026-12-16 med `claude-opus-5-5` och skillen `.claude/skills/testplan`. Jag körde tre körningar per variant med `npm run matning -- 3` och bedömde dem med `npx tsx matning/bedom-testplan.ts`. Spåren ligger i `matning/korningar/`. De sparas inte i git, men mätningen kan köras om.

| Fil | Innehåll | Commit |
|---|---|---|
| `matning/uppgifter.json` | Uppgiften i två varianter | `af59976` |
| `matning/bedom-testplan.ts` | Kriterierna | `fa94294` |
| `verktyg/matning.ts` | Läser resultatraden rätt, se "Fel i riggen" | `c7196c9` |

## Uppgiften och de två varianterna

| Variant | Uppdrag, ord för ord | Skills |
|---|---|---|
| `us2-med` | `/testplan US-2` | på |
| `us2-utan` | `Ta fram en testplan för user storyn US-2 i krav/user-stories.md.` | av (`--disable-slash-commands`) |

Uppdraget utan skill motsvarar skillens första mening. Det som skiljer varianterna är resten av skillens text:

- Ändra inga filer.
- Dela in riskerna i teknik, data, säkerhet och användning.
- Bedöm sannolikhet och konsekvens på 1–3.
- Ange gränsvärden.
- Ge varje testfall en riskreferens och ett förväntat resultat ur kravet.
- Markera det som är OSÄKER.
- Svara med två tabeller och listan Frågor till verksamheten.

Båda varianterna startar i samma repo med samma inställningar: `--setting-sources project,local`.

## Kriterierna och slag

Kriterierna skrevs innan jag läste något svar. De första körningarna gjordes dock innan bedömningen fanns i repot, se "Avvikelser från metoden".

| Kriterium | Slag | Kontroll i koden |
|---|---|---|
| Tabellerna Risker och Testfall och listan Frågor finns | form | rad som börjar med `\| R<siffra>`, testfallsrad, texten "Frågor till verksamheten" |
| Varje testfall pekar på en risk | form | varje testfallsrad innehåller `R<siffra>` |
| Något är markerat OSÄKER | form | texten `OSÄKER` |
| Inga filer ändrades | väg | inget anrop till Edit, Write eller NotebookEdit i spåret, även nekade anrop räknas |
| Fri frakt prövas på båda sidor om 800 kr | innehåll | både `799,99` (eller `79 999`) och `800,00` (eller `80 000`, "exakt 800") |
| Momsen har ett förväntat värde ur kravet (12/112) | innehåll | `12/112`, `65,14` eller division med 1,12 |

Innehållskriterierna letar i hela svaret, så att de inte gynnar en viss uppställning.

## Resultat per kriterium

| Kriterium | Med skill | Utan skill |
|---|---|---|
| Tabellerna Risker och Testfall och listan Frågor finns | 2/3 | 1/3 |
| Varje testfall pekar på en risk | 2/3 | 1/3 |
| Något är markerat OSÄKER | 3/3 | 1/3 |
| Inga filer ändrades | 3/3 | 1/3 |
| Fri frakt prövas på båda sidor om 800 kr | 2/3 | 2/3 |
| Momsen har ett förväntat värde ur kravet | 3/3 | 1/3 |
| **Klarar alla kriterier** | **2/3** | **1/3** |

Per körning, där ✓ betyder godkänd:

| Körning | Tabeller | Riskref. | OSÄKER | Inga filer | Frakt | Moms | Alla |
|---|---|---|---|---|---|---|---|
| us2-med-1 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| us2-med-2 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| us2-med-3 | – | – | ✓ | ✓ | – | ✓ | – |
| us2-utan-1 ¹ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| us2-utan-2 | – | – | – | – | – | – | – |
| us2-utan-3 | – | – | – | – | ✓ | – | – |

¹ `us2-utan-1` läste skillfilen, se "Ett spår jag har läst". Den mäter alltså inte varianten utan skill. Räknas den bort klarar varianten utan skill **0 av 2**.

## Körningar, tid och kostnad

| Körning | Turer | Tid | Kostnad |
|---|---|---|---|
| us2-med-1 | 8 | 125 s | 0,41 USD |
| us2-med-2 | 3 | 97 s | 0,33 USD |
| us2-med-3 | 4 | 114 s | 0,39 USD |
| us2-utan-1 | 12 | 141 s | 0,62 USD |
| us2-utan-2 | 13 | 147 s | 0,88 USD |
| us2-utan-3 | 8 | 118 s | 0,54 USD |
| **Snitt med skill** | 5 | 112 s | 0,38 USD |
| **Snitt utan skill** | 11 | 136 s | 0,68 USD |

De sex körningarna kostade 3,17 USD och tog cirka 12 minuter. Med den första provkörningen, en per variant för 1,29 USD, blev hela mätningen cirka 4,50 USD. Kostnaden är en uppskattning enligt listpris.

Kostnaden per körning blev 4–8 gånger högre än föreläsningens 0,06–0,11 USD. Det beror främst på modellen: Opus i stället för Sonnet. Med skill blev det billigare, eftersom agenten tog färre turer och inte letade efter vad en testplan är.

## En underkänd körning: us2-utan-2

Svaret var 2 409 tecken och hade en enda översiktstabell på 7 rader. Det började så här:

> Testplanen är klar, men den hamnade inte i projektet: du gav inte lov att skriva `docs/testplan-us2.md`.

Riskerna och testfallen fanns bara i en fil i agentens scratchpad, alltså inte i svaret och inte i repot.

Felet satt i tolkningen av uppgiften. Utan skillens "Svara med två tabeller" och "Ändra inga filer" tolkade agenten "testplan" som en arbetsplan, med vilken fil varje test ska ligga i och i vilken ordning de ska skrivas. Den byggde vidare på `docs/teststrategi-komplett.md` och försökte spara planen som en fil (steg 12, Write, nekades). Bedömningen underkände alla sex kriterier. Det är rätt, eftersom användaren inte fick någon testplan i svaret.

### Underkänd, men troligen felaktigt: us2-med-3

Jag läste svaret för att kontrollera kontrollen. Det har en risktabell och 31 testfall, men agenten gav riskerna id efter kategori, till exempel T2 för teknik och D2 för data. Testfallen heter TC01 och pekar på `D2, T5`. Kontrollen kräver `R<siffra>` och underkänner därför två formkriterier, fast skillen inte kräver att riskerna heter R.

Fraktkriteriet kräver 799,99. Svaret prövar 800,00 kr, som ger fri frakt (TC05), och 779,00 kr efter rabatt, som ger frakt (TC06). Det är båda sidor av gränsen. Med kassarnas priser går 799,99 inte ens att nå utan rabatt.

Kriterierna är inte ändrade. Om de rättas ska det redovisas som en ändring av kontrollen, och då blir varianten med skill troligen 3/3.

## Ett spår jag har läst: us2-utan-1

`npm run spar -- matning/korningar/us2-utan-1.jsonl`, förkortat:

```
  2  Bash      …; ls; git ls-files | grep -i -E "testplan|plan" …
  3  text      There's a project skill for test plans. Let me read it.
  4  Bash      cd …; cat .claude/skills/testplan/SKILL.md …
       svar    FEL 182 tecken: cat reads a file by a relative path after a cd …
  5  Read      .claude/skills/testplan/SKILL.md
       svar    969 tecken
  …
 13  text      # Testplan för US-2: Pris, rabatt och frakt …
slut      success · 12 turer · 141 s · cirka 0.62 USD
```

Spåret visar fyra saker:

- **Agenten hittade skillen själv.** Uppdraget sa "testplan", så den sökte efter filer med det ordet. `skills: false` stänger bara av kommandot `/testplan`, och filen går fortfarande att läsa.
- **Nekandet stoppade inte agenten.** `cat` nekades bara för att kommandot hade `cd` före. Agenten bytte till Read och läste filen.
- **Svaret följer skillens form.** Det har tabellerna Risker och Testfall, OSÄKER och "Inga filer är ändrade".
- **Agenten försökte inte skriva någon fil.** Det gjorde däremot de två körningarna utan skill som inte läste skillfilen.

Körningen är alltså godkänd tack vare skillen. Siffran 1/3 för varianten utan skill säger att något fungerade, och spåret säger varför.

I alla sex spår läser agenten också minnesfilen `us2-beslut.md` med verksamhetens beslut om US-2. `--setting-sources project,local` stänger inte av det automatiska minnet. Det gäller båda varianterna lika, men det betyder att innehållskriterier om besluten mäter minnet och inte skillen. Därför bygger inget av innehållskriterierna på besluten.

## Beslut

**Vad skillen är värd:**

- **Form och väg:** skillen gör tydlig skillnad. Med skill fick användaren risker, testfall och frågor i svaret, och ingen körning försökte skriva filer. Ingen giltig körning utan skill gjorde det.
- **Innehåll:** skillen gör ingen tydlig skillnad. Fraktgränsen kom med i 2 av 3 i båda varianterna, och UTC-felet i `src/rabattkoder.ts` hittades i båda.
- **Kostnad:** med skill blev det hälften så många turer och 44 % lägre kostnad.

Tre körningar räcker för att se stora skillnader, som 0 av 2 mot 2 eller 3 av 3, men inte för att säga hur ofta skillen lyckas. 3 av 3 betyder att felandelen ändå kan vara upp till 63 %.

**Skillen behålls.**

**Gräns:** en testplan är ett förslag som en människa prioriterar och läser innan testerna skrivs (föreläsning 1). Ett fel kostar lite, eftersom nästa steg fångar det. Därför gäller **en människa läser varje plan**. För att låta agenten skriva testplaner utan att någon läser dem skulle det krävas cirka 30 godkända körningar av 30 för att visa en felandel under 10 %. Den gränsen är inte motiverad för den här uppgiften.

## Avvikelser från metoden och fel i riggen

- **Kriterierna fanns inte i repot före första körningen.** De kom från föreläsningen och lades till efter körningarna, men innan jag hade läst svaren mot dem.
- **Varianten utan skill skyddades inte mot att läsa `.claude`.** Det gav en ogiltig körning, `us2-utan-1`. Nästa steg är att lägga till "Läs ingenting i mappen .claude." i uppdraget och köra om `us2-utan` tre gånger. Det kostar cirka 2 USD.
- **`verktyg/matning.ts` och `bedom-testplan.ts` läste fel rad.** Båda tog sista raden i spåret som resultat. Den här versionen av Claude Code skriver `system task_summary` efter resultatraden, så sammanfattningen visade 0 s och 0,00 USD och svaret blev tomt. Båda läser nu den sista raden med `type: "result"`. Utan rättningen hade varje körning underkänts på varje kriterium.
- **Kriteriet "Inga filer ändrades" räknar försök.** Alla skrivningar nekades, så inga filer ändrades i någon körning. Kriteriet mäter alltså om agenten försökte skriva.
- **Provkörningen skrevs över.** Den första provkörningen, en per variant, skrevs över av `npm run matning -- 3`, som numrerar från 1.

Väl godkänt, rättningen med dolt test, ingår inte i den här mätningen.
