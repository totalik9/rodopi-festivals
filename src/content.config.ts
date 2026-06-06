import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const festivalsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/festivals' }),
  schema: z.object({
    name: z.object({
      bg: z.string(),
      en: z.string(),
    }),
    date: z.object({
      start: z.date(),
      end: z.date().optional(),
      isTentative: z.boolean().optional(),
    }),
    location: z.object({
      name: z.object({
        bg: z.string(),
        en: z.string(),
      }),
      village: z.string(),
      municipality: z.string(),
      region: z.enum(['Западни Родопи', 'Централни Родопи', 'Източни Родопи']),
      coordinates: z.object({
        lat: z.number(),
        lng: z.number(),
      }),
    }),
    description: z.object({
      bg: z.string(),
    }),
    category: z.enum(['music', 'folklore', 'food', 'religious', 'sports', 'ancient-history', 'nature', 'other']),
    images: z.array(z.object({
      src: z.string(),
      alt: z.object({
        bg: z.string(),
        en: z.string(),
      }),
      isHero: z.boolean().optional(),
      isGenerated: z.boolean().optional(),
      source: z.string().optional(),
      credit: z.string().optional(),
      license: z.string().optional(),
      licenseUrl: z.string().optional(),
    })).optional().default([]),
    website: z.string().optional(),
    year: z.number(),
  }),
});

export const collections = {
  festivals: festivalsCollection,
};
