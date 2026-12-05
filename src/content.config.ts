// Blog posts are plain Markdown files, written in the editor at /admin
// (public/admin/config.yml mirrors these fields) or by hand.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPICS } from './topics';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // Optional shorter title for Google and AI answers (the <title> tag). Google shows about 60 characters.
    seoTitle: z.string().max(60).optional(),
    description: z.string(),
    date: z.coerce.date(),
    // Optional: when a guide was last meaningfully updated. Sent to search engines (sitemap and dateModified).
    updatedDate: z.coerce.date().optional(),
    // Topic cluster on For job seekers (content plan, Banks 2026-12-05). public/admin/config.yml lists the same options.
    topic: z.enum(TOPICS).default('Job search foundations'),
    // Optional role change shown on the guide's card on For job seekers, e.g. 'Soil technician → pricing analyst' (content plan, 2026-12-05)
    transition: z.string().optional(),
    author: z.string().default('Black Catalyst Network'),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    // Optional "In short" points: shown under the title, so readers and AI answer tools get the answer first
    summary: z.array(z.string()).default([]),
    // Optional quick answers: shown at the end of the post and sent to search engines as FAQPage schema
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { posts };
