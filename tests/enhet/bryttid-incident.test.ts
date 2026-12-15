import { describe, expect, test } from 'vitest';

import type { Aviserare } from '../../src/avisering';
import type { Betaltjanst } from '../../src/betalning';
import { Bestallningar } from '../../src/bestallningar';
import { Fel } from '../../src/fel';
import { Kundregister } from '../../src/kunder';
import { arForeBryttid, kommandeVeckor } from '../../src/leverans';

// Regressionstest för incidenten natten mot måndag 9 november 2026 (docs/incident.md).
// Plocklistan för 2026-W46 skapades måndag 00.00.00 svensk tid (2026-11-08T23:00:00Z),
// men beställningar till veckan godtogs fram till 01.00 svensk tid. Sju kunder
// debiterades för kassar som inte kom med på plocklistan.
//
// Facit kommer ur verksamhetens beslut för R1 (docs/teststrategi.md, TF-1 och TF-2):
// allt före måndag 00.00.00 svensk tid godtas, samma tidpunkt som plocklistan skapas.
// Svensk tid är UTC+1 på vintern och UTC+2 på sommaren.

// Kunden k-2764 beställde en snabbkasse till W46 kl. 00.11.09 svensk tid
// (incident/*.jsonl, korrelations-id req-f83605).
const k2764Bestallde = new Date('2026-11-08T23:11:09Z');

function uppsattning() {
  const debiteringar: { kundId: string; beloppOre: number }[] = [];
  const betaltjanst: Betaltjanst = {
    debitera: async (kundId, beloppOre) => {
      debiteringar.push({ kundId, beloppOre });
      return { referens: `bet-${debiteringar.length}` };
    },
    aterbetala: async () => {},
  };
  const meddelanden: string[] = [];
  const aviserare: Aviserare = {
    skicka: async (_kundId, text) => {
      meddelanden.push(text);
    },
  };
  const kunder = new Kundregister();
  const kund = kunder.registrera({
    namn: 'Testkund Incident',
    epost: 'testkund@example.com',
    postnummer: '11455',
  });
  const bestallningar = new Bestallningar(kunder, betaltjanst, aviserare);
  return { kund, bestallningar, debiteringar, meddelanden };
}

describe('bryttiden är måndag 00.00.00 svensk tid (incidenten 9 november 2026)', () => {
  test('k-2764: en beställning till W46 kl. 00.11 svensk tid avvisas, utan debitering och utan att hamna på plocklistan', async () => {
    const { kund, bestallningar, debiteringar, meddelanden } = uppsattning();

    const forsok = bestallningar.lagg(
      { kundId: kund.id, kasse: 'snabb', antal: 1, vecka: '2026-W46' },
      k2764Bestallde,
    );

    await expect(forsok).rejects.toBeInstanceOf(Fel);
    await expect(forsok).rejects.toMatchObject({ message: 'BRYTTID_PASSERAD' });
    expect(debiteringar).toEqual([]);
    expect(meddelanden).toEqual([]);
    expect(bestallningar.plocklista('2026-W46')).toEqual([]);
  });

  test('k-2764: W46 visas inte längre som en vecka att beställa till', () => {
    expect(kommandeVeckor(k2764Bestallde)).not.toContain('2026-W46');
  });

  test.each([
    ['TF-1: söndag 23.59.59 svensk tid godtas', '2026-11-08T22:59:59Z', true],
    ['söndag 23.59.30 svensk tid godtas', '2026-11-08T22:59:30Z', true],
    ['TF-2: måndag 00.00.00 svensk tid är för sent', '2026-11-08T23:00:00Z', false],
    ['måndag 00.59.59 svensk tid är för sent', '2026-11-08T23:59:59Z', false],
  ])('vintertid, W46: %s', (_namn, tid, godtas) => {
    expect(arForeBryttid(new Date(tid), '2026-W46')).toBe(godtas);
  });

  test.each([
    ['söndag 23.59.59 svensk tid godtas', '2026-07-05T21:59:59Z', true],
    ['måndag 00.00.00 svensk tid är för sent', '2026-07-05T22:00:00Z', false],
    ['måndag 01.30 svensk tid är för sent', '2026-07-05T23:30:00Z', false],
  ])('sommartid, W28 (måndag 6 juli 2026): %s', (_namn, tid, godtas) => {
    expect(arForeBryttid(new Date(tid), '2026-W28')).toBe(godtas);
  });
});
