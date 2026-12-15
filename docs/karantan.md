# Karantän

Tester som är röda ibland utan att koden har ändrats, där orsaken är visad men rättningen
väntar. Mätt 2026-12-15 med `npm run upprepa -- 20 <testfil>`, i fast och i slumpad ordning
(`--sequence.shuffle`).

| Test | Orsak | Röda av 20 | Ansvarig | Åtgärdas senast |
|------|-------|-----------|----------|-----------------|
| `tests/instabila/avisering.test.ts`: kunden får ett meddelande när beställningen är lagd | Väntar fast tid. `lagg()` skickar meddelandet utan att vänta på det, och den simulerade aviseringstjänsten tar 60–140 ms. Testet väntar 120 ms, så meddelandet hinner inte fram i ungefär en fjärdedel av körningarna. | 4 (fast ordning), 10 (slumpad) | Patrik Åkerlund | 2026-12-29 |
| `tests/instabila/betalning.test.ts`: en beställning blir betald och får en betalningsreferens | Externt beroende. Testet använder `SimuleradBetaltjanst()` utan inställningar, som låter bli att svara i 15 procent av anropen. | 2 (fast ordning), 3 (slumpad) | Patrik Åkerlund | 2026-12-29 |

## Hur orsaken visades

Varje orsak prövades genom att hålla fast det som varierar, i kopior av testet utanför repot.

- **Avisering:** med meddelandet låst till 60–110 ms var 0 av 20 körningar röda. Låst till
  125–140 ms var 20 av 20 röda.
- **Betalning:** med `felandel: 0` var 0 av 20 körningar röda. Med `felandel: 1` var 20 av 20
  röda.

## Föreslagen rättning

- **Avisering:** en testdubblett som sparar meddelandet direkt, så att testet inte behöver vänta.
- **Betalning:** testet bestämmer själv om betaltjänsten svarar. Ett test när den svarar, och
  ett när den inte svarar: då får kunden `BETALTJANST_SVARAR_INTE` och ingen beställning skapas.

När ett rättat test har gett 0 röda av 20 flyttas det till `tests/enhet` och tas bort ur
listan.

## Rättat och flyttat tillbaka

- `tests/instabila/kundregister.test.ts`: delat tillstånd. Tre tester delade `standardregister`,
  och test två och tre var röda när test ett inte hade körts först (0 av 20 i fast ordning,
  9 av 20 i slumpad). Visat genom att köra varje test ensamt: test två och tre var röda 5 av
  5 gånger, test ett 0 av 5. Ersatt av `tests/enhet/kundregister.test.ts`, där varje test
  skapar sitt eget register: 0 av 20 i slumpad ordning. I fast ordning var den första mätningen
  1 av 20 röd. Felet gick inte att få fram igen: 0 av 40 körningar där utskriften sparades, och
  0 av 20 i en ny mätning.

## Regler

- Ett test står här i högst två veckor.
- Testet körs fortfarande, men det stoppar inte en ändring. Testerna i `tests/instabila` körs
  med `npm run test:instabila`, inte med `npm test`.
- När datumet har passerat rättas testet eller tas bort, med skäl.
