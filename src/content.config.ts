import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORIES } from './data/categories';

/**
 * One Markdown file per project in src/content/projects.
 * Frontmatter holds the overview; the Markdown body holds the write-up.
 * To grow a page into a case study, add `## Problem`, `## Research`, `## Design`
 * (etc.) sections to the body. Pages with 3+ sections get a table of contents.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Optional long/original name shown under the title on the detail page. */
      fullTitle: z.string().optional(),
      /** 2–3 word descriptor. */
      tagline: z.string(),
      /** One sentence for cards and the page lede. */
      summary: z.string(),
      period: z.string(),
      year: z.number(),
      issuer: z.string(),
      roles: z.array(z.string()),
      /** Team size or names, e.g. "5 people". */
      team: z.string().optional(),
      categories: z.array(z.enum(CATEGORIES)).min(1),
      stack: z.array(z.string()).default([]),
      /** Award or recognition tied to the project. */
      highlight: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
      /** YouTube video id, used as the preview and embedded on the detail page. */
      youtube: z.string().optional(),
      /** Cover image in src/assets/projects/<slug>/ (optimised at build). */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Short muted loop in public/projects/<slug>/, played on card hover. */
      previewVideo: z.string().optional(),
      /** Attribution for visuals not made by me, shown under the write-up. */
      credits: z.string().optional(),
      /** Hue (0–360) for the placeholder tile until a cover exists. */
      hue: z.number().min(0).max(360).default(220),
      /** Position in the grid, ascending. */
      order: z.number(),
    }),
});

export const collections = { projects };
