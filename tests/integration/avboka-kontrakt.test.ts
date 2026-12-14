import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import type { Betaltjanst, Kvitto } from '../../src/betalning';
import { startaTestserver, type Testserver } from './hjalp';

// Integrationstester skrivna ur API-kontraktet (openapi.yaml), ett test per svar
// som kontraktet beskriver för DELETE /bestallningar/{id}. Statuskod, felkod och
// svarets form kommer ur kontraktet, inte ur koden.

/** En betaltjänst som minns varje debitering och återbetalning. */
class Betaltjanststubbe implements Betaltjanst {
  readonly aterbetalningar: string[] = [];
  private nastaNummer = 1;

  async debitera(): Promise<Kvitto> {
    return { referens: `stubbe-${this.nastaNummer++}` };
  }

  async aterbetala(referens: string): Promise<void> {
    this.aterbetalningar.push(referens);
  }
}

/** Schemat Fel i kontraktet: ett objekt med fältet fel. */
function arFel(svar: unknown, kod: string) {
  expect(svar).toEqual({ fel: kod });
}

describe('DELETE /bestallningar/{id} enligt kontraktet', () => {
  let server: Testserver;
  let betaltjanst: Betaltjanststubbe;
  // Onsdag 4 november 2026. Vecka 46 går fortfarande att beställa till och avboka.
  let nu = new Date('2026-11-04T10:00:00Z');

  beforeEach(async () => {
    nu = new Date('2026-11-04T10:00:00Z');
    betaltjanst = new Betaltjanststubbe();
    server = await startaTestserver({ klocka: () => nu, betaltjanst });
  });

  afterEach(async () => {
    await server.stang();
  });

  async function betaldBestallning() {
    const kund = await server.anropa('POST', '/kunder', {
      namn: 'Anna Svensson',
      epost: 'anna@example.com',
      postnummer: '11455',
    });
    const { status, svar } = await server.anropa('POST', '/bestallningar', {
      kundId: kund.svar.id,
      kasse: 'snabb',
      antal: 1,
      vecka: '2026-W46',
    });
    expect(status).toBe(201);
    return svar;
  }

  test('200: beställningen är avbokad och beloppet återbetalt, och svaret följer schemat Bestallning', async () => {
    const bestallning = await betaldBestallning();

    const { status, svar } = await server.anropa('DELETE', `/bestallningar/${bestallning.id}`);

    expect(status).toBe(200);
    expect(svar).toEqual({ ...bestallning, status: 'AVBOKAD' });
    expect(betaltjanst.aterbetalningar).toEqual([bestallning.betalningsreferens]);
    const plocklista = await server.anropa('GET', '/plocklista?vecka=2026-W46');
    expect(plocklista.svar).toEqual([]);
  });

  test('404: en beställning som inte finns ger BESTALLNING_SAKNAS i schemat Fel', async () => {
    const { status, svar } = await server.anropa('DELETE', '/bestallningar/b-9999');

    expect(status).toBe(404);
    arFel(svar, 'BESTALLNING_SAKNAS');
    expect(betaltjanst.aterbetalningar).toEqual([]);
  });

  test('409: efter bryttiden ger BRYTTID_PASSERAD i schemat Fel, och beställningen står kvar som betald', async () => {
    const bestallning = await betaldBestallning();
    // Måndag 9 november 2026 kl. 02.00 svensk tid. Bryttiden för vecka 46 har passerat
    // med god marginal, så testet beror inte på exakt var gränsen ligger.
    nu = new Date('2026-11-09T01:00:00Z');

    const { status, svar } = await server.anropa('DELETE', `/bestallningar/${bestallning.id}`);

    expect(status).toBe(409);
    arFel(svar, 'BRYTTID_PASSERAD');
    expect(betaltjanst.aterbetalningar).toEqual([]);
    const efter = await server.anropa('GET', `/bestallningar/${bestallning.id}`);
    expect(efter.svar.status).toBe('BETALD');
  });
});
