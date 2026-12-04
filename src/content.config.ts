import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';
import { topicSchema } from 'starlight-sidebar-topics/schema';
import { normalizeTags } from './config/tags';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema({ extend: topicSchema.extend({
    tags: z.array(z.string()).default([]).transform(normalizeTags),
    notices: z.array(z.object({ type:z.enum(['incomplete','development','outdated','archived','spoiler']), reason:z.string().trim().min(1).optional(), date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v,'Invalid calendar date').optional() }).strict()).max(5).default([]),
  }) }) }),
};
