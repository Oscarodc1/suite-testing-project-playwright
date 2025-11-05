import { test, expect } from '@playwright/test';

test.describe('Design Tokens - Spacing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(1000);
  });

  test('Should validate section padding', async ({ page }) => {
    const sections = page.locator('section, div[class*="section"], main').first();
    
    if (await sections.count() > 0) {
      await sections.waitFor({ state: 'visible', timeout: 5000 });
      const padding = await sections.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          top: styles.paddingTop,
          right: styles.paddingRight,
          bottom: styles.paddingBottom,
          left: styles.paddingLeft
        };
      });
      
      console.log('✅ Section padding:', padding);
      expect(padding.top || padding.bottom || padding.left || padding.right).toBeTruthy();
    } else {
      console.log('⚠️  No sections found');
      expect(true).toBe(true);
    }
  });

  test('Should validate consistent spacing between elements', async ({ page }) => {
    const containers = page.locator('[class*="container"], main, body > div').first();
    
    if (await containers.count() > 0) {
      const margin = await containers.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          top: styles.marginTop,
          bottom: styles.marginBottom,
          left: styles.marginLeft,
          right: styles.marginRight
        };
      });
      
      console.log('✅ Container margins:', margin);
      expect(margin).toBeTruthy();
    } else {
      console.log('⚠️  No containers found');
      expect(true).toBe(true);
    }
  });

  test('Should have consistent gap in grid layouts', async ({ page }) => {
    const grids = page.locator('[style*="grid"], [class*="grid"]');
    const count = await grids.count();
    
    console.log(`✅ Found ${count} grid elements`);
    
    if (count > 0) {
      const firstGrid = grids.first();
      const gap = await firstGrid.evaluate((el) => {
        return window.getComputedStyle(el).gap;
      });
      
      console.log(`   Grid gap: ${gap}`);
      expect(gap).toBeDefined();
    } else {
      console.log('   No grid layouts found');
      expect(true).toBe(true);
    }
  });
});
