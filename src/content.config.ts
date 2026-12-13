import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Pages editable by the client through the CMS (/admin/)
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    heading: z.string(),
    intro: z.string().optional(),
  }),
});

export const collections = { pages };
