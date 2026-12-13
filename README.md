# arsomnia.dev

Studio website of Orlando (arsomnia). Astro 5, static output. See `REDESIGN_BRIEF.md` for the plan.

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
```

## Languages

French is the default and has no URL prefix: `/`, `/en/`, `/es/`. Pages use the same English slugs in every
language (`/work`, `/en/work`, `/es/work`).

- UI strings: `src/i18n/{fr,en,es}.ts`. English is the master; FR and ES must match its shape (type-checked).
- Helpers: `src/i18n/utils.ts` (`useTranslations`, `localizePath`, `switchLocalePath`, `alternates`).
- Shared values (email, booking link, legal details): `src/config.ts`.

## Content

Collections are declared in `src/content.config.ts`.

- `projects`: one Markdown file per project and language, `src/content/projects/<lang>/<slug>.md`.
  `draft: true` and placeholder testimonials are hidden in production builds.
- `offers`: `src/content/offers.json`. Prices are written once; text is per language.
- `faq`: `src/content/faq.json`.

Read them with `getProjects`, `getOffers` and `getFaq` from `src/lib/content.ts`.
