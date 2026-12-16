import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every .md file in src/content/projects/ becomes a project.
// Files starting with "_" (like _template.md) are ignored.
const projects = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    type: z.enum(['school', 'personal']),
    tags: z.array(z.string()).default([]),
    course: z.string().optional(),
    stack: z.array(z.string()).optional(),
    links: z
      .object({
        github: z.string().optional(),
        demo: z.string().optional(),
        report: z.string().optional(),
      })
      .optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
