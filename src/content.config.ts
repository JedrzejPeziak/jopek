import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Obszary doradztwa – src/content/obszary/*.md */
const obszary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/obszary' }),
  schema: z.object({
    title: z.string(),
    order: z.number(), // kolejność w menu i na stronie głównej
    image: z.string(), // ścieżka względem public/images/
    showOnHome: z.boolean().default(true), // kafelek na stronie głównej
  }),
});

/** Proste strony tekstowe – src/content/pages/*.md */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional(),
  }),
});

export const collections = { obszary, pages };
