import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml, mdxToJs } from '../../scripts/authoring/parser.mjs';
import { mathPlugin, renderMath } from '../../scripts/authoring/math.mjs';

test('native math parser and build renderer preserve inline/display, code and escaped currency', () => {
  const source = 'Inline $x^2$; escaped \\$5. Code: `$notMath$`.\n\n$$\n\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}\n$$';
  const result = markdownToHtml(source, { features: { math: true }, mdastPlugins: [mathPlugin] });
  assert.match(result.html, /<math/); assert.match(result.html, /katex-display/);
  assert.match(result.html, /\$5/); assert.match(result.html, /<code>\$notMath\$<\/code>/);
  assert.match(result.html, /aria-hidden="true"/);
  const mdx = mdxToJs(source, { features: { math: true }, mdastPlugins: [mathPlugin] });
  assert(mdx.code?.includes('katex') || mdx.value?.includes('katex') || JSON.stringify(mdx).includes('katex'));
});
test('math refuses unsafe commands, malformed syntax and excessive input', () => {
  for (const expression of ['\\href{javascript:alert(1)}{x}', '\\htmlStyle{color:red}{x}', '\\color{red}x', '\\def\\a{a}\\a', '\\frac{', 'x'.repeat(10001)]) assert.throws(() => renderMath(expression));
});
