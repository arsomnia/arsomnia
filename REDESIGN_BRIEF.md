# arsomnia.dev — Redesign brief

Owner: Orlando (arsomnia), Toulouse. Live site: https://arsomnia.dev
Stack today: Astro 5 static site, one page, Formspree form (`https://formspree.io/f/mgvplpyr`),
components `CadavreExquis` (hero drawing) and `GoldenThread` (gold dot animation).

This brief is the source of truth for the redesign. Work in phases (bottom of the file),
one phase per session, plan first, code after approval.

---

## 1. Why we are redesigning

The current site looks great and is fast, but it:
- speaks to "people with ideas stuck in notebooks", not to businesses with a budget;
- shows only personal projects, no clients, no testimonials, no prices;
- mixes a studio pitch with a job search (recruiter option, "CV on request");
- is English-only although the studio is in Toulouse;
- on mobile, hides the headline below the fold and shows a blank hero for ~2 s.

## 2. Positioning

**arsomnia is a one-person studio in Toulouse that designs and builds websites with soul
for restaurants, events, outdoor experiences and artists: sites that carry the atmosphere
of the place and turn visitors into bookings.**

Audiences, in order of priority:
1. Hospitality: restaurants, bars, boutique hotels, wineries
2. Events and culture: organisers, festivals, venues
3. Outdoor and experiences: bike, ski, guides, tourism
4. Artists, galleries, foundations (the ideal client; dedicated /artists page)

Voice: speak as "I", sign as arsomnia. Plain words, warm, no jargon ("product builder",
"stack", "automations" are banned from marketing copy). Short sentences.

AI: never in the hero. One honest FAQ answer (see copy).

## 3. Languages and routing

- French is the default, at the root (`/`). Use the same English slugs in every locale, for simplicity:
  `/work`, `/en/work`, `/es/work`.
- Locales: `fr` (default, no prefix), `en` (`/en/`), `es` (`/es/`).
- Use Astro's built-in i18n routing:
  ```js
  i18n: { defaultLocale: "fr", locales: ["fr", "en", "es"], routing: { prefixDefaultLocale: false } }
  ```
- UI strings in one dictionary per locale (e.g. `src/i18n/{fr,en,es}.ts`), long content in
  content collections with one entry per locale.
- `<link rel="alternate" hreflang>` on every page + `x-default` → French.
- Language switch in header and footer keeps the current page.
- No automatic redirect based on browser language.
- English copy below is the master. Translate FR and ES naturally (not literally); French
  lines given below are final and must be used as written.

## 4. Sitemap

| Path | Page |
| --- | --- |
| `/` | Home (long page previewing everything) |
| `/work` | All projects as cards (no individual project pages) |
| `/services` | Offers and prices, FAQ |
| `/artists` | Landing page for artists, galleries, foundations |
| `/about` | Orlando, photo, story |
| `/contact` | Form + booking link (the home also has the form) |
| `/mentions-legales` | Legal notice (FR; EN/ES translated) |
| `/confidentialite` | Privacy policy |

Projects, in this order: Tikibike (client), Yes I Kahn (client, content care),
[restaurant — placeholder, hidden until ready], Vagari (studio project),
Buscando a Hopper (studio project). el nectario is NOT in the portfolio; it is linked from /about.

Orlando wants projects kept light: NO case study pages. Each project is one card (see "Project card" in section 6),
stored in a `projects` content collection. Each card has an `id` anchor so a single project can be linked
(`/work#tikibike`).

Tikibike is being redesigned by Orlando and will be ready about 2 weeks after this brief.
Create its entry now with `draft: true` (excluded from production builds). Its card shows a before/after
image slider: "Before" screenshots in `assets-incoming/tikibike/before/`, "After" in
`assets-incoming/tikibike/after/` (added later). Until it is published, Yes I Kahn comes first,
then the studio projects; the layout must look complete with 3 cards.

## 5. Homepage, in order

1. **Header** — logo · Projects · Services · Artists · About · FR/EN/ES · button "Let's talk".
   FR: Projets · Offres · Artistes · À propos · « Parlons-en ». ES: Proyectos · Servicios · Artistas · Sobre mí · « Hablemos ».
2. **Hero** (short: eyebrow + H1 + one line + two short buttons. No name, no price in the hero.)
   - Eyebrow (small caps, above H1): FR « Studio indépendant · Toulouse » · EN "Independent studio · Toulouse" · ES "Estudio independiente · Toulouse"
   - H1 FR: « Du carnet à l'écran. » (gold hand-drawn underline under « l'écran »)
   - H1 EN: "From notebook to screen."
   - H1 ES: "Del cuaderno a la pantalla."
   - Line FR: « Sites, outils, jeux et expériences interactives pour lieux, événements et artistes. »
   - Line EN: "Websites, tools, games and interactive experiences for venues, events and artists."
   - Line ES: "Webs, herramientas, juegos y experiencias interactivas para espacios, eventos y artistas."
   - Buttons: FR « Parlons-en » (primary → #contact) · « Voir les projets » (secondary → #work).
     EN "Let's talk" · "See projects". ES « Hablemos » · « Ver proyectos ».
   - No price line and no "I'm Orlando" in the hero: prices live in the Offers section, Orlando's
     introduction in the About preview.
   - Visual: CadavreExquis drawing on the right (desktop), below the text (mobile). With the shorter H1,
     reduce H1 size so it sits on 2 lines on desktop.
3. **Proof strip** — "They trust arsomnia" / « Ils m'ont fait confiance » + grey client logos + 1 short testimonial.
4. **Who I work with** — title "For people who sell an experience" / « Pour ceux qui vendent une expérience ». 4 cards:
   - Restaurants and hospitality — "A site as warm as your dining room. Menu, reservations and your place on Google."
   - Events and culture — "Event pages, news and multilingual content, published for you every month."
   - Outdoor and experiences — "Activities, prices and online booking, in the languages your visitors speak."
   - Artists and galleries — "Portfolios, archives and private viewing rooms that do justice to the work." → /artists
5. **Selected work** — "Recent work" + keep "Don't take my word for it: open them and look around."
   Up to 4 project cards, clients first (same card as /work). Link "All projects →" to /work.
   No Apps/Websites filter.
6. **Offers** — "Clear packages, clear prices" / « Des offres claires, des prix clairs ».
   Cards: Essentiel €1,500 · Signature from €3,000 · Care from €90/month. Link "All offers, including for artists →".
   Line: "Every project starts with a fixed quote. No hourly surprises."
7. **How it works** (replaces "How I work" AND the "Simplicity • Speed • Creativity" band):
   1. A free 30-minute call. You tell me about your place or your project. I tell you what I'd build and roughly what it costs.
   2. A fixed quote within 48 hours. Scope, price and timeline, in writing.
   3. Design and build, 2 to 4 weeks. You see progress every week, on a real link.
   4. Launch and care. I stay on hand for updates, content and fixes.
8. **Testimonials** — 2 quotes (name, role, business, photo). PLACEHOLDERS until Orlando provides real ones.
9. **About preview** — real photo (placeholder until provided) + "Hi, I'm Orlando. I write, I take photos,
   and I build websites. arsomnia comes from ars, art, and insomnia: the ideas that keep you awake.
   You explain your project once, to one person, in French, English or Spanish." → "More about me".
10. **FAQ** (accordion, `<details>`):
    - How much does a website cost? — From €1,500. Every project gets a fixed quote after a free call.
    - How long does it take? — 2 to 4 weeks for most sites.
    - Who owns the site? — You do: domain, content and code.
    - Can I update it myself? — Yes, or I do it for you on a care plan.
    - Do you use AI? — I use AI tools to build faster, which keeps prices fair. Design decisions, your images and your words stay human.
    - Do you work outside Toulouse? — Yes, remotely, in three languages.
11. **Contact** — "Tell me about your project" / « Parlez-moi de votre projet ».
    Keep: "Half-formed is fine. I reply within 24 hours."
    Fields: name · email · project type (Restaurant / hospitality, Event / culture, Outdoor / tourism,
    Artist / gallery, Other) · budget (Under €1,500, €1,500–3,000, €3,000–6,000, Over €6,000, Not sure yet)
    · when (optional) · message. Button "Send my project". Next to it: "Prefer to talk? Book a 30-min call →"
    (booking URL in config, placeholder for now). Support `?type=artist` and `?offer=signature` query params to preselect.
12. **Footer** — arsomnia · Toulouse · email · Mentions légales · Confidentialité · SIRET (placeholder) · language switch.

## 6. Other pages

**/artists**
- H1 EN: "Your work deserves more than a template." FR: « Votre œuvre mérite mieux qu'un template. »
- Subline: "I'm a writer and photographer who builds websites. I make portfolios, archives and private
  viewing rooms that collectors, curators and galleries take seriously."
- Offers: Artist portfolio (from €1,200) · Archive & viewing room (from €5,000) · Exhibition or project microsite (quoted).
- Explain a viewing room in one sentence: a private page shared with chosen collectors during a show,
  with the works, prices on request and a direct inquiry button.
- Proof: Buscando a Hopper, Vagari.
- CTA "Show me your work" / « Montrez-moi votre travail » → form with type=artist.
- This page may be more experimental visually than the rest.

**/services** — three blocks (For businesses · For artists · After launch), one card per offer:

| Offer | For | Includes | Price (excl. VAT) | Timeline |
| --- | --- | --- | --- | --- |
| Free call | Everyone | 30 min: your project, what to build, a ballpark price | Free | Within the week |
| Essentiel | Small restaurant, activity, venue | Up to 4 pages, 1 language, booking or contact, Google Business profile set up | €1,500 | 2 weeks |
| Signature | Restaurants, events, tourism | Up to 8 pages, 2–3 languages, booking, menu or events, custom illustration or motion, SEO basics | From €3,000 | 3–4 weeks |
| Custom: tools, games, experiences | Cultural projects, brands, festivals, businesses with a specific need | Web app or internal tool, browser game, interactive or immersive experience (like Vagari) | From €6,000, quoted | 6+ weeks |
| Artist portfolio | Emerging and mid-career artists | Portfolio, works, bio, CV, contact, 2 languages | From €1,200 | 2 weeks |
| Archive & viewing room | Established artists, galleries, foundations | Searchable archive, private viewing rooms, inquiries, 3 languages | From €5,000 | 6+ weeks |
| Care | Any client after launch | Hosting, updates, backups, small edits | €90/month | Monthly |
| Care + content | Clients who publish | Care + up to 4 publications a month | From €240/month | Monthly |

Store offers in one data file so prices change in one place. Each card's button → form with `?offer=`.

**Project card** (used on /work and the homepage; data from the `projects` collection):
- Large image: desktop screenshot with a phone screenshot overlapping it. Tikibike: before/after slider
  (accessible: keyboard-operable, with a label).
- Client name · sector · location · tag (Client | Studio project)
- ONE sentence on what Orlando did (e.g. "Redesign of the website for a mountain-bike school in the Écrins:
  activities, prices and booking.")
- Testimonial: quote, name, role (optional field; hidden when empty)
- "Visit the site ↗" link to the live site (opens in a new tab)
- /work ends with the CTA "Have a similar project? Let's talk." (FR « Un projet en tête ? Parlons-en. »)
No social media links anywhere on the site (Orlando has no active accounts).

**/about** — real photo, short story (3 years building websites and apps; writer — link el nectario;
photographer — link Buscando a Hopper; 3 languages; meaning of the name), how I work in 2 sentences.

**Legal** — /mentions-legales and /confidentialite with placeholders for: name, status
(micro-entrepreneur), SIRET, address/domiciliation, email, hosting provider, what the form collects and why,
retention, rights. Orlando fills in the real values.

## 7. Visual direction

Keep: paper texture, near-black ink line drawings, gold accent, the exquisite corpse, the golden thread.

- **Type:** headings in a characterful serif (Fraunces or Instrument Serif), body in Inter.
  Self-host via Fontsource. No more system font stack.
- **Colour tokens** (CSS custom properties): `--paper`, `--paper-2`, `--ink`, `--ink-soft`, `--gold`, `--line`.
  Derive values from the current site. Body text must pass WCAG AA on the paper colour (current grey is too light).
  Gold is for highlights only (one word in H1, active states, hover).
- **Exquisite corpse as a system:** prepare a slot in each "Who I work with" card for a small drawing
  (fork-headed creature for restaurants, wheels for outdoor, stage for events, brush for artists).
  Orlando will draw them; use the existing drawing style as placeholder until then.
- **Ink splashes:** fewer, smaller, used as section transitions; never behind project cards.
- **Project cards:** large screenshots (desktop + phone), not logos on black.
- **Motion:** CadavreExquis renders its final state in the HTML (visible with no JS, no blank hero);
  the stroke animation is progressive enhancement, plays once, and is disabled under `prefers-reduced-motion`.
- **Mobile first:** on a 375×812 screen, H1 + subline + primary button are visible without scrolling.

## 8. SEO and tech

- Title pattern: "<Page> — arsomnia, Toulouse" (≤ 60 chars). Unique meta description per page and locale.
- OG image per page (static PNGs generated at build time is fine).
- JSON-LD `ProfessionalService` on home (name, area served: Toulouse/Occitanie, languages, url).
- `@astrojs/sitemap` with i18n.
- Privacy-friendly analytics slot (Plausible or Umami), off until Orlando adds the site ID.
- Keep Lighthouse ≥ 95 on Performance, Accessibility, SEO; page weight ≤ ~1 MB.

## 9. Content rules (non-negotiable)

- Never invent testimonials, client quotes, client logos, metrics or results. Use clearly marked
  placeholders (`TODO: testimonial from Tikibike`) and hide placeholder blocks in production builds.
- Projects are labelled honestly: Client vs Studio project.
- Don't use Edward Hopper painting reproductions in new assets until rights are checked.

## 10. Phases (one session each; plan first, then code)

- **Phase 0 — Audit & setup.** Read the repo. Create branch `redesign`. Set up i18n routing, dictionaries,
  content collections (projects, offers, faq). No visual change yet. Done when `/`, `/en/`, `/es/` build.
- **Phase 1 — Design system & shell.** Tokens, fonts, layout, header with language switch, footer with legal links,
  buttons, cards, section component. Fix the mobile hero (no blank first screen). Done when shell renders in 3 locales.
- **Phase 2 — Homepage.** Sections 2–12 with EN copy, then FR and ES. Done when every section exists in 3 locales
  and the old "How I work" / values band / recruiter text are gone.
- **Phase 3 — Pages.** /work with project cards (Tikibike as draft with before/after slider), /services from the
  offers data file, /artists, /about, legal pages.
- **Phase 4 — Conversion & SEO.** Form with new fields and query-param preselect, booking link, OG images,
  JSON-LD, sitemap, hreflang, analytics slot.
- **Phase 5 — QA.** Mobile and desktop screenshots of every page, Lighthouse, contrast check, reduced motion,
  broken links, form test. Fix, then open a PR / deploy preview.
