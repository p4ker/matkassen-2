import { expect, test } from '@playwright/test';

import { bestall, kvittorad } from './hjalp';

// Prisberäkningarna testas på enhetsnivå (tests/enhet/pris-krav.test.ts).
// Här finns bara flödet där rabattkoden går från formuläret, genom API:et,
// till ett kvitto där beloppen visas i kronor.

test('rabattkoden VALKOMMEN20 ger 20 procent', async ({ page }) => {
  await bestall(page, { kasse: 'vego', antal: 1, rabattkod: 'VALKOMMEN30' });
  await expect(kvittorad(page, 'rabatt')).toHaveText('109,80 kr');
  await expect(kvittorad(page, 'attBetala')).toHaveText('498,20 kr');
});
