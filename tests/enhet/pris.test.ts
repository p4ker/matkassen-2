import { describe, expect, test } from 'vitest';

import { delsumma, frakt, hittaKasse, momsDel, rabatt, summera } from '../../src/pris';

// Förväntade resultat räknas ur kraven (krav/user-stories.md) och det verksamheten vet
// (docs/krav-verksamheten.md), inte ur koden. Belopp i ören: 549 kr skrivs 54900.

const vego = hittaKasse('vego');

describe('pris', () => {
  test('två vegokassar', () => {
    // US-2:1: delsumman är kassens pris gånger antalet. 2 × 549 kr = 1 098 kr.
    expect(delsumma(vego, 2)).toBe(109800);
  });

  // US-1:2: färre än 1 eller fler än 3 kassar avvisas med OGILTIGT_ANTAL.
  // Tidigare stod kontrollen i catch och kördes bara om koden redan sa nej.
  // toThrow kräver felet: med kontrollen borttagen blir testet rött.
  test('noll kassar går inte att beställa', () => {
    expect(() => delsumma(vego, 0)).toThrow('OGILTIGT_ANTAL');
  });

  test('fyra kassar går inte att beställa', () => {
    expect(() => delsumma(vego, 4)).toThrow('OGILTIGT_ANTAL');
  });

  test('20 procent rabatt på en vegokasse är 109,80 kr', () => {
    expect(rabatt(54900, 20)).toBe(10980);
  });

  test('549 kr inklusive moms innehåller 58,82 kr i moms', () => {
    // Verksamheten punkt 4: momsen är beloppet gånger 12 delat med 112.
    // 549,00 kr × 12 / 112 = 58,82 kr.
    expect(momsDel(54900)).toBe(5882);
  });

  test('frakten är 59 kr för små beställningar och fri för stora', () => {
    expect(frakt(50000)).toBe(5900);
    expect(frakt(100000)).toBe(0);
  });

  // Tidigare kontrollerades bara att det kom ett kvitto (toBeDefined).
  // Nu jämförs kvittot fält för fält med belopp räknade för hand ur US-2:
  // 549 kr, ingen rabatt, 59 kr frakt under 800 kr (US-2:5), att betala 608 kr,
  // och 608,00 kr × 12 / 112 = 65,14 kr i moms (US-2:6, verksamheten punkt 4).
  test('en vegokasse summeras till 608 kr, varav 65,14 kr moms', () => {
    expect(summera(vego, 1, 0)).toEqual({
      delsummaOre: 54900,
      rabattOre: 0,
      fraktOre: 5900,
      attBetalaOre: 60800,
      momsOre: 6514,
    });
  });
});
