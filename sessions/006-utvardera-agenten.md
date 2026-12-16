# Sessionslogg 2026-12-16: Utvärdera agenten (arbete 6)

## Läget

Arbete 6 är klart för godkänt. Skillen `testplan` är mätt mot ett uppdrag utan skill, med tre körningar per variant. Körningarna är bedömda i kod och dokumenterade:

- Resultatet står i `docs/matning.md`.
- Avsnitt 6 i mallen i `docs/kursprojekt-D3.md` är ifyllt.

Väl godkänt, rättningen med dolt test, är medvetet inte gjord. "Arbetssättet i ett team" i mallen är fortfarande tom.

Allt utom den här loggen är committat till och med `98d1049`. Sex commits är inte pushade (`main` ligger före `origin/main`), så CI har inte kört dem än. Taggen `inlamning` finns inte.

Läget vid slutet:
- `npm test`: 270 gröna (14 filer).
- lint och typecheck utan fel.

Ingen kod i `src/` eller `tests/` ändrades under passet.

Filer som skapades eller ändrades:

- `matning/uppgifter.json` (`af59976`): uppgiften `us2-med` med `/testplan US-2` och `us2-utan` med ett eget uppdrag och `skills: false`.
- `verktyg/matning.ts` (`c7196c9`): letar upp raden med `type: "result"` i stället för att ta sista raden.
- `matning/bedom-testplan.ts` (`fa94294`, rättad i `e658659`): kriterierna, med samma rättning av resultatraden.
- `docs/matning.md` (`c3e68ac`): utvärderingen.
- `docs/kursprojekt-D3.md` (`98d1049`): avsnitt 6 ifyllt.

## Vad som fungerade, med bevis

- **Mätningen.** `npm run matning -- 3` gav sex körningar med `success`. Spåren ligger i `matning/korningar/us2-{med,utan}-{1,2,3}.jsonl`.
- **Resultat från `npx tsx matning/bedom-testplan.ts`:**
  - Med skill klarar 2 av 3 alla kriterier.
  - Utan skill klarar 1 av 3, och 0 av 2 när den ogiltiga körningen räknas bort.
  - Störst skillnad gav "Inga filer ändrades": 3/3 mot 1/3. Det gjorde även OSÄKER och momsen. Frakten blev 2/3 i båda varianterna.
- **Tid och kostnad:** med skill i snitt 5 turer, 112 s och 0,38 USD per körning. Utan skill i snitt 11 turer, 136 s och 0,68 USD. Hela mätningen kostade cirka 4,50 USD enligt listpris, med provkörningen inräknad.
- **Kontroll i spåret att varianten utan skill inte läste skillfilen.**
  - `us2-utan-1` läste `.claude/skills/testplan/SKILL.md`. Agenten sökte efter "testplan" med `git ls-files`. `cat` nekades, men Read gick igenom.
  - `us2-utan-2` och `us2-utan-3` läste den inte (`npm run spar`, `grep` i spåren).
- **Kontrollen av kontrollen.** Jag läste de underkända svaren:
  - **`us2-med-3` är troligen felaktigt underkänd.** Riskerna heter T2 och D2 i stället för R1. Frakten prövas med 800,00 och 779,00 kr och inte med 799,99.
  - **`us2-utan-2` är rätt underkänd.** Agenten tolkade uppgiften som en arbetsplan och försökte skriva `docs/testplan-us2.md`. Svaret innehöll ingen testplan.
- **Fel i riggen hittat genom att siffrorna såg orimliga ut.** Verktyget visade "task_summary · ? turer · 0 s · 0.00 USD". Orsaken var att den här versionen av Claude Code skriver en `system task_summary`-rad efter resultatraden. Samma fel fanns i `bedom-testplan.ts` och hade underkänt alla körningar på alla kriterier. Efter rättningen stämmer verktygets siffror med resultatraderna i spåren.

## Det som inte gick enligt metoden

- Kriterierna lades i repot efter körningarna, men innan svaren lästes mot dem.
- Uppdraget utan skill saknade "Läs ingenting i mappen .claude." Det gav en ogiltig körning, `us2-utan-1`.
- Alla körningar läste minnesfilen `us2-beslut.md`. `--setting-sources project,local` stänger inte av det automatiska minnet.
- Den första provkörningen, en per variant, skrevs över av mätningen med tre körningar.

Allt detta står i `docs/matning.md`.

## Vad som återstår

- Pusha de sex commitsen och se att CI blir grönt.
- Fyll i "Arbetssättet i ett team" i mallen.
- Tagga repot `inlamning` med grönt `npm test`, och lämna in mallen som PDF.
- **Valfritt, för en bättre mätning:**
  - Lägg till "Läs ingenting i mappen .claude." i `us2-utan` och kör om den varianten 3 gånger, cirka 2 USD. Användaren valde "inte nu".
  - Rätta kriterierna så att risk-id och fraktgränsen känns igen oavsett form, och redovisa ändringen. Användaren valde "inte nu".
- **Från tidigare arbeten:**
  - Rabattkodernas sista dag räknas i UTC (`src/rabattkoder.ts:33`).
  - TF-3 och TF-10 är inte skrivna.
  - Verksamheten har inte beslutat om de sju kunderna och om tidszonen i US-1 och US-4.
  - Testerna i karantän ska rättas senast 2026-12-29.
  - CI-steget för `test:instabila` är inte gjort.
  - Frågan om rabattprocentsatser är obesvarad.
  - `prod-utdrag/` ligger kvar i repot och historiken.

## Beslut

- Uppgiften är `/testplan US-2`, som i föreläsningen. Uppgifterna är skrivna av användaren.
- Inlämningen siktar på godkänt. Väl godkänt görs inte.
- Skillen `testplan` behålls. Den gör tydlig skillnad för form och väg men inte för innehåll.
- Gränsen för uppgiften: en människa läser och prioriterar varje testplan. Att låta agenten arbeta utan att någon läser kräver cirka 30 godkända körningar av 30, och det är inte motiverat för ett förslag som nästa steg ändå granskar.
- Kriterierna ändrades inte efter att svaren lästs. Felbedömningen av `us2-med-3` redovisas i stället.
