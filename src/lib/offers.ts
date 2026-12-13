import type { Lang } from '../i18n/utils';

type Price = { amount: number; from: boolean; per: 'once' | 'month'; quoted: boolean };

const words = {
  fr: { free: 'Gratuit', from: 'À partir de', month: '/mois', quoted: 'sur devis' },
  en: { free: 'Free', from: 'From', month: '/month', quoted: 'quoted' },
  es: { free: 'Gratis', from: 'Desde', month: '/mes', quoted: 'a presupuesto' },
} as const;

/** "From €3,000", "€90/month", "Free"... Amounts are excl. VAT. */
export function formatPrice(price: Price, lang: Lang): string {
  const w = words[lang];
  if (price.amount === 0) return w.free;
  const amount = new Intl.NumberFormat(lang, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price.amount);
  let text = price.from ? `${w.from} ${amount}` : amount;
  if (price.per === 'month') text += w.month;
  if (price.quoted) text += `, ${w.quoted}`;
  return text;
}
