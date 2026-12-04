import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { markdownToMdast, mdxToMdast } from './parser.mjs';
import Slugger from 'github-slugger';
import { contentData } from '../content-data.mjs';
import { resolveMedia } from './media.mjs';

const key = value => value.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
let cache;
export function articleCatalog() {
  const docs = contentData().filter(d => !d.draft && d.pagefind !== false);
  const signature = docs.map(d => d.file + ':' + statSync(resolve('src/content/docs', d.file)).mtimeMs).join('|');
  if (cache?.signature === signature) return cache.docs;
  const catalog = docs.map(d => {
    const source = readFileSync(resolve('src/content/docs', d.file), 'utf8');
    const tree = (d.file.endsWith('.mdx') ? mdxToMdast : markdownToMdast)(source,{features:{math:true,subscript:true,superscript:true,wikilinks:true}});
    const slugger = new Slugger(), headings = [];
    const text = n => n.value ?? (n.children ?? []).map(text).join('');
    function walk(node) { if (node.type === 'heading') { const title = text(node); headings.push({ title, id: slugger.slug(title) }); } for (const child of node.children ?? []) walk(child); }
    walk(tree);
    return { ...d, headings };
  });
  cache = { signature, docs: catalog }; return catalog;
}
export function resolveArticle(target, currentFile, docs = articleCatalog()) {
  const [identity, fragment, ...extra] = target.split('#');
  if (!identity.trim() || extra.length) throw new Error(`Invalid wikilink identity: ${target}`);
  const exact = docs.filter(d => [d.id, d.route.replace(/^\/|\/$/g, ''), d.file.replace(/\.mdx?$/, '')].some(a => key(a) === key(identity.replace(/^\/|\/$/g, ''))));
  const current = docs.find(d => d.file === currentFile);
  let candidates = exact;
  if (!candidates.length && identity.includes('/')) {
    const [space, ...rest] = identity.split('/');
    candidates = docs.filter(d => d.space && [d.space.id, d.space.contentRoot].some(s => key(s) === key(space)) && [d.title, d.id, d.file.split('/').slice(1).join('/').replace(/\.mdx?$/, '')].some(s => key(s) === key(rest.join('/'))));
  }
  if (!candidates.length) {
    const matching = docs.filter(d => key(d.title) === key(identity));
    const local = matching.filter(d => current?.space && d.space?.id === current.space.id);
    candidates = local.length ? local : matching;
  }
  if (candidates.length !== 1) throw new Error(`${candidates.length ? 'Ambiguous' : 'Unresolved'} wikilink: ${target}`);
  const article = candidates[0];
  if (!fragment) return article.route;
  let headings = article.headings.filter(h => h.id === fragment);
  if (!headings.length) headings = article.headings.filter(h => key(h.title) === key(fragment));
  if (headings.length !== 1) throw new Error(`Unresolved/ambiguous wikilink heading: ${target}`);
  return article.route + '#' + encodeURIComponent(headings[0].id);
}
export function wikilinksPlugin() {
  return { name: 'phoxel-wikilinks', options: { position: true },
    link(node, ctx) {
      const raw = ctx.source.slice(node.position.start.offset, node.position.end.offset);
      if (!raw.startsWith('[[')) return;
      const file = ctx.fileURL?.pathname.replaceAll('\\', '/').split('/src/content/docs/')[1];
      ctx.setProperty(node, 'url', resolveArticle(node.url, decodeURIComponent(file ?? '')));
    },
    image(node, ctx) {
      const raw = ctx.source.slice(node.position.start.offset, node.position.end.offset);
      if (!raw.startsWith('![[')) return;
      const media=resolveMedia(node.url,node.alt);
      ctx.setProperty(node,'url',media.src);ctx.setProperty(node,'alt',media.alt);
      ctx.setProperty(node,'data',{hProperties:{width:media.width,height:media.height,loading:'lazy',style:`width:auto;height:auto;max-width:min(100%,${media.displayWidth}px);${media.displayHeight?`max-height:${media.displayHeight}px;`:''}object-fit:contain;`}});
    },
  };
}
