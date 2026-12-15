import { describe, expect, test } from 'vitest';

import { hittaKasse, summera } from '../../src/pris';

// Tester mot de mutanter i src/pris.ts som överlevde mutationstestet.
// Varje förväntat resultat är räknat för hand ur krav/user-stories.md, openapi.yaml
// och docs/krav-verksamheten.md, inte ur koden. Belopp i ören: 549 kr skrivs 54900.

describe('kassarna i US-2', () => {
  // Tabellen i US-2 ger namn och pris för varje kasse.
  test.each([
    ['snabb', 'Snabbkassen', 40000],
    ['vego', 'Vegokassen', 54900],
    ['familj', 'Familjekassen', 69900],
  ])('kassen %s heter %s och kostar %i öre', (id, namn, prisOre) => {
    expect(hittaKasse(id)).toMatchObject({ id, namn, prisOre });
  });

  // openapi.yaml: en beställning på en kasse som inte finns avvisas med OKAND_KASSE.
  test('en kasse som inte finns ger OKAND_KASSE', () => {
    expect(() => hittaKasse('lyx')).toThrow('OKAND_KASSE');
  });
});

describe('rabatten räknas före frakt (US-2:2, US-2:5, US-2:6)', () => {
  // Två snabbkassar är 800 kr. VALKOMMEN20 ger 20 % rabatt, 160 kr.
  // Kvar efter rabatt är 640 kr, under 800 kr, så frakten är 59 kr.
  // Att betala: 800 − 160 + 59 = 699 kr. Moms: 699,00 × 12 / 112 = 74,89 kr.
  test('två snabbkassar med 20 % rabatt hamnar under 800 kr och betalar frakt', () => {
    expect(summera(hittaKasse('snabb'), 2, 20)).toEqual({
      delsummaOre: 80000,
      rabattOre: 16000,
      fraktOre: 5900,
      attBetalaOre: 69900,
      momsOre: 7489,
    });
  });

  // Två vegokassar är 1 098 kr. 20 % rabatt är 219,60 kr.
  // Kvar efter rabatt är 878,40 kr, 800 kr eller mer, så frakten är 0 kr.
  // Att betala: 1 098 − 219,60 = 878,40 kr. Moms: 878,40 × 12 / 112 = 94,11 kr.
  test('två vegokassar med 20 % rabatt ligger kvar över 800 kr och får fri frakt', () => {
    expect(summera(hittaKasse('vego'), 2, 20)).toEqual({
      delsummaOre: 109800,
      rabattOre: 21960,
      fraktOre: 0,
      attBetalaOre: 87840,
      momsOre: 9411,
    });
  });
});
