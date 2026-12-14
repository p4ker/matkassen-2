import { describe, expect, test } from 'vitest';

import { Kundregister, etikett, type NyKund } from '../../src/kunder';

// Enhetstester skrivna ur kraven (US-3) och det verksamheten vet.
// Det förväntade resultatet kommer ur kravet, inte ur koden.
// Testfallens id:n och riskerna finns i docs/teststrategi.md.

function registrera(andring: Partial<NyKund>) {
  return new Kundregister().registrera({
    namn: 'Anna Svensson',
    epost: 'anna@example.com',
    postnummer: '11455',
    ...andring,
  });
}

function felkod(gor: () => unknown): string | undefined {
  try {
    gor();
  } catch (fel) {
    return (fel as { kod?: string }).kod;
  }
  return undefined;
}

describe('R9 postnummer med mellanslag (US-3:2, verksamheten punkt 2)', () => {
  test('TF-17 postnummer "114 55" godtas och sparas som 11455', () => {
    const kund = registrera({ postnummer: '114 55' });
    expect(kund.postnummer).toBe('11455');
  });

  test.each(['1145', '114555'])('TF-18 gränsvärde: postnummer %s avvisas med OGILTIGT_POSTNUMMER', (postnummer) => {
    expect(felkod(() => registrera({ postnummer }))).toBe('OGILTIGT_POSTNUMMER');
  });
});

// Beslut om etiketten: ett namn med ett ord skrivs helt med stora bokstäver.
// Annars skrivs det första ordets initial följd av alla övriga ord med stora bokstäver.
describe('R10 etiketten för namn med ett ord eller flera delar (US-3:6, verksamheten punkt 3)', () => {
  test('TF-19 namn med ett ord: "Madonna" ger MADONNA, 11455', () => {
    const kund = registrera({ namn: 'Madonna' });
    expect(etikett(kund)).toBe('MADONNA, 11455');
  });

  test('TF-20 efternamn i flera delar: "Anna von Essen" ger A. VON ESSEN, 11455', () => {
    const kund = registrera({ namn: 'Anna von Essen' });
    expect(etikett(kund)).toBe('A. VON ESSEN, 11455');
  });
});

describe('R12 gränsen för leveransområdet 10–19 (US-3:3)', () => {
  test.each(['09999', '20000'])('TF-23 gränsvärde: postnummer %s avvisas med UTANFOR_LEVERANSOMRADE', (postnummer) => {
    expect(felkod(() => registrera({ postnummer }))).toBe('UTANFOR_LEVERANSOMRADE');
  });

  test.each(['10000', '19999'])('TF-24 gränsvärde: postnummer %s godtas', (postnummer) => {
    expect(registrera({ postnummer }).postnummer).toBe(postnummer);
  });
});
