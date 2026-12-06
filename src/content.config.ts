import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  href: z.string().url(),
});

const metric = z.object({
  value: z.string(), // shown as written, e.g. "75%", "4,026", "5/5"
  label: z.string(),
});

// One entry type for everything on the site (design decision v1).
const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: z
    .object({
      type: z.enum(['project', 'artifact', 'skill', 'story']),
      title: z.string(),
      summary: z.string().max(200),
      meta: z.string(), // short mono line on the card, e.g. "AI / LLM · Rank 80"
      track: z.enum(['ai-llm', 'backend', 'data-science']).optional(), // projects only
      stack: z.array(z.string()).default([]),
      links: z.array(link).default([]),
      metrics: z.array(metric).max(3).default([]),
      observes: z.object({ label: z.string(), text: z.string() }).optional(),
      decides: z.object({ label: z.string(), text: z.string() }).optional(),
      weak_spot: z.string().optional(),
      featured: z.boolean().default(false),
      case_study: z.boolean().default(false), // has its own page under /work/
      order: z.number().int().default(100), // lower comes first
    })
    .refine((e) => e.type !== 'project' || (e.track && e.weak_spot && e.metrics.length === 3), {
      message: 'A project needs a track, a weak_spot and exactly 3 metrics.',
    })
    .refine((e) => e.type === 'story' || e.links.length > 0, {
      message: 'Every entry except a story needs at least one link.',
    }),
});

// Bug notebook: symptom, cause, fix, lesson.
const bugs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bugs' }),
  schema: z.object({
    project: z.string(),
    title: z.string(),
    symptom: z.string(),
    cause: z.string(),
    fix: z.string(),
    lesson: z.string(),
    order: z.number().int().default(100),
  }),
});

export const collections = { entries, bugs };
