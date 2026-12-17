import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const text = z.object({
  name: z.string(),
  audience: z.string(),
  includes: z.array(z.string()),
  timeline: z.string().optional(), // none for quoted offers
});

// One Markdown file per project per language: src/content/projects/<lang>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      kind: z.enum(['client', 'studio']), // shown as "Client" or "Studio project"
      sector: z.string(),
      location: z.string().optional(),
      year: z.number().optional(),
      summary: z.string(), // ONE sentence on what I did
      url: z.string().url().optional(),
      draft: z.boolean().default(false), // excluded from production builds
      testimonial: z
        .object({
          quote: z.string(),
          name: z.string().optional(),
          role: z.string().optional(),
          placeholder: z.boolean().default(false), // hidden in production builds
        })
        .optional(),
      images: z
        .object({
          desktop: image().optional(),
          mobile: image().optional(),
          logo: image().optional(), // shown instead of screenshots when the client prefers
          before: z.array(image()).optional(), // before/after slider (Tikibike)
          after: z.array(image()).optional(),
        })
        .optional(),
    }),
});

// Prices live here once; the text is per language.
const offers = defineCollection({
  loader: file('./src/content/offers.json'),
  schema: z.object({
    order: z.number(),
    featured: z.boolean().default(false), // the recommended package
    price: z.object({
      amount: z.number(), // 0 = free (or "on quote" when quoted)
      from: z.boolean(),
      quoted: z.boolean(),
    }),
    fr: text,
    en: text,
    es: text,
  }),
});

const qa = z.object({ q: z.string(), a: z.string() });
const faq = defineCollection({
  loader: file('./src/content/faq.json'),
  schema: z.object({ order: z.number(), fr: qa, en: qa, es: qa }),
});

export const collections = { projects, offers, faq };
