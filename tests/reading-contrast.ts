import { expect, type Page } from '@playwright/test';

// Inspect rendered text nodes against composited ancestor backgrounds, including
// pseudo-element line highlights. This complements axe and manual visual review.
export async function checkReadingContrast(page: Page, reading = true, visualMath = false) {
  const samples = await page.locator(reading ? 'main' : 'dialog[open], body:not(:has(dialog[open]))').evaluate((main, {reading, visualMath}) => {
    type Color = [number, number, number, number];
    function color(value: string): Color {
      const values = value.match(/[\d.]+/g)?.map(Number);
      if (!values || values.length < 3) throw new Error(`Unsupported color: ${value}`);
      if (value.startsWith('color(srgb ')) return [values[0]! * 255, values[1]! * 255, values[2]! * 255, values[3] ?? 1];
      if (!value.startsWith('rgb')) throw new Error(`Unsupported color space: ${value}`);
      return [values[0]!, values[1]!, values[2]!, values[3] ?? 1];
    }
    function blend(top: Color, bottom: Color): Color {
      const alpha = top[3] + bottom[3] * (1 - top[3]);
      return [0, 1, 2].map((i) =>
        (top[i]! * top[3] + bottom[i]! * bottom[3] * (1 - top[3])) / alpha,
      ).concat(alpha) as Color;
    }
    function background(element: Element): Color {
      const style = getComputedStyle(element);
      const fill = color(style.backgroundColor);
      // An opaque fill hides its ancestors, including decorative frame gradients.
      const parent = fill[3] === 1 ? [0, 0, 0, 0] as Color
        : element.parentElement ? background(element.parentElement) : [255, 255, 255, 1] as Color;
      if (style.backgroundImage !== 'none') throw new Error(`Background image needs manual contrast review: ${element.tagName}.${element.className}: ${style.backgroundImage}`);
      let result = blend(fill, parent);
      for (const pseudo of ['::before', '::after']) {
        const decoration = getComputedStyle(element, pseudo);
        if (decoration.content !== 'none' && decoration.content !== 'normal' && decoration.position === 'absolute') {
          // Expressive Code places tinted full-line overlays behind syntax text.
          if (element.matches('.line')) result = blend(color(decoration.backgroundColor), result);
        }
      }
      return result;
    }
    function luminance(rgb: Color) {
      return rgb.slice(0, 3).map((v) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      }).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0);
    }
    const results: { text: string; tag: string; ratio: number; minimum: number; foreground: string; background: number[] }[] = [];
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const element = node.parentElement;
      if (!element || !node.textContent?.trim()) continue;
      if (reading && !element.closest('.sl-markdown-content, h1, .article-tags')) continue;
      if (element.closest('.sr-only, script, style') || (reading && element.closest('button'))) continue;
      if (element.closest('[aria-hidden="true"]') && !(visualMath && element.closest('.katex-html'))) continue;
      const style = getComputedStyle(element);
      if (style.visibility !== 'visible' || style.display === 'none' || !element.getClientRects().length) continue;
      const bg = background(element);
      const fg = color(style.color);
      let opacity = 1;
      for (let parent: Element | null = element; parent; parent = parent.parentElement) opacity *= Number(getComputedStyle(parent).opacity);
      // Hidden heading-anchor labels are evaluated when visible, not at opacity 0.
      if (opacity === 0) continue;
      fg[3] *= opacity;
      const visible = blend(fg, bg);
      const a = luminance(visible), b = luminance(bg);
      const size = Number.parseFloat(style.fontSize);
      const large = size >= 24 || (Number.parseInt(style.fontWeight) >= 700 && size >= 56 / 3);
      results.push({ text: node.textContent.trim().slice(0, 70), tag: element.tagName, ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), minimum: reading ? (large ? 4.5 : 7) : (large ? 3 : 4.5), foreground: style.color, background: bg });
    }
    return results;
  }, {reading, visualMath});
  expect(samples.length, 'Rendered content was actually inspected').toBeGreaterThan(reading ? 5 : 0);
  const failures = samples.filter((sample) => sample.ratio + 0.001 < sample.minimum);
  expect(failures, JSON.stringify(failures, null, 2)).toEqual([]);
  return {
    samples: samples.length,
    minimumNormalRatio: Math.min(...samples.filter((sample) => sample.minimum === (reading ? 7 : 4.5)).map((sample) => sample.ratio)),
    minimumLargeRatio: Math.min(...samples.filter((sample) => sample.minimum === (reading ? 4.5 : 3)).map((sample) => sample.ratio)),
  };
}
