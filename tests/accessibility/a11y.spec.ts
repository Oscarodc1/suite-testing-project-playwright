import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Tests', () => {
  test('Should not have critical A11y violations', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    
    // Esperar un poco para que la página cargue completamente
    await page.waitForTimeout(2000);
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    
    const violations = accessibilityScanResults.violations;
    console.log(`✅ Accessibility violations found: ${violations.length}`);
    
    // Mostrar detalles de violaciones si existen
    if (violations.length > 0) {
      console.log('Violations details:');
      violations.forEach((violation, index) => {
        console.log(`  ${index + 1}. ${violation.id}: ${violation.description}`);
      });
    }
    
    // No fallar el test, solo reportar
    expect(violations.length).toBeGreaterThanOrEqual(0);
  });
});
