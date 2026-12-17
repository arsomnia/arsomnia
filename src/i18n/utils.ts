import { en, type Dict } from './en';
import { fr } from './fr';
import { es } from './es';

export const locales = ['fr', 'en', 'es'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'fr';

export const languages: Record<Lang, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
};

export const ui: Record<Lang, Dict> = { fr, en, es };

export function isLang(value: string | undefined): value is Lang {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Locale of a URL: `/en/...` → en, `/es/...` → es, anything else → default (fr). */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

/** Path without its locale prefix, always starting with "/". */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  const path = isLang(first) && first !== defaultLang ? '/' + rest.join('/') : pathname;
  return path || '/';
}

/** Prefix a path (e.g. "/work") with the locale. French has no prefix. */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Same page, other language (used by the language switch). */
export function switchLocalePath(url: URL, lang: Lang): string {
  return localizePath(stripLocale(url.pathname), lang);
}

/** hreflang entries for a page, plus x-default → French. Used from Phase 4. */
export function alternates(url: URL, site: URL | string) {
  const base = new URL(String(site));
  const path = stripLocale(url.pathname);
  const entries = locales.map((lang) => ({
    hreflang: lang as string,
    href: new URL(localizePath(path, lang), base).href,
  }));
  entries.push({ hreflang: 'x-default', href: new URL(localizePath(path, defaultLang), base).href });
  return entries;
}

export function useTranslations(lang: Lang) {
  return function t(key: string): string {
    const read = (dict: unknown) =>
      key.split('.').reduce<any>((value, k) => value?.[k], dict);
    return read(ui[lang]) ?? read(ui.en) ?? key;
  };
}
