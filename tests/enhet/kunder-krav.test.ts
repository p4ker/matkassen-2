import { describe, expect, test } from 'vitest';

import { Kundregister, type NyKund } from '../../src/kunder';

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
