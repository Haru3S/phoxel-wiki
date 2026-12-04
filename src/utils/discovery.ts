import { getCollection } from 'astro:content';
import { spaces } from '../config/spaces';

export async function articles() {
  const docs = await getCollection('docs', e => !e.data.draft && e.data.pagefind !== false);
  return docs.flatMap(e => {
    const path = e.filePath?.replaceAll('\\', '/') ?? '';
    const space = spaces.find(s => path.includes(`/docs/${s.contentRoot}/`));
    if (!space) return [];
    return [{ id: e.id, title: e.data.title, space: space.id, spaceTitle: space.title,
      url: `/${e.id.replace(/\/?index$/, '')}/`.replace(/\/+/g, '/'), tags: e.data.tags }];
  });
}
