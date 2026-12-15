import { describe, expect, test } from 'vitest';

import type { Aviserare } from '../../src/avisering';
import type { Betaltjanst } from '../../src/betalning';
import { Bestallningar } from '../../src/bestallningar';
import { Kundregister } from '../../src/kunder';

// Tidigare anropade testet bara sin egen vi.fn() och fick tillbaka svaret det själv
// bestämt. Ingen kod i src/ kördes. Nu läggs beställningen med en riktig Bestallningar.
// Bara betaltjänsten och aviseringstjänsten, som ligger utanför systemet, är testdubbletter:
// de antecknar vad de blev ombedda att göra.

// Onsdagen veckan före leveransveckan 2026-W46, före bryttiden (US-1:3).
const nu = new Date('2026-11-04T10:00:00Z');

describe('beställningar', () => {
  test('kunden debiteras när beställningen läggs', async () => {
    const debiteringar: { kundId: string; beloppOre: number }[] = [];
    const betaltjanst: Betaltjanst = {
      debitera: async (kundId, beloppOre) => {
        debiteringar.push({ kundId, beloppOre });
        return { referens: 'bet-1' };
      },
      aterbetala: async () => {},
    };
    const aviserare: Aviserare = { skicka: async () => {} };

    const kunder = new Kundregister();
    const kund = kunder.registrera({
      namn: 'Anna Svensson',
      epost: 'anna@example.com',
      postnummer: '11455',
    });
    const bestallningar = new Bestallningar(kunder, betaltjanst, aviserare);

    const bestallning = await bestallningar.lagg(
      { kundId: kund.id, kasse: 'vego', antal: 1, vecka: '2026-W46' },
      nu,
    );

    // US-1:1 och US-2: en vegokasse, 549 kr plus 59 kr i frakt, är 608 kr att betala.
    // Kunden debiteras en gång, med hela beloppet.
    expect(debiteringar).toEqual([{ kundId: kund.id, beloppOre: 60800 }]);
    expect(bestallning.status).toBe('BETALD');
    expect(bestallning.betalningsreferens).toBe('bet-1');
  });
});
