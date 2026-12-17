import type { Lang } from '../i18n/utils';

type Price = { amount: number; from: boolean; quoted: boolean };

const words = {
  fr: { free: 'Gratuit', from: 'À partir de', quote: 'Sur devis' },
  en: { free: 'Free', from: 'From', quote: 'On quote' },
  es: { free: 'Gratis', from: 'Desde', quote: 'Bajo presupuesto' },
} as const;

/** "€1,500", "From €900", "Free", "On quote". No VAT is added: the price shown is the final price. */
export function formatPrice(price: Price, lang: Lang): string {
  const w = words[lang];
  if (price.amount === 0) return price.quoted ? w.quote : w.free;
  const amount = new Intl.NumberFormat(lang, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price.amount);
  return price.from ? `${w.from} ${amount}` : amount;
}
