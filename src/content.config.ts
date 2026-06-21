import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content Collections
 *
 * To add a new page:
 *   1. Create a .md file in src/content/pages/
 *   2. Set showInNav: true and an order value
 *   3. The page will appear in navigation automatically
 *
 * To add a partner:
 *   Edit src/data/partners.ts (single file for all partners and logos)
 *
 * To add a highlight:
 */

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** URL slug — defaults to entry id (filename) if omitted */
    slug: z.string().optional(),
    /** Display order in navigation (lower = first) */
    order: z.number().default(99),
    /** Show this page in the header/footer navigation */
    showInNav: z.boolean().default(true),
    /** Override the nav label (defaults to title) */
    navLabel: z.string().optional(),
    /** Page template variant */
    template: z.enum(['default', 'partners', 'highlights', 'initiative']).default('default'),
  }),
});

const highlights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/highlights' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['research', 'guideline', 'partnership', 'education', 'news']).default('news'),
    summary: z.string(),
    /** Display order (lower = first); also sorted by date */
    order: z.number().default(99),
    featured: z.boolean().default(false),
    /** Link to your work — URL or site path (e.g. '/initiative#patient-resources') */
    link: z.string().optional(),
    /** Button label for the link (defaults to "View work") */
    linkLabel: z.string().default('View work'),
  }),
});

export const collections = { pages, highlights };
