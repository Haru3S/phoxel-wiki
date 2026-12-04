import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { z } from 'astro/zod';
import { topicSchema } from 'starlight-sidebar-topics/schema';
import { normalizeTags } from './config/tags';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema({ extend: topicSchema.extend({ tags: z.array(z.string()).default([]).transform(normalizeTags) }) }) }),
};
