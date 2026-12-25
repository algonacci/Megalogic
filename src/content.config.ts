import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { portfolio } from './data/portfolio';

const solutions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/solusi' }),
  schema: z.object({
    order: z.number().int().positive(),
    title: z.string().max(48),
    description: z.string().max(155),
    label: z.string(),
    intro: z.string(),
    project: z.enum(Object.keys(portfolio) as [keyof typeof portfolio, ...(keyof typeof portfolio)[]]),
    evidence: z.string(),
    source: z.object({ label: z.string(), url: z.url() }).optional(),
    preparation: z.string(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).min(3).max(5),
  }),
});

const solutionsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/solutions-en' }),
  schema: z.object({
    urlSlug: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string().max(48),
    description: z.string().max(155),
    label: z.string(),
    intro: z.string(),
    evidence: z.string(),
    source: z.object({ label: z.string(), url: z.url() }).optional(),
    preparation: z.string(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).min(3).max(5),
  }),
});

const post = z.object({
  draft: z.boolean(),
  title: z.string(),
  author: z.string().default('Astroship'),
  category: z.string(),
  tags: z.array(z.string()),
  solution: z.string().optional(),
  keyword: z.string().optional(),
});

const localPost = post.extend({
  snippet: z.string(),
  image: z.object({ src: z.string(), alt: z.string() }),
  publishDate: z.string().transform(str => new Date(str)),
}).transform(data => ({ ...data, credit: null }));

const photoPost = post.extend({
  description: z.string().max(155),
  date: z.coerce.date(),
  keyword: z.string(),
  cover_query: z.string(),
  cover: z.url(),
  cover_alt: z.string(),
  cover_author: z.string(),
  cover_author_url: z.url(),
  cover_source_url: z.url(),
}).transform(data => ({
  ...data,
  snippet: data.description,
  publishDate: data.date,
  image: { src: data.cover + "&w=1200&q=75&auto=format&fit=crop&ar=16:9", alt: data.cover_alt },
  credit: { name: data.cover_author, author: data.cover_author_url, source: data.cover_source_url },
}));

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.union([localPost, photoPost]),
});

const teamCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    draft: z.boolean(),
    name: z.string(),
    title: z.string(),
    avatar: z.object({
      src: z.string(),
      alt: z.string(),
    }),
    publishDate: z.string().transform(str => new Date(str)),
  }),
});

export const collections = {
  'solusi': solutions,
  'solutionsEn': solutionsEn,
  'blog': blogCollection,
  'team': teamCollection,
};
