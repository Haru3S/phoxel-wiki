import katex from 'katex';

export function renderMath(expression, displayMode = false) {
  if (typeof expression !== 'string' || !expression.trim() || expression.length > 10000) throw new Error('Mathematics requires 1–10000 characters.');
  if (/\\(?:href|url|includegraphics|html\w*|color|textcolor|colorbox|fcolorbox|def|gdef|newcommand|renewcommand|global|let)\b/.test(expression)) throw new Error('Math links, assets, HTML, color overrides and macro definitions are unsupported.');
  const html=katex.renderToString(expression, { displayMode, output: 'htmlAndMathml', trust: false, strict: 'error', throwOnError: true, maxExpand: 1000 });
  // Avoid indexing three duplicate symbolic representations as concatenated prose.
  // Equation labels, variable definitions and surrounding explanations remain indexed.
  return `<span data-pagefind-ignore="all">${html}</span>`;
}

export function mathPlugin() {
  return { name: 'phoxel-mathematics',
    inlineMath(node, ctx) { ctx.replaceNode(node, { raw: renderMath(node.value), mdxExpressions: false }); },
    math(node, ctx) { ctx.replaceNode(node, { raw: renderMath(node.value, true), mdxExpressions: false }); },
  };
}
