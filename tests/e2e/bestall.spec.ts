import { expect, test } from '@playwright/test';

import { bestall, kvittorad } from './hjalp';

// E2e-flöden: bara det som kräver att formulär, API och kvitto körs tillsammans.
// Felkoder och prisberäkningar testas på lägre nivå:
// tests/integration/*-kontrakt.test.ts och tests/enhet/pris-krav.test.ts.

test('en kund kan beställa en kasse och får ett kvitto', async ({ page }) => {
  await bestall(page);
  await expect(page.getByRole('heading', { name: 'Tack för din beställning' })).toBeVisible();
  await expect(kvittorad(page, 'status')).toHaveText('Betald');
});

test('en beställning går att avboka', async ({ page }) => {
  await bestall(page);
  await page.getByRole('button', { name: 'Avboka' }).click();
  await expect(kvittorad(page, 'status')).toHaveText('Avbokad');
});

test('en rabattkod som inte finns ger ett felmeddelande', async ({ page }) => {
  await bestall(page, { rabattkod: 'GRATIS' });
  await expect(page.getByRole('alert')).toHaveText('Rabattkoden finns inte.');
});
