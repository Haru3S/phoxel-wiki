import { checkTypography } from './typography';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { checkReadingContrast } from './reading-contrast';

for (const theme of ['light', 'dark'] as const) {
  test(`${theme}: representative reading content, code and exclusions`, async ({ page }, testInfo) => {
    await page.addInitScript((theme) => localStorage.setItem('starlight-theme', theme), theme);
    expect((await page.goto('/foundation-validation/'))?.ok()).toBeTruthy();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    await testInfo.attach('axe-manual-review', { body: JSON.stringify(results.incomplete, null, 2), contentType: 'application/json' });
    await testInfo.attach('reading-contrast', { body: JSON.stringify(await checkReadingContrast(page)), contentType: 'application/json' });
    await checkReadingContrast(page, false);
    await checkTypography(page);
    expect(await page.locator('.expressive-code .header').evaluateAll((elements) => elements.every((e) => getComputedStyle(e).backgroundImage === 'none'))).toBeTruthy();
    await page.screenshot({ path: `docs/reports/v0.1.2-${theme}-reading-fixture.png`, fullPage: true });
    await page.locator('.expressive-code').screenshot({ path: `docs/reports/v0.1.2-${theme}-code-typography.png` });
    for (const state of ['hover', 'focus']) {
      const link = page.locator('main a').filter({ hasText: 'inline hyperlink' });
      if (state === 'hover') await link.hover(); else await link.focus();
      await checkReadingContrast(page);
    }
    expect((await page.request.get('/foundation-validation-draft/')).status()).toBe(404);
    expect((await page.request.get('/foundation-validation-search-excluded/')).ok()).toBeTruthy();
    const matches = await page.evaluate(async () => {
      // @ts-expect-error Generated only during the production build.
      const pagefind = await import('/pagefind/pagefind.js');
      return Promise.all(['Foundation validation fixture', 'zxqdraft7f4d2b9c', 'zxqexcluded7f4d2b9c', 'zxqinternal7f4d2b9c'].map(async (query) => ({ query, count: (await pagefind.search(query)).results.length })));
    });
    expect(matches[0]!.count).toBeGreaterThan(0);
    for (const result of matches.slice(1)) expect(result.count, result.query).toBe(0);
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  });
}
