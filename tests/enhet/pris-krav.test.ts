import { describe, expect, test } from 'vitest';

import { hittaKasse, summera } from '../../src/pris';

// Prisberäkningar som tidigare testades genom webbsidan (tests/e2e/pris.spec.ts).
// Det är uträkningar i en funktion, så de testas här i stället.
// Beloppen kommer ur kraven (US-2) och det verksamheten vet, inte ur koden.
// Alla belopp i ören: 549 kr skrivs 54900.

describe('kassens pris plus frakt (US-2:1, US-2:5)', () => {
  test.each([
    ['snabb', 40000, 45900],
    ['vego', 54900, 60800],
    ['familj', 69900, 75800],
  ])('en %s-kasse: delsumma %i öre och att betala %i öre med 59 kr i frakt', (id, delsumma, attBetala) => {
    const summering = summera(hittaKasse(id), 1, 0);
    expect(summering.delsummaOre).toBe(delsumma);
    expect(summering.fraktOre).toBe(5900);
    expect(summering.attBetalaOre).toBe(attBetala);
  });

  test('två vegokassar kostar 1 098 kr och får fri frakt', () => {
    const summering = summera(hittaKasse('vego'), 2, 0);
    expect(summering.delsummaOre).toBe(109800);
    expect(summering.fraktOre).toBe(0);
    expect(summering.attBetalaOre).toBe(109800);
  });

  test('tre familjekassar kostar 2 097 kr', () => {
    expect(summera(hittaKasse('familj'), 3, 0).delsummaOre).toBe(209700);
  });
});

describe('momsen på kvittot', () => {
  // Flyttat från e2e-testet "momsen visas på kvittot", med samma förväntade värde: 72,96 kr.
  // Värdet är dagens beteende (608,00 kr × 12 / 100), inte kravet. Enligt US-2:6 och
  // verksamheten punkt 4 ska momsen vara 608,00 kr × 12 / 112 = 65,14 kr.
  // Se risk R7 och TF-14 i docs/teststrategi.md.
  test('en vegokasse med frakt, 608,00 kr, visar 72,96 kr i moms (dagens beteende)', () => {
    expect(summera(hittaKasse('vego'), 1, 0).momsOre).toBe(7296);
  });
});
