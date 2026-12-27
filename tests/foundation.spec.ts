import { discovery } from './discovery';
import { url } from './base';
import { checkTypography } from './typography';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { checkReadingContrast } from './reading-contrast';
import { contentData } from '../scripts/content-data.mjs';

const paths = ['/', '/development-status/'];
const approvedSearchPaths = contentData().filter(d=>!d.draft&&d.pagefind!==false).map(d=>url(d.route));

test('branding assets load under the configured base and keep a named home link', async ({ page }) => {
  await page.goto(url('/'));
  await expect(page.locator('.site-title')).toHaveAccessibleName('Phoxel Wiki');
  const logo = page.locator('.site-title img');
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
  const iconPaths = await page.locator('head link[rel="icon"]').evaluateAll((links) => links.map((link) => new URL((link as HTMLLinkElement).href).pathname));
  for (const path of ['/favicon.svg', '/favicon.ico', '/icon-192.png', '/icon-512.png']) expect(iconPaths).toContain(url(path));
  await expect(page.locator('head link[rel="apple-touch-icon"]')).toHaveAttribute('href', url('/apple-touch-icon.png'));
  await expect(page.locator('head link[rel="manifest"]')).toHaveAttribute('href', url('/site.webmanifest'));
  const manifestResponse = await page.request.get(url('/site.webmanifest'));
  expect(manifestResponse.ok()).toBe(true);
  const manifest = await manifestResponse.json();
  expect(manifest.name).toBe('Phoxel Wiki');
  for (const icon of manifest.icons) {
    const response = await page.request.get(new URL(icon.src, manifestResponse.url()).href);
    expect(response.ok()).toBe(true);
    const png = await response.body();
    expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`).toBe(icon.sizes);
  }
  const ico = await page.request.get(url('/favicon.ico'));
  expect(ico.ok()).toBe(true);
  expect((await ico.body()).subarray(0, 4)).toEqual(Buffer.from([0, 0, 1, 0]));
});

test('appearance switching persists and visible backgrounds use solid colors', async ({ page }) => {
  await page.goto(url('/'));
  for (const theme of ['light', 'dark']) {
    await page.getByRole('combobox', { name: 'Select theme' }).first().selectOption(theme);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    expect(await page.evaluate(() => localStorage.getItem('starlight-theme'))).toBe(theme);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--wiki-signature').trim().toUpperCase())).toBe('#FF7800');
    const gradients = await page.locator('body *').evaluateAll((elements) => elements.filter((e) => e.getClientRects().length && ['','::before','::after'].some((p) => getComputedStyle(e,p || null).backgroundImage.includes('gradient('))).map((e) => e.tagName + '.' + e.className));
    expect(gradients).toEqual([]);
    await page.keyboard.press('Tab');
    await page.locator('site-search').getByRole('button', { name: /^Search/ }).focus();
    expect(await page.locator('site-search').getByRole('button', { name: /^Search/ }).evaluate((e) => parseFloat(getComputedStyle(e).outlineWidth))).toBeGreaterThanOrEqual(2);
    await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-focus.png` });
    await checkReadingContrast(page, false);
    await checkTypography(page);
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`${theme}: pages, navigation, assets, accessibility and reading contrast`, async ({ page }, testInfo) => {
    await page.addInitScript((theme) => localStorage.setItem('starlight-theme', theme), theme);
    const external: string[] = [], failed: string[] = [], errors: string[] = [];
    page.on('request', (request) => {
      if (!new URL(request.url()).hostname.match(/^(127\.0\.0\.1|localhost)$/)) external.push(request.url());
    });
    page.on('response', (response) => { if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`); });
    page.on('pageerror', (error) => errors.push(error.message));
    const contrast = [];
    for (const path of paths) {
      expect((await page.goto(url(path)))?.ok()).toBeTruthy();
      await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main')).toHaveCount(1);
      if (path !== '/') await expect(page.locator('nav.sidebar a[aria-current="page"]')).toHaveCount(1);
      else await expect(page.locator('.space-directory a')).toHaveCount(1);
      const links = await page.locator('a[href]').evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
      for (const href of new Set(links)) {
        const linkUrl = new URL(href);
        if (linkUrl.origin !== new URL(page.url()).origin) continue;
        expect((await page.request.get(linkUrl.pathname)).ok(), href).toBeTruthy();
        if (linkUrl.hash && linkUrl.pathname === url(path)) expect(await page.locator(`[id=${JSON.stringify(decodeURIComponent(linkUrl.hash.slice(1)))}]`).count(), href).toBeGreaterThan(0);
      }
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
      const reading = await new AxeBuilder({ page }).include('main').withRules(['color-contrast-enhanced']).analyze();
      expect(reading.violations, JSON.stringify(reading.violations, null, 2)).toEqual([]);
      await testInfo.attach(`axe-review-${path === '/' ? 'introduction' : 'status'}`, {
        body: JSON.stringify({ incomplete: results.incomplete, readingIncomplete: reading.incomplete }, null, 2), contentType: 'application/json',
      });
      contrast.push({ path, ...await checkReadingContrast(page) });
      await checkReadingContrast(page, false);
      await page.screenshot({ path: 'docs/reports/v0.1.3-' + theme + (path === '/' ? '-introduction' : '-status') + '-desktop.png', fullPage: true });
      await page.setViewportSize({ width: 320, height: 800 });
      await page.screenshot({ path: 'docs/reports/v0.1.3-' + theme + (path === '/' ? '-introduction' : '-status') + '-mobile.png', fullPage: true });
      await page.setViewportSize({ width: 1280, height: 720 });
    }
    await page.getByRole('link', { name: 'Introduction', exact: true }).first().click();
    await expect(page).toHaveURL(/\/$/);
    await page.locator('main').getByRole('link', { name: 'development status page' }).click();
    await expect(page).toHaveURL(/\/development-status\/$/);
    await expect(page.getByRole('heading', { name: 'Development status', exact: true })).toBeVisible();
    expect(external).toEqual([]); expect(failed).toEqual([]); expect(errors).toEqual([]);
    await testInfo.attach('contrast-and-network', { body: JSON.stringify({ contrast, external, failed, errors }, null, 2), contentType: 'application/json' });
    await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-desktop.png`, fullPage: true });
  });

  test(`${theme}: production search and keyboard navigation`, async ({ page }, testInfo) => {
    await page.addInitScript((theme) => localStorage.setItem('starlight-theme', theme), theme);
    const requests: string[] = [];
    const failures: string[] = [];
    page.on('request', (request) => requests.push(request.url()));
    page.on('requestfailed', (request) => failures.push(request.url()));
    await page.goto(url('/'));
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    const trigger = page.locator('site-search').getByRole('button', { name: /^Search/ });
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const input = dialog.getByRole('textbox', { name: 'Search', exact: true });
    await input.fill('development');
    const result = dialog.locator('.pagefind-ui__result-link').filter({ hasText: 'Development status' }).first();
    await expect(result).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    await testInfo.attach('search-interface-contrast', { body: JSON.stringify(await checkReadingContrast(page, false)), contentType: 'application/json' });
    await result.hover();
    await checkReadingContrast(page, false);
    await result.focus();
    await checkReadingContrast(page, false);
    await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-search.png` });
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await page.keyboard.press('Control+k');
    await expect(dialog).toBeVisible();
    await input.fill('development');
    await expect(result).toBeVisible();
    await result.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/development-status\/#?/);
    await page.keyboard.press('Control+k');
    const search = page.getByRole('dialog').getByRole('textbox', { name: 'Search', exact: true });
    for (const query of ['Agent Context', 'Pre-Development Research', 'zxqinternal7f4d2b9c']) {
      await search.fill(query);
      await expect(page.locator('.pagefind-ui__message')).toContainText(query);
      const urls = await page.locator('.pagefind-ui__result-link').evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
      for (const href of urls) expect(approvedSearchPaths).toContain(new URL(href).pathname);
      if (query === 'zxqinternal7f4d2b9c') await expect(page.locator('.pagefind-ui__message')).toContainText('No results');
    }
    await page.keyboard.press('Escape');
    const storage = await page.evaluate(() => ({ local: { ...localStorage }, session: { ...sessionStorage } }));
    const cookies = await page.context().cookies();
    expect(storage.local['starlight-theme']).toBe(theme);
    expect(cookies).toEqual([]);
    expect(requests.filter((url) => !['127.0.0.1', 'localhost'].includes(new URL(url).hostname))).toEqual([]);
    for (const request of requests) expect(new URL(request).pathname.startsWith(url('/')), `Production base on ${request}`).toBeTruthy();
    expect(failures).toEqual([]);
    expect(requests.some((url) => url.includes('/pagefind/'))).toBeTruthy();
    await testInfo.attach('observed-network-and-storage', { body: JSON.stringify({ requests, failures, storage, cookies }, null, 2), contentType: 'application/json' });
  });

  test(`${theme}: mobile reflow, menu, text resizing and reduced motion`, async ({ page }) => {
    await page.addInitScript((theme) => localStorage.setItem('starlight-theme', theme), theme);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(url('/development-status/'));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    const menu = page.getByRole('button', { name: 'Menu', exact: true });
    await menu.click();
    await expect(page.locator('#starlight__sidebar')).toBeVisible();
    await page.getByRole('link', { name: 'Introduction', exact: true }).first().click();
    await expect(page.locator('h1')).toHaveText('Introduction');
    await page.screenshot({ path: `docs/reports/v0.1.3-${theme}-mobile.png`, fullPage: true });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await checkReadingContrast(page);
  });
}

for (const theme of ['light', 'dark']) test(`${theme}: global directory, tags, filters and selector`, async ({ page }) => discovery(page, theme, false));
