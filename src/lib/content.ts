import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/utils';

const PROD = import.meta.env.PROD;

/** Projects for a language, in display order. Drafts and placeholder testimonials are hidden in production. */
export async function getProjects(lang: Lang) {
  const entries = await getCollection('projects', ({ id, data }) => id.startsWith(`${lang}/`) && !(PROD && data.draft));
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => {
      const { testimonial, ...data } = entry.data;
      return {
        slug: entry.id.split('/')[1], // anchor id: /work#tikibike
        ...data,
        testimonial: testimonial && !(PROD && testimonial.placeholder) ? testimonial : undefined,
      };
    });
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

export async function getOffers(lang: Lang) {
  const entries = await getCollection('offers');
  return entries
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => ({ id, featured: data.featured, price: data.price, ...data[lang] }));
}

export type Offer = Awaited<ReturnType<typeof getOffers>>[number];

export async function getFaq(lang: Lang) {
  const entries = await getCollection('faq');
  return entries.sort((a, b) => a.data.order - b.data.order).map(({ id, data }) => ({ id, ...data[lang] }));
}
