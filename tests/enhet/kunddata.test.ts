import { describe, expect, test } from 'vitest';

import { Kundregister, etikett } from '../../src/kunder';
import { hittaKasse, summera } from '../../src/pris';
import { generera } from '../../verktyg/testdata';

// Testet skapar sin data själv, med samma seed varje gång. Ingen rad kommer från en riktig kund.
const data = generera(200, 42);

describe('200 syntetiska kunder', () => {
  // Facit går inte att räkna för hand för 200 kunder. Testet kontrollerar det som ska gälla
  // för alla (US-3:1 och US-3:6): kunden får ett kundnummer, och etiketten börjar med stor
  // bokstav och slutar med fem siffror.
  test.each(data.kunder.map((kund, plats) => ({ rad: plats + 1, ...kund })))(
    'rad $rad: $namn, $postnummer $kantfall',
    (kund) => {
      const sparad = new Kundregister().registrera(kund);
      expect(sparad.id).toMatch(/^k-\d+$/);
      expect(etikett(sparad)).toMatch(/^\p{Lu}.*, \d{5}$/u);
    },
  );
});

describe('400 syntetiska beställningar', () => {
  test('varje beställning pekar på en kund som finns', () => {
    for (const bestallning of data.bestallningar) {
      expect(data.kunder[bestallning.kund]).toBeDefined();
    }
  });

  // US-2:5 och verksamheten punkt 5: fri frakt från 800 kr.
  test('ingen beställning på 800 kr eller mer betalar frakt', () => {
    for (const bestallning of data.bestallningar) {
      const kvitto = summera(hittaKasse(bestallning.kasse), bestallning.antal, 0);
      if (kvitto.delsummaOre >= 80000) expect(kvitto.fraktOre).toBe(0);
    }
  });
});
