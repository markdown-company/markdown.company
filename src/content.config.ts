import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const keywordSchema = z.union([z.array(z.string()), z.string()]).transform((value) => {
  if (Array.isArray(value)) {
    return value.map((item) => item.trim()).filter(Boolean);
  }
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    slug: z.string().optional(),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    tags: keywordSchema,
    author: z.string().default('Charles Henri Gayot'),
    canonicalURL: z.string().url().optional(),
    ogImage: z.string().optional(),
    excerpt: z.string().optional(),
    noindex: z.boolean().default(false),
    coverImage: image().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    tothePoint: z.boolean().default(true),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
  }),
});

const guide = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guide' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().optional(),
    tags: keywordSchema,
    author: z.string().default('Charles Henri Gayot'),
    canonicalURL: z.string().url().optional(),
    ogImage: z.string().optional(),
    coverImage: image().optional(),
    coverAlt: z.string().optional(),
    excerpt: z.string().optional(),
    noindex: z.boolean().default(false),
    order: z.number().default(0),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    tothePoint: z.boolean().default(true),
  }),
});

export const collections = { blog, guide };
