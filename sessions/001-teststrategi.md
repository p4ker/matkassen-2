# Sessionslogg 2026-12-14: Teststrategi (arbete 1)

## Läget

Arbete 1, teststrategin, är klart och committat (`a139ea1`, `1947a77`, `d427f5a`). Sektion 1 i mallen i
`docs/kursprojekt-D3.md` är ifylld. Inga tester är skrivna och ingen kod är ändrad.
Arbete 2–6 är inte påbörjade.

Filer som skapades eller ändrades under passet:

- `.claude/skills/testplan/SKILL.md`: skill som tar fram risker och testfall för en user story.
- `docs/krav-verksamheten.md`: det verksamheten vet om Matkassen, punkt 1–8.
- `docs/teststrategi-komplett.md`: alla risker och testfall för US-1 till US-4
  (53 risker, 143 testfall) med frågor till verksamheten och svar.
- `docs/teststrategi.md`: den förenklade strategin som lämnas in. 20 risker, 4 regler med
  gränsvärden, 30 testfall, det vi inte testar och frågor till verksamheten med svar.
  Kolumnen Nivå är tom och fylls i under arbete 2.
- `docs/kursprojekt-D3.md`: sektion 1 i mallen ifylld.

## Vad som fungerade, med bevis

- `npm install` gick igenom efter att install-skriptet för esbuild godkänts
  (`npm install-scripts approve esbuild`, `npm rebuild esbuild`).
- `npm test`: 5 testfiler, 15 tester, alla gröna.
- `npm run fordelning`: 11 enhetstester (38 %), 4 integrationstester (14 %) och
  14 e2e-tester (48 %). Pyramiden är omvänd. Det är utgångsläget "före" för sektion 2.
- `npm run test:tackning`: 71,92 % av raderna och 51,17 % av grenarna. Lägst täckning har
  `rabattkoder.ts` (20 % av raderna), `leverans.ts` (48 %) och `bestallningar.ts`
  (20 % av grenarna).
- Skillen `testplan` kördes på US-3, US-1, US-2 och US-4. Den gav risker, gränsvärden,
  testfall och frågor till verksamheten för varje story.
- Agenten hittade fel genom att läsa koden mot kraven och kontraktet. Felen är inte
  verifierade med tester än:
  - `leverans.ts`: bryttiden räknas som måndag 00.00 UTC, inte svensk tid.
  - `pris.ts`: frakten använder `>` i stället för `>=` vid 800 kr, och momsen räknas som
    12 / 100 i stället för 12 / 112.
  - `kunder.ts`: `EPOST_FINNS` ger 400 i stället för 409, postnummer med mellanslag
    avvisas, och etiketten kraschar för namn med ett ord.
  - `bestallningar.ts`: två samtidiga avbokningar kan ge två återbetalningar, och ett fel
    från aviseringstjänsten fångas inte.
  - Inget anrop kräver inloggning, och id:n går i följd.
- Befintliga tester som inte kan fallera eller låser fast fel:
  - `tests/e2e/pris.spec.ts` förväntar sig momsen 72,96 kr. Den ska vara 65,14 kr.
  - `tests/enhet/pris.test.ts`: momstestet räknar med samma formel som koden, testet
    "noll kassar" passerar även utan fel, och frakttestet testar inte gränsen 800 kr.

## Vad som återstår

- Kontrollera meningen i mallen om att agenten markerade risker som osäkra innan
  verksamhetens uppgifter fanns.
- Arbete 2: fyll i kolumnen Nivå i `docs/teststrategi.md`, och skriv enhetstesterna,
  integrationstesterna ur kontraktet och e2e-flödena. Förslag finns i sessionen:
  - enhetstester för risk 1, 5, 7, 8, 9 och 10
  - elva integrationstester för `POST /kunder`, `POST /bestallningar` och
    `DELETE /bestallningar/{id}`
  - fyra e2e-flöden
- Ändringar i kontraktet som besluten kräver: inloggning och nekad åtkomst,
  `Idempotency-Key`, 502 vid avbokning, `OGILTIGA_ALLERGIER`,
  `POST /bestallningar/forhandsvisning` och en felkod för för långa namn.
- Öppna frågor till verksamheten:
  - hur inloggningen ska fungera
  - hur hög toppen är söndag kväll
  - hur en kund avregistrerar sig
  - vilken felkod ett för långt namn ska få
- `npm audit` rapporterade 6 sårbarheter (5 måttliga, 1 kritisk). De är inte åtgärdade.
- Install-skriptet för fsevents är inte godkänt. Det är valfritt och påverkar inte testerna.

## Beslut

- Svar på de öppna frågorna för US-1 till US-4 togs 2026-12-13. De finns under "Frågor till
  verksamheten" i `docs/teststrategi.md` och `docs/teststrategi-komplett.md`. De viktigaste
  besluten:
  - Bryttiden är allt före måndag 00.00.00 svensk tid.
  - Beställningar och kunder ska finnas kvar efter en omstart.
  - Inloggning krävs, och kunden ser och avbokar bara sitt eget.
  - Dubbel debitering stoppas med `Idempotency-Key`, och dubbel återbetalning med
    betalningsreferensen som nyckel.
  - Betaltjänsten får 10 sekunder.
  - Allergier visas bara för packningen och kunden själv.
  - Etiketten skriver ett namn med ett ord helt med stora bokstäver, och annars initialen
    följd av övriga ord.
  - Ett halvt öre avrundas uppåt.
- Teststrategin som lämnas in är ett urval på 20 risker. Den blandar 11 risker från
  verksamheten och 9 som agenten hittade. Den kompletta strategin finns kvar som underlag
  men refereras inte från den inlämnade.
- 16 risker har testfall. Risk 17–20 testas inte: belastningen väntar på en siffra från
  verksamheten, och de övriga har värde 2.
- Betaltjänstens tidsgräns togs bort ur urvalet. Dubbel debitering och dubbel återbetalning
  täcker det värsta utfallet.
- Inga nya e2e-tester i strategin. Nivån för varje testfall bestäms i arbete 2.
