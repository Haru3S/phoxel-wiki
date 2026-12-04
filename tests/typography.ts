import { expect, type Page } from '@playwright/test';

export async function checkTypography(page: Page) {
  await page.evaluate(async () => {
    for (const style of ['normal', 'italic']) for (const weight of [400, 700]) {
      for (const family of ['Inter', '"Adwaita Mono"']) {
        const faces = await document.fonts.load(`${style} ${weight} 16px ${family}`);
        if (!faces.length || faces.some(face => face.status !== 'loaded')) throw new Error(`Font face did not load: ${family} ${style} ${weight}`);
      }
    }
    await document.fonts.ready;
  });
  const client = await page.context().newCDPSession(page);
  await client.send('DOM.enable');
  await client.send('CSS.enable');
  const { root } = await client.send('DOM.getDocument');
  for (const [selector, family] of [['h1', 'Inter'], ['main p', 'Inter'], ['kbd', 'Adwaita Mono'], ['main code', 'Adwaita Mono']] as const) {
    const { nodeId } = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector });
    if (!nodeId) { expect(selector).toBe('main code'); continue; }
    const { fonts } = await client.send('CSS.getPlatformFontsForNode', { nodeId });
    expect(fonts.some(font => font.isCustomFont && font.familyName.includes(family)), `${selector}: ${JSON.stringify(fonts)}`).toBeTruthy();
  }
  const body = await page.locator('main p').first().evaluate(e => {
    const style = getComputedStyle(e);
    return { size: parseFloat(style.fontSize), line: parseFloat(style.lineHeight), weight: Number(style.fontWeight) };
  });
  expect(body.size).toBeGreaterThanOrEqual(16);
  expect(body.line / body.size).toBeGreaterThanOrEqual(1.65);
  expect(body.weight).toBe(400);
  expect(await page.locator('h1').evaluate(e => Number(getComputedStyle(e).fontWeight))).toBeGreaterThanOrEqual(700);
  for (const selector of ['nav.sidebar a', 'main th', 'main figcaption', 'dialog[open] input']) {
    if (await page.locator(selector).count()) expect(await page.locator(selector).first().evaluate(e => getComputedStyle(e).fontFamily)).toContain('Inter');
  }
  await client.detach();
}
