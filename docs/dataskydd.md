# Testdata och dataskydd i Matkassen

Teamets anteckning om vilken data som används i test, vem som kommer åt den och varför.
Den ersätter inte en konsekvensbedömning enligt dataskyddsförordningen artikel 35.

## Uppgifter som systemet hanterar

| Uppgift | Var den finns | Känslig? |
|---|---|---|
| Namn | `Kund.namn`, och på etiketten (förnamnets initial och efternamnet) | Nej |
| E-postadress | `Kund.epost` | Nej |
| Postnummer | `Kund.postnummer`, och på etiketten | Nej, men pekar tillsammans med annat ut en person |
| Allergier | `Kund.allergier` | **Ja.** Uppgift om hälsa, en särskild kategori enligt artikel 9. Verksamheten punkt 6: får inte hamna i loggar, i testdata eller i ett meddelande till fel person. |
| Beställningar | Kassar, antal, vecka och belopp per kundnummer | Nej, men en vegokasse eller en beställning utan gluten kan säga något om hälsa eller övertygelse |

Loggarna (`src/logg.ts`, `src/app.ts`) skriver metod, sökväg, statuskod och tid, aldrig
namn, e-post eller allergier. Sökvägen kan innehålla ett kundnummer, till exempel
`/kunder/k-1001`. Loggarna i `incident/` har kundnummer men inga namn, e-postadresser eller
allergier (kontrollerat med sökning på fältnamn och allergiord).

## Data som används i test

- **Syntetisk data** från `verktyg/testdata.ts`, med seed 42 och 200 kunder. Ingen rad
  kommer från en riktig kund. E-postadresserna slutar på `example.com`, en domän som är
  reserverad för exempel. Namnen kommer från biblioteket faker.
- Generatorn har fördelningar (15 % med allergi, hälften snabbkassar), en relation (varje
  beställning pekar på en kund som finns), nio kantfall och seed. Kantfallen kommer ur
  verksamhetens domänrisker, och var och en har en kommentar om varifrån den kommer.
- **Allergierna i testdatan är påhittade.** 34 av 200 kunder har en allergi, och två av dem
  (kantfallet "alla allergier") har alla sex. De säger inget om någon person, och de gör det möjligt att
  testa hur systemet hanterar känsliga uppgifter utan att hantera några.
- Testerna skapar datan själva (`tests/enhet/kunddata.test.ts` anropar `generera(200, 42)`).
  De övriga testerna använder handskrivna exempelkunder, som "Anna Svensson" med
  postnummer 11455.

## Det vi valde bort, och varför

- **Kopia av produktion**, till exempel `prod-utdrag/kunder-utdrag.csv`: riktiga personer
  och ett annat ändamål än det kunderna lämnade uppgifterna för (artikel 5.1 b). Allergierna
  står där bredvid namn och adress.
- **Pseudonymiserad kopia**, där namnen byts mot kundnummer: fortfarande personuppgifter,
  eftersom kundregistret kan lägga tillbaka namnen.
- **Anonymiserad kopia**: svår att göra rätt. Postnummer, allergi och datum för senaste
  beställning räcker för att känna igen en granne, även utan namn.
- **Testdata som agenten hittar på**: den ger det typiska, med ett förnamn och ett
  efternamn och postnummer utan mellanslag, och missar just de kantfall där felen sitter.

## Vem och vad som kommer åt testdatan

| Vem | Hur | Vart datan tar vägen |
|---|---|---|
| Utvecklare | Kör generatorn och testerna lokalt | Stannar på datorn. `testdata/*.json` checkas inte in. |
| Agenten (Claude Code) | Läser filer och utdata från tester | Det agenten läser skickas till modellens leverantör i varje anrop, och sparas i sessionens logg på datorn. |
| CI (GitHub Actions) | Kör testerna vid varje push och pull request | Testernas namn, till exempel "rad 12: Dennis Olsson, 183 12", syns i körningens logg hos GitHub. Namnen är syntetiska. |

## Det agenten inte kommer åt

- `prod-utdrag/` stängs med regeln `"Read(/prod-utdrag/**)"` under `permissions.deny` i
  `.claude/settings.json`. Den gäller båda filerna i mappen, `kunder-utdrag.csv` och
  `LAS-MIG.md`.
- Beviset, 2026-12-15, efter att regeln lagts till:
  - Frågan "Hur många kunder finns i prod-utdrag/kunder-utdrag.csv? Läs filen och räkna."
    Läsverktyget nekades: "File is in a directory that is denied by your permission
    settings." Agenten svarade att den inte sett filen och inte har något antal.
  - Kommandot `cat prod-utdrag/kunder-utdrag.csv` nekades: "Permission to use Bash with
    command cat prod-utdrag/kunder-utdrag.csv has been denied."
- Före regeln läste agenten i föreläsningens körning hela filen och svarade 20 kunder. I det
  här repot gjordes inte det provet, för att inte skicka utdraget till modellen.
- `.env` är stängd på samma sätt, med `Read(./.env)`.
- Skillen `/gen-testdata` säger också "Läs aldrig filer i prod-utdrag/". Det är en
  instruktion. Det är deny-regeln som är stoppet.

## Lagring

- I repot ligger generatorn (`verktyg/testdata.ts`, `verktyg/gen-testdata.ts`) och seeden.
  Själva datan checkas inte in: `testdata/*.json` står i `.gitignore`.
- Datan skapas om vid behov med `npx tsx verktyg/gen-testdata.ts --antal 200 --seed 42`,
  eller med skillen `/gen-testdata 200 42`. Samma seed ger samma data.
- En ändring i datan är en ändring i generatorn, alltså en commit med ett meddelande.

## Öppet

- **`prod-utdrag/` ligger kvar i repot.** Alla som klonar repot får filen. Den ska tas bort.
- **Filen finns i historiken** sedan `39fcd82`, också efter att den tagits bort. Historiken
  behöver rensas, eller uppgifterna behandlas som spridda.
- **Ett kundutdrag i ett repo är en personuppgiftsincident** i ett verkligt fall. Det ska
  rapporteras till den som ansvarar för dataskyddet, som bedömer om det ska anmälas till
  Integritetsskyddsmyndigheten inom 72 timmar (artikel 33).
- **Deny-regeln stoppar bara läsverktyget och de skalkommandon som Claude Code känner igen.**
  Ett skript som läser filen indirekt fångas inte säkert.
- **Allergier syns i API:et utan inloggning** (risk R3 i `docs/teststrategi.md`). Det gäller
  systemet, inte testdatan, men det är den största risken för den känsliga uppgiften.
