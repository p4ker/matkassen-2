import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import { startaTestserver, type Testserver } from './hjalp';

// Integrationstester skrivna ur API-kontraktet (openapi.yaml), ett test per svar
// som kontraktet beskriver för POST /kunder. Statuskod, felkod och svarets form
// kommer ur kontraktet, inte ur koden.

const klocka = () => new Date('2026-11-04T10:00:00Z');

const giltigKund = {
  namn: 'Anna Svensson',
  epost: 'anna@example.com',
  postnummer: '11455',
};

/** Schemat Fel i kontraktet: ett objekt med fältet fel. */
function arFel(svar: unknown, kod: string) {
  expect(svar).toEqual({ fel: kod });
}

describe('POST /kunder enligt kontraktet', () => {
  let server: Testserver;

  beforeEach(async () => {
    server = await startaTestserver({ klocka });
  });

  afterEach(async () => {
    await server.stang();
  });

  test('201: kunden är skapad och svaret följer schemat Kund', async () => {
    const { status, svar } = await server.anropa('POST', '/kunder', {
      ...giltigKund,
      postnummer: '114 55',
      allergier: ['nötter'],
    });

    expect(status).toBe(201);
    expect(svar).toEqual({
      id: expect.stringMatching(/^k-\d+$/),
      namn: 'Anna Svensson',
      epost: 'anna@example.com',
      postnummer: '11455',
      allergier: ['nötter'],
    });
  });

  test.each([
    ['NAMN_SAKNAS', { namn: '' }],
    ['OGILTIG_EPOST', { epost: 'anna.example.com' }],
    ['OGILTIGT_POSTNUMMER', { postnummer: '1145' }],
    ['UTANFOR_LEVERANSOMRADE', { postnummer: '20000' }],
  ])('400: ogiltiga uppgifter ger %s i schemat Fel', async (kod, andring) => {
    const { status, svar } = await server.anropa('POST', '/kunder', { ...giltigKund, ...andring });

    expect(status).toBe(400);
    arFel(svar, kod);
  });

  test('409: en e-postadress som redan hör till en kund ger EPOST_FINNS i schemat Fel', async () => {
    const forsta = await server.anropa('POST', '/kunder', giltigKund);
    expect(forsta.status).toBe(201);

    const { status, svar } = await server.anropa('POST', '/kunder', {
      ...giltigKund,
      namn: 'Bo Lind',
      postnummer: '12630',
    });

    expect(status).toBe(409);
    arFel(svar, 'EPOST_FINNS');
  });
});
