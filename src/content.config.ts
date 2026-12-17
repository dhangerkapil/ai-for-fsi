import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { cases, sectors } from './data/cases';
import sources from './data/sources.json';

const resources = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/resources',
    generateId: ({ entry }) => {
      if (!/^[a-z][a-z0-9-]*\.md$/.test(entry)) throw new Error(`Use a unique, lowercase resource filename: ${entry}`);
      return entry.slice(0, -3);
    },
  }),
  schema: z.object({
    status: z.enum(['draft', 'published', 'archived', 'deprecated']),
    title: z.string().min(5),
    summary: z.string().min(25),
    kind: z.enum(['Lab', 'Workshop', 'Guide', 'Sample']),
    sectors: z.array(z.enum(sectorsKeys())).min(1),
    cases: z.array(z.string()).min(1).optional(),
    source: z.string().refine((value): value is keyof typeof sources => {
      if (!Object.hasOwn(sources, value)) return false;
      return !('exclude' in sources[value as keyof typeof sources]);
    }, 'Choose an approved, publication-eligible source in src/data/sources.json'),
    file: z.string().regex(/^(?:[\w-]+\/)*[\w-]+\.md$/),
    reviewed: z.iso.date(),
    minutes: z.number().int().positive().optional(),
    topic: z.string().min(2),
    audience: z.string().min(3),
    needs: z.string().min(10),
    limit: z.string().min(10),
    tags: z.array(z.string().min(2)).min(2),
  }).strict().refine(({ cases: ids, sectors }) =>
    !ids || ids.every((id) => cases.some((item) => item.id === id && sectors.includes(item.sector))),
  { path: ['cases'], message: 'Use case IDs from the selected industries' }),
});

function sectorsKeys() {
  return Object.keys(sectors) as (keyof typeof sectors)[];
}

export const collections = { resources };
