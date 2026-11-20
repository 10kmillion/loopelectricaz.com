import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { BLOG_CATEGORIES, SERVICE_AREAS } from '@/config/site';

const categories = BLOG_CATEGORIES.map((c) => c.slug) as [string, ...string[]];

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(categories),
      heroImage: image(),
      heroAlt: z.string().min(1),
      excerpt: z.string(),
      location: z.union([z.enum(SERVICE_AREAS), z.literal('')]).optional(),
      seo: z
        .object({ title: z.string().optional(), description: z.string().optional() })
        .optional(),
    }),
});

export const collections = { posts };
