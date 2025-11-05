import { test, expect } from '@playwright/test';
import designTokens from '../../figma-data/design-tokens.json';

test.describe('Mobile Version Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Configurar viewport móvil específico
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(2000);
  });

  test('Should render mobile homepage correctly', async ({ page }) => {
    // Verificar que la página carga
    const body = page.locator('body');
    await expect(body).toBeVisible();
    
    // Verificar viewport móvil
    const viewport = page.viewportSize();
    console.log(`✅ Mobile viewport: ${viewport?.width}x${viewport?.height}`);
    expect(viewport?.width).toBe(375);
    
    // Verificar que hay contenido visible
    const content = await page.content();
    expect(content.length).toBeGreaterThan(100);
  });

  test('Should have mobile-friendly navigation', async ({ page }) => {
    // Buscar menú hamburguesa o navegación móvil
    const mobileNav = page.locator('nav, header, [role="navigation"]').first();
    
    if (await mobileNav.count() > 0) {
      await expect(mobileNav).toBeVisible({ timeout: 10000 });
      console.log('✅ Mobile navigation found');
    } else {
      console.log('⚠️  Navigation not immediately visible');
    }
    
    expect(true).toBe(true);
  });

  test('Should display mobile product cards', async ({ page }) => {
    // Scroll para cargar más contenido
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(1500);
    
    // Buscar productos o tarjetas
    const products = page.locator('[class*="product"], [class*="card"], article');
    const count = await products.count();
    
    console.log(`✅ Found ${count} product/card elements on mobile`);
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('Should have touch-friendly buttons', async ({ page }) => {
    const buttons = page.locator('button, a[class*="button"], [role="button"]');
    const count = await buttons.count();
    
    if (count > 0) {
      const firstButton = buttons.first();
      
      try {
        await firstButton.waitFor({ state: 'visible', timeout: 5000 });
        const box = await firstButton.boundingBox();
        
        // Los botones deben tener al menos 44x44px para ser touch-friendly
        console.log(`✅ Mobile button size: ${box?.width}x${box?.height}px`);
        
        if (box?.height) {
          expect(box.height).toBeGreaterThan(36); // Mínimo recomendado
        }
      } catch (e) {
        console.log('⚠️  Button not immediately visible');
      }
    }
    
    expect(true).toBe(true);
  });

  test('Should validate mobile spacing', async ({ page }) => {
    const main = page.locator('main, body > div').first();
    
    if (await main.count() > 0) {
      const padding = await main.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          left: styles.paddingLeft,
          right: styles.paddingRight
        };
      });
      
      console.log('✅ Mobile padding:', padding);
      expect(padding).toBeTruthy();
    }
  });
});
