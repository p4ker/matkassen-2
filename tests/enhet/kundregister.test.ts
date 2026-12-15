import { describe, expect, test } from 'vitest';

import { Kundregister, type NyKund } from '../../src/kunder';

// Ersätter tests/instabila/kundregister.test.ts. De tre testerna där delade på
// standardregister, så test två och tre var röda när test ett inte hade körts först
// (0 av 20 röda i fast ordning, 9 av 20 i slumpad ordning, 2026-12-15).
// Här skapar varje test sitt eget register och sin egen kund, och ordningen spelar ingen roll.

const anna: NyKund = { namn: 'Anna Svensson', epost: 'anna@example.com', postnummer: '11455' };

describe('kundregistret', () => {
  test('en ny kund registreras', () => {
    const register = new Kundregister();
    const kund = register.registrera(anna);
    expect(kund.namn).toBe('Anna Svensson');
  });

  test('kunden går att hitta via sin e-postadress', () => {
    const register = new Kundregister();
    register.registrera(anna);
    expect(register.hittaViaEpost('anna@example.com')?.namn).toBe('Anna Svensson');
  });

  test('registret innehåller en kund', () => {
    const register = new Kundregister();
    register.registrera(anna);
    expect(register.antal()).toBe(1);
  });
});
