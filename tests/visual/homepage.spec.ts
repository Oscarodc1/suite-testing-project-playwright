import { test, expect } from '@playwright/test';

test.describe('Homepage Visual Tests', () => {
  test('Should render homepage correctly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle', timeout: 30000 });
    
    // Buscar el logo/título de forma más flexible
    const logo = page.locator('text=MONBLEU').first();
    await expect(logo).toBeVisible({ timeout: 10000 });
    
    console.log('✅ Homepage loaded successfully');
  });

  test('Should display main content', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    
    // Verificar que hay contenido visible
    const body = page.locator('body');
    await expect(body).toBeVisible();
    
    // Verificar que hay imágenes cargadas
    const images = page.locator('img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
    
    console.log(`✅ Found ${count} images on page`);
  });
});
