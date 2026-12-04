import { expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { url } from './base';
import { checkReadingContrast } from './reading-contrast';

export async function discovery(page: Page, theme: string, temporary = false) {
  await page.addInitScript(theme => localStorage.setItem('starlight-theme', theme), theme);
  await page.goto(url('/phoxel/'));
  await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-space-selector-closed.png` });
  await page.locator('.space-selector summary').click();
  await expect(page.getByRole('navigation', { name: 'Documentation spaces' }).getByRole('link', { name: 'Phoxel', exact: true })).toHaveAttribute('aria-current', 'true');
  await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-space-selector-open.png` });
  await checkReadingContrast(page, false);
  if (temporary) {
    await page.getByRole('navigation', { name: 'Documentation spaces' }).getByRole('link', { name: 'Temporary validation' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('h1')).toHaveText('Temporary entry');
    await expect(page.locator('nav.sidebar').getByRole('link', { name: 'Development status', exact: true })).toHaveCount(0);
    await page.locator('nav.sidebar').getByRole('link', { name: 'Temporary guide', exact: true }).click();
    await expect(page.locator('h1')).toHaveText('Temporary guide');
    await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-independent-navigation.png` });
    await page.goBack(); await expect(page.locator('h1')).toHaveText('Temporary entry');
    await page.goForward(); await expect(page.locator('h1')).toHaveText('Temporary guide');
    await page.locator('main').getByRole('link', { name: 'Status', exact: true }).click();
    await expect(page.locator('h1')).toHaveText('Development status');
    await expect(page.locator('.pagination-links')).not.toContainText('Temporary');
    await page.goto(url('/temporary-space/'));
    await page.locator('site-search').getByRole('button', { name: /^Search/ }).click();
    await page.getByRole('dialog').getByRole('textbox', { name: 'Search', exact: true }).fill('development');
    await expect(page.getByRole('dialog').getByRole('link', { name: /Development status/ }).first()).toBeVisible();
    await page.keyboard.press('Escape');
  }
  await page.goto(url('/tags/'));
  await expect(page.locator('tag-browser')).toBeVisible();
  const overview = page.getByRole('checkbox', { name: /^Overview/ });
  await overview.focus(); await page.keyboard.press('Space'); await expect(overview).toBeChecked();
  await page.keyboard.press('Space'); await expect(overview).not.toBeChecked();
  await page.getByRole('checkbox', { name: /^Development/ }).check();
  await page.getByRole('checkbox', { name: /^Overview/ }).check();
  await expect(page.locator('[data-count]')).toHaveText('1 matching article');
  await expect(page.locator('[data-article]:visible')).toHaveCount(1);
  await page.getByRole('searchbox', { name: 'Filter articles' }).fill('no-article-matches');
  await expect(page.locator('[data-empty]')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('checkbox', { name: /^Overview/ })).not.toBeChecked();
  if (temporary) {
    await page.getByRole('combobox', { name: 'Documentation space', exact: true }).selectOption('temporary');
    await expect(page.locator('[data-article]:visible')).toHaveCount(2);
    await page.getByRole('checkbox', { name: /^Configuration/ }).check();
    await expect(page.locator('[data-article]:visible')).toHaveCount(2);
  }
  expect((await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()).violations).toEqual([]);
  await checkReadingContrast(page, false);
  await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-tag-browser.png`, fullPage: true });
  await page.setViewportSize({ width: 320, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.goto(url('/phoxel/'));
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.locator('.space-selector summary').click();
  await expect(page.getByRole('navigation', { name: 'Documentation spaces' })).toBeVisible();
  await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-space-drawer.png` });
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(url('/tags/development/'));
  await expect(page.getByRole('checkbox', { name: /^Development/ })).toBeChecked();
  await expect(page.locator('[data-article]:visible')).toHaveCount(1);
  const missing = await page.goto(url('/missing-production-check/'));
  expect(missing?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('404');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://haru3s.github.io' + url('/404.html'));
  const sitemap = await page.request.get(url('/sitemap-index.xml'));
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain('https://haru3s.github.io' + url('/sitemap-0.xml'));
  await page.goto(url('/'));
  const directorySearch = page.getByRole('button', { name: 'Search all documentation', exact: true });
  await directorySearch.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(directorySearch).toBeFocused();
  const filters = await page.evaluate(async base => {
    const pf = await import(base + '/pagefind/pagefind.js');
    const filters = await pf.filters();
    const hits = await pf.search('development', { filters: { Space: 'Phoxel', Tag: 'Development' } });
    return { filters, count: hits.results.length, titles: await Promise.all(hits.results.map(async (r: { data: () => Promise<{ meta: { title: string } }> }) => (await r.data()).meta.title)) };
  }, url(''));
  expect(filters.filters.Space.Phoxel).toBeGreaterThan(0);
  expect(filters.filters.Tag.Development).toBeGreaterThan(0);
  expect(filters.count).toBe(1);
  expect(filters.titles.every((t: string) => t.endsWith('| Phoxel'))).toBeTruthy();
  await page.locator('site-search').getByRole('button', { name: /^Search/ }).click();
  await page.getByRole('dialog').getByRole('textbox', { name: 'Search', exact: true }).fill('development');
  await expect(page.locator('.pagefind-ui__filter-panel').first()).toBeVisible();
  await page.getByRole('dialog').locator('summary').filter({ hasText: /^Tag$/ }).click();
  const tag = page.getByRole('dialog').getByRole('checkbox', { name: /Development/ });
  await tag.check();
  await expect(tag).toBeChecked();
  if (temporary) {
    await page.getByRole('dialog').locator('summary').filter({ hasText: /^Space$/ }).click();
    const space = page.getByRole('dialog').getByRole('checkbox', { name: /^Phoxel/ });
    await space.check(); await expect(space).toBeChecked();
  }
  await checkReadingContrast(page, false);
  await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-search-filters.png` });
}
