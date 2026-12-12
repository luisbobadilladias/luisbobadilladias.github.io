import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Entry ids keep the language folder, e.g. "es/projects/my-project".
const keepPath = ({ entry }: { entry: string }) => entry.replace(/\.mdx?$/, '');
const base = './src/content';

const projects = defineCollection({
  loader: glob({ pattern: '*/projects/*.md', base, generateId: keepPath }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['in-progress', 'available', 'archived']),
    tags: z.array(z.string()).default([]),
    url: z.url().optional(),
    repo: z.url().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { projects };
