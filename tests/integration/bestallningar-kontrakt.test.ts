import { afterEach, describe, expect, test } from 'vitest';

import type { Betaltjanst, Kvitto } from '../../src/betalning';
import { startaTestserver, type Testserver } from './hjalp';

// Integrationstester skrivna ur API-kontraktet (openapi.yaml), ett test per svar
// som kontraktet beskriver för POST /bestallningar. Statuskod, felkod och svarets
// form kommer ur kontraktet, inte ur koden.

// Onsdag 4 november 2026. Vecka 46 går fortfarande att beställa till.
const onsdag = () => new Date('2026-11-04T10:00:00Z');

/** En betaltjänst som testet styr och som minns varje debitering. */
class Betaltjanststubbe implements Betaltjanst {
  readonly debiteringar: { kundId: string; beloppOre: number }[] = [];
  private nastaNummer = 1;

  constructor(private readonly svarar = true) {}

  async debitera(kundId: string, beloppOre: number): Promise<Kvitto> {
    if (!this.svarar) throw new Error('connect ECONNREFUSED betaltjänsten');
    this.debiteringar.push({ kundId, beloppOre });
    return { referens: `stubbe-${this.nastaNummer++}` };
  }

  async aterbetala(): Promise<void> {}
}

let server: Testserver;
let betaltjanst: Betaltjanststubbe;

async function starta(klocka = onsdag, svarar = true) {
  betaltjanst = new Betaltjanststubbe(svarar);
  server = await startaTestserver({ klocka, betaltjanst });
}

async function nyKund(): Promise<string> {
  const { svar } = await server.anropa('POST', '/kunder', {
    namn: 'Anna Svensson',
    epost: 'anna@example.com',
    postnummer: '11455',
  });
  return svar.id;
}

function bestall(kundId: string, andring: Record<string, unknown> = {}) {
  return server.anropa('POST', '/bestallningar', {
    kundId,
    kasse: 'snabb',
    antal: 1,
    vecka: '2026-W46',
    ...andring,
  });
}

/** Schemat Fel i kontraktet: ett objekt med fältet fel. */
function arFel(svar: unknown, kod: string) {
  expect(svar).toEqual({ fel: kod });
}

describe('POST /bestallningar enligt kontraktet', () => {
  afterEach(async () => {
    await server.stang();
  });

  test('201: beställningen är skapad och betald, och svaret följer schemat Bestallning', async () => {
    await starta();
    const kundId = await nyKund();

    const { status, svar } = await bestall(kundId, { kasse: 'vego', antal: 2 });

    expect(status).toBe(201);
    expect(svar).toMatchObject({
      id: expect.stringMatching(/^b-\d+$/),
      kundId,
      kasse: 'vego',
      antal: 2,
      vecka: '2026-W46',
      status: 'BETALD',
      betalningsreferens: 'stubbe-1',
    });
    for (const falt of ['delsummaOre', 'rabattOre', 'fraktOre', 'attBetalaOre', 'momsOre']) {
      expect(Number.isInteger(svar[falt]), falt).toBe(true);
    }
    expect(new Date(svar.skapad).toISOString()).toBe(svar.skapad);

    // Kunden debiteras en gång, med det belopp som svaret visar.
    expect(betaltjanst.debiteringar).toEqual([{ kundId, beloppOre: svar.attBetalaOre }]);
    expect(svar.delsummaOre - svar.rabattOre + svar.fraktOre).toBe(svar.attBetalaOre);
  });

  test.each([
    ['OKAND_KASSE', { kasse: 'lyx' }],
    ['OGILTIGT_ANTAL', { antal: 4 }],
    ['OGILTIG_VECKA', { vecka: '2026-46' }],
    ['OKAND_RABATTKOD', { rabattkod: 'GRATIS100' }],
    ['RABATTKOD_UTGANGEN', { rabattkod: 'SOMMAR15' }],
  ])('400: ogiltig beställning ger %s i schemat Fel, och ingen debitering', async (kod, andring) => {
    await starta();
    const kundId = await nyKund();

    const { status, svar } = await bestall(kundId, andring);

    expect(status).toBe(400);
    arFel(svar, kod);
    expect(betaltjanst.debiteringar).toEqual([]);
  });

  test('400: VALKOMMEN20 för en kund med en tidigare betald beställning ger RABATTKOD_BARA_FORSTA', async () => {
    await starta();
    const kundId = await nyKund();
    expect((await bestall(kundId)).status).toBe(201);

    const { status, svar } = await bestall(kundId, { rabattkod: 'VALKOMMEN20' });

    expect(status).toBe(400);
    arFel(svar, 'RABATTKOD_BARA_FORSTA');
    expect(betaltjanst.debiteringar).toHaveLength(1);
  });

  test('404: en kund som inte finns ger KUND_SAKNAS i schemat Fel, och ingen debitering', async () => {
    await starta();

    const { status, svar } = await bestall('k-9999');

    expect(status).toBe(404);
    arFel(svar, 'KUND_SAKNAS');
    expect(betaltjanst.debiteringar).toEqual([]);
  });

  test('409: efter bryttiden ger BRYTTID_PASSERAD i schemat Fel, och ingen debitering', async () => {
    // Måndag 9 november 2026 kl. 02.00 svensk tid. Bryttiden för vecka 46 har passerat
    // med god marginal, så testet beror inte på exakt var gränsen ligger.
    await starta(() => new Date('2026-11-09T01:00:00Z'));
    const kundId = await nyKund();

    const { status, svar } = await bestall(kundId);

    expect(status).toBe(409);
    arFel(svar, 'BRYTTID_PASSERAD');
    expect(betaltjanst.debiteringar).toEqual([]);
  });

  test('502: när betaltjänsten inte svarar ges BETALTJANST_SVARAR_INTE, och ingen beställning skapas', async () => {
    await starta(onsdag, false);
    const kundId = await nyKund();

    const { status, svar } = await bestall(kundId);

    expect(status).toBe(502);
    arFel(svar, 'BETALTJANST_SVARAR_INTE');
    const plocklista = await server.anropa('GET', '/plocklista?vecka=2026-W46');
    expect(plocklista.svar).toEqual([]);
  });
});
