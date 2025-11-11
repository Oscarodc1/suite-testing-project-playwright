import { test, expect } from '@playwright/test';

test.describe('Homepage Visual Tests', () => {

  test.beforeAll(async ({ request }) => {
    // Despertar el backend / Render
    const resp = await request.get('https://api.storefor.store/', { timeout: 60000 });
    expect(resp.ok()).toBeTruthy();
  });

  test('Should render homepage correctly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 30000 });

    // Si aparece la pantalla de Render, esperar a que desaparezca
    const renderLoading = page.getByText(/Application loading/i);
    if (await renderLoading.isVisible().catch(() => false)) {
      await renderLoading.waitFor({ state: 'detached', timeout: 60000 });
    }

    // Buscar el logo como link accesible con nombre "MONBLEU"
    const logo = page.getByRole('link', { name: /monbleu/i });
    await expect(logo).toBeVisible({ timeout: 60000 });

    console.log('✅ Homepage loaded successfully');
  });

  test('Should display main content', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const body = page.locator('body');
    await expect(body).toBeVisible();

    const images = page.locator('img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    console.log(`✅ Found ${count} images on page`);
  });
});
