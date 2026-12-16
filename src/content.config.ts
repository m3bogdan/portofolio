import { defineCollection, reference } from 'astro:content';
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
    // Slug of an education entry in src/content/experience/ (e.g. bsc-data-science).
    // Together with `course`, this lists the project under that course.
    education: reference('experience').optional(),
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

// Every .md file in src/content/experience/ is one job or degree.
const experience = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/experience' }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    place: z.string(),
    kind: z.enum(['education', 'work']),
    start: z.string().regex(/^\d{4}-\d{2}$/, 'use YYYY-MM'),
    end: z.string().regex(/^\d{4}-\d{2}$/, 'use YYYY-MM').nullable(),
    summary: z.string().optional(),
    skills: z.array(z.string()).default([]),
    courses: z
      .array(
        z.object({
          name: z.string(),
          code: z.string().optional(),
          semester: z.string().optional(),
          ects: z.number().optional(),
          note: z.string().optional(),
        }),
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, experience };
