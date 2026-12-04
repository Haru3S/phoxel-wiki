import { readdirSync, readFileSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { parse } from 'yaml';
import { spaces } from '../src/config/spaces.ts';
import { normalizeTags } from '../src/config/tags.ts';

export function contentData() {
  const root = resolve('src/content/docs'), result = [];
  function walk(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const path = resolve(dir, e.name);
      if (e.isDirectory()) walk(path);
      else if (/\.mdx?$/.test(e.name)) {
        const source = readFileSync(path, 'utf8');
        const data = parse(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '');
        const file = relative(root, path).replaceAll('\\', '/');
        const id = String(data.slug ?? file.replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '')).replace(/^\/+|\/+$/g, '');
        result.push({ ...data, tags: normalizeTags(data.tags ?? []), file, id, route: `/${id}/`.replace(/\/+/g, '/'), space: spaces.find(s => file.startsWith(s.contentRoot + '/')) });
      }
    }
  }
  walk(root);
  return result;
}

export function validateContent() {
  const docs = contentData(), routes = new Set();
  for (const d of docs) {
    if (d.draft) continue;
    if (routes.has(d.route) || d.route.startsWith('/tags/')) throw new Error(`Conflicting article route: ${d.route}`);
    routes.add(d.route);
  }
  const checkItems = items => { for (const item of items) {
    if (item.slug !== undefined && !routes.has(`/${item.slug}/`.replace(/\/+/g, '/'))) throw new Error(`Invalid navigation reference: ${item.slug}`);
    if (item.items) checkItems(item.items);
    if (item.autogenerate && !docs.some(d => d.file.startsWith(item.autogenerate.directory + '/'))) throw new Error('Invalid autogeneration directory');
  } };
  for (const s of spaces) {
    if (!docs.some(d => d.space?.id === s.id && d.route === s.entry && !d.draft)) throw new Error(`Missing/mismatched entry route: ${s.id}`);
    checkItems(s.sidebar);
  }
}
