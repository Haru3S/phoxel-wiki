import type { StarlightUserConfig, StarlightIcon } from '@astrojs/starlight/types';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface Space {
  id: string;
  title: string;
  description: string;
  contentRoot: string;
  entry: string;
  entryFile: string;
  icon: StarlightIcon;
  sidebar: NonNullable<StarlightUserConfig['sidebar']>;
}

export const spaces: Space[] = [
  { id: 'phoxel', title: 'Phoxel', description: 'Introduction and development information for Phoxel Wiki.',
    contentRoot: 'phoxel', entry: '/phoxel/', entryFile: 'index.md', icon: 'open-book',
    sidebar: [{ label: 'Introduction', slug: 'phoxel' }, { label: 'Development status', slug: 'development-status' }, { label: 'Authoring reference', items: [{ autogenerate: { directory: 'phoxel/authoring' } }] }] },
];

// The validation runner supplies only configuration and content, then removes both.
const fixture = resolve('src/config/fixture-spaces.json');
if (existsSync(fixture)) spaces.push(...JSON.parse(readFileSync(fixture, 'utf8')));

export function validateSpaces(registry: Space[]) {
  const ids = new Set<string>(), routes = new Set<string>(), roots = new Set<string>();
  for (const s of registry) {
    if (!/^[a-z][a-z0-9-]*$/.test(s.id) || ids.has(s.id)) throw new Error(`Duplicate/invalid space ID: ${s.id}`);
    if (!/^\/[a-z0-9-]+\/$/.test(s.entry) || routes.has(s.entry)) throw new Error(`Conflicting/invalid entry route: ${s.entry}`);
    if (!/^[a-z0-9-]+$/.test(s.contentRoot) || roots.has(s.contentRoot)) throw new Error(`Conflicting/invalid content root: ${s.contentRoot}`);
    if (!/^[a-zA-Z0-9/-]+\.mdx?$/.test(s.entryFile) || s.entryFile.includes('..')) throw new Error('Invalid entry file');
    if (!existsSync(resolve('src/content/docs', s.contentRoot, s.entryFile))) throw new Error(`Missing space entry: ${s.id}`);
    ids.add(s.id); routes.add(s.entry); roots.add(s.contentRoot);
  }
}
validateSpaces(spaces);

export const topics = spaces.map(s => ({ id: s.id, label: s.title, link: s.entry, icon: s.icon, items: s.sidebar }));
