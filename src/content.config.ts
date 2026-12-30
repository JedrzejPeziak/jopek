import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const artykuly = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/artykuly' }),
  schema: z.object({
    tytul: z.string(),
    data: z.coerce.date(),
    kategoria: z.enum(['aktualnosci', 'publikacje']),
    // Kolejność przy tej samej dacie (mniejsza liczba = wyżej); w nowych artykułach można pominąć
    kolejnosc: z.number().default(0),
  }),
});

const obszary = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/obszary' }),
  schema: z.object({
    tytul: z.string(),
    kolejnosc: z.number(),
    // Szerokość pierwszego akapitu obok zdjęcia, w kolumnach siatki 12-kolumnowej
    szerokosc: z.union([z.literal(6), z.literal(8)]).default(6),
    wstep: z.string(),
  }),
});

const dokumenty = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/dokumenty' }),
  schema: z.object({ tytul: z.string() }),
});

export const collections = { artykuly, obszary, dokumenty };
