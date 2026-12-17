# arsomnia.dev — Redesign brief

Owner: Orlando (arsomnia), Toulouse. Live site: https://arsomnia.dev
Stack today: Astro 5 static site, one page, Formspree form (`https://formspree.io/f/mgvplpyr`),
components `CadavreExquis` (hero drawing) and `GoldenThread` (gold dot animation).

This brief is the source of truth for the redesign. Work in phases (bottom of the file),
one phase per session, plan first, code after approval.

> **⚠ Revision 2026-12-17 — read §11 first.** §11 (end of this file) overrides anything above
> that it contradicts: launch scope (one page + legal), offers and prices (no Care plans),
> hero subline, FAQ, form budgets, and the remaining phases. Sections marked
> _(superseded 2026-12-17)_ are kept for history only.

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

## 4. Sitemap _(superseded 2026-12-17 for launch: one page + legal, see §11.1)_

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

1. **Header** _(superseded 2026-12-17, see §11.1)_ — logo · Projects · Services · Artists · About · FR/EN/ES · button "Let's talk".
   FR: Projets · Offres · Artistes · À propos · « Parlons-en ». ES: Proyectos · Servicios · Artistas · Sobre mí · « Hablemos ».
2. **Hero** (short: eyebrow + H1 + one line + two short buttons. No name, no price in the hero.)
   - Eyebrow (small caps, above H1): FR « Studio indépendant · Toulouse » · EN "Independent studio · Toulouse" · ES "Estudio independiente · Toulouse"
   - H1 FR: « Du carnet à l'écran. » (gold hand-drawn underline under « l'écran »)
   - H1 EN: "From notebook to screen."
   - H1 ES: "Del cuaderno a la pantalla."
   - _(Line superseded 2026-12-17, see §11.2. H1 and eyebrow unchanged.)_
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
6. **Offers** _(superseded 2026-12-17, see §11.3)_ — "Clear packages, clear prices" / « Des offres claires, des prix clairs ».
   Cards: Essentiel €1,500 · Signature from €3,000 · Care from €90/month. Link "All offers, including for artists →".
   Line: "Every project starts with a fixed quote. No hourly surprises."
7. **How it works** _(superseded 2026-12-17, see §11.4)_ (replaces "How I work" AND the "Simplicity • Speed • Creativity" band):
   1. A free 30-minute call. You tell me about your place or your project. I tell you what I'd build and roughly what it costs.
   2. A fixed quote within 48 hours. Scope, price and timeline, in writing.
   3. Design and build, 2 to 4 weeks. You see progress every week, on a real link.
   4. Launch and care. I stay on hand for updates, content and fixes.
8. **Testimonials** — 2 quotes (name, role, business, photo). PLACEHOLDERS until Orlando provides real ones.
9. **About preview** — real photo (placeholder until provided) + "Hi, I'm Orlando. I write, I take photos,
   and I build websites. arsomnia comes from ars, art, and insomnia: the ideas that keep you awake.
   You explain your project once, to one person, in French, English or Spanish." → "More about me".
10. **FAQ** _(superseded 2026-12-17, see §11.5)_ (accordion, `<details>`):
    - How much does a website cost? — From €1,500. Every project gets a fixed quote after a free call.
    - How long does it take? — 2 to 4 weeks for most sites.
    - Who owns the site? — You do: domain, content and code.
    - Can I update it myself? — Yes, or I do it for you on a care plan.
    - Do you use AI? — I use AI tools to build faster, which keeps prices fair. Design decisions, your images and your words stay human.
    - Do you work outside Toulouse? — Yes, remotely, in three languages.
11. **Contact** _(budget options superseded 2026-12-17, see §11.6)_ — "Tell me about your project" / « Parlez-moi de votre projet ».
    Keep: "Half-formed is fine. I reply within 24 hours."
    Fields: name · email · project type (Restaurant / hospitality, Event / culture, Outdoor / tourism,
    Artist / gallery, Other) · budget (Under €1,500, €1,500–3,000, €3,000–6,000, Over €6,000, Not sure yet)
    · when (optional) · message. Button "Send my project". Next to it: "Prefer to talk? Book a 30-min call →"
    (booking URL in config, placeholder for now). Support `?type=artist` and `?offer=signature` query params to preselect.
12. **Footer** — arsomnia · Toulouse · email · Mentions légales · Confidentialité · SIRET (placeholder) · language switch.

## 6. Other pages _(postponed 2026-12-17: only the legal page ships at launch; /artists is reconsidered on 2027-02-14; the /services offer table is superseded by §11.3. See §11)_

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

## 10. Phases (one session each; plan first, then code) _(phases 3–5 superseded 2026-12-17, see §11.10)_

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

---

## 11. Revision 2026-12-17 — align with the business plan, ship one page

Why: a review of the site on 2026-12-17 found that it speaks to three audiences at once, that its prices
contradict Orlando's business plan (and include a monthly Care plan, which he doesn't want to sell), and that
the header links to six pages that don't exist yet. Orlando decided:
prices = the plan's 3 tiers, no subscription; launch = one page + legal; artists = a card only for now;
hero = keep the H1, new subline (no "âme"/"soul").

**What does NOT change:** the paper texture, ink drawings, gold accent, Fraunces/Inter, CadavreExquis,
GoldenThread, layout and section order. The look stays exactly as it is.

**Budget:** 15 hours in total for everything in §11, including QA. Target: live by **2027-01-03**.
No new animation or drawing work before launch (the CadavreExquis melt is finished as it is).
If something doesn't fit the budget, cut it and list it under "After launch" (§11.11).

### 11.1 Launch scope: one page + legal
- Ship the home page (fr, en, es) and one legal page. No /work, /services, /artists, /about, /contact pages.
- **Header nav** → section anchors on the home: Projets `#work` · Offres `#offers` · À propos `#about`
  · FR/EN/ES · button « Parlons-en » `#contact`. Remove "Artistes" from the nav.
  EN: Projects · Offers · About · "Let's talk". ES: Proyectos · Ofertas · Sobre mí · « Hablemos ».
  (Give the Offers section the `#offers` id if it doesn't have it.)
- **Links to remove or redirect** (no link may point to a page that doesn't exist):
  - Who › Artists card "Pour les artistes →" → becomes « Parlons de votre travail → » pointing to
    `#contact` with the type preselected to Artist / gallery (`?type=artist#contact`).
  - Who › "Projets sur mesure →" → `#offers` (the custom card).
  - Work › "Tous les projets →" → remove; show every published project on the home.
  - About › "En savoir plus sur moi →" → remove (keep the drawing/photo toggle).
  - Offers › "Toutes les offres, y compris pour les artistes →" → remove.
- **Legal page** `/mentions-legales`, same slug in every locale (`/en/mentions-legales`, `/es/mentions-legales`),
  as in §4: legal notice AND privacy policy on one page, two sections with ids
  (`#mentions`, `#confidentialite`). Footer links point to those anchors. Values come from `src/config.ts`
  (owner, status micro-entrepreneur, SIRET, 31000 Toulouse, email, host = GitHub Pages / GitHub, Inc.).
  Privacy: the form collects name, email, project type, budget, timing and message, sent through Formspree,
  used only to reply to the request; kept for **2 months**, then deleted (confirmed by Orlando 2026-12-17);
  and how to ask for deletion (email). It's legally required for a French business site (LCEN, art. 6).
- Run a link check on the build: zero 404s.

### 11.2 Hero (H1 unchanged)
- Eyebrow and H1 unchanged: « Du carnet à l'écran. » / "From notebook to screen." / « Del cuaderno a la pantalla. »
- **New subline** (it names the buyer and the promise; no "tools, games"; no "âme"/"soul"):
  - FR: « Des sites à la hauteur de ce que vous faites, pour les lieux, les événements et les artistes.
    J'écris les textes, je prends les photos, je construis le site. Vous y passez deux heures. »
  - EN: "Websites that live up to what you do, for venues, events and artists. I write the words,
    take the photos and build the site. It takes two hours of your time."
  - ES: « Webs a la altura de lo que haces, para espacios, eventos y artistas. Escribo los textos,
    hago las fotos y construyo la web. Tú le dedicas dos horas. »
  - Alternative if the first one is too long at 375px (H1 + subline + primary button must stay above the fold):
    FR « Pour les lieux, les événements et les artistes. J'écris les textes, je prends les photos,
    je construis le site : vous y passez deux heures. »
- Update the home meta description to match (no "outils, jeux").

### 11.3 Offers and prices (replaces §5.6 and the §6 /services table)
Store them in `src/content/offers.json` (prices written once). Remove the offers `signature`, `experience` (replace),
`artist-portfolio`, `archive`, `care`, `care-content`. Keep the files' history in git, not on the site.

| Offer (id) | For | Includes | Price | Timeline |
| --- | --- | --- | --- | --- |
| Free call (`call`) | Everyone | 30 min: your project, what you need, a ballpark price | Free | Within the week |
| Essentiel (`essentiel`) | You have your texts and photos | 1 page, your content, mobile-first, contact, domain and hosting in your name | €900 | 1–2 weeks |
| **Complet** (`complet`) — highlight as the recommended one | You don't have time to write it | 1-hour interview, **I write the copy**, I choose and edit your photos, up to 5 pages, basic SEO, Google Business profile check, domain and hosting in your name | €1,500 | 2 weeks |
| Complet + photos (`complet-photos`) | You need images too | Everything in Complet + a half-day photo shoot (Toulouse area) + a contact or booking form | €2,400 | 2–3 weeks |
| Custom (`custom`) | An idea that fits no package: tool, game, interactive experience (like Vagari) | Scoped together | Quoted | Quoted |

Under the cards, one line, no card: **Changes after launch: on demand, at a fixed price per task, agreed before I start.
No subscription.** FR: « Après la mise en ligne : des modifications à la demande, à prix fixe par tâche, annoncé avant
de commencer. Pas d'abonnement. » ES: « Después del lanzamiento: cambios a demanda, a precio fijo por tarea, acordado
antes de empezar. Sin suscripción. »
- Every package includes: one round of changes, and fixes for 30 days after launch. Payment: 50% upfront, 50% at launch.
- Section line unchanged: "Every project starts with a fixed quote. No hourly surprises."
- **Replace "Prix HT." / "Prices excl. VAT."** with: FR « TVA non applicable : le prix affiché est le prix final. »
  EN "No VAT added: the price shown is the final price." ES « Sin IVA: el precio indicado es el precio final. »
  (Orlando is under franchise en base; his invoices carry "TVA non applicable, art. 293 B du CGI".)
- Each card button → `#contact` with `?offer=<id>` preselect (existing behaviour).

### 11.4 How it works (replaces §5.7)
1. **A free 30-minute call.** You tell me about your place or your project. I tell you what I'd do and roughly what it costs.
2. **A fixed quote within 48 hours.** Scope, price and timeline, in writing.
3. **One hour of interview.** I ask the questions and write your texts from your answers. If needed, a half-day photo shoot.
4. **Design and build in 2 weeks.** You see progress on a real link and give feedback once.
5. **Launch.** Fixes are included for 30 days. After that, changes on demand at a fixed price. No subscription.

FR: 1. « Un appel gratuit de 30 minutes. » 2. « Un devis fixe sous 48 heures. » 3. « Une heure d'entretien. »
« Je pose les questions et j'écris vos textes à partir de vos réponses. Si besoin, une demi-journée de photos. »
4. « Conception et réalisation en 2 semaines. » 5. « Mise en ligne. » « Corrections incluses pendant 30 jours. Ensuite,
des modifications à la demande, à prix fixe. Pas d'abonnement. » Translate the rest naturally.

### 11.5 FAQ (replaces §5.10)
- How much does a website cost? — From €900. Most clients choose Complet, at €1,500, where I write the texts. Every project gets a fixed quote after a free call.
- How long does it take? — 2 weeks for most sites, once we've done the interview.
- **New:** Do I have to write the texts? — No. We talk for an hour, and I write them from your answers. You read them and correct what doesn't sound like you.
- Who owns the site? — You do: domain, content and code. (unchanged)
- Can I update it myself? — Yes. Or I do it for you, at a fixed price per change. No subscription.
- Do you use AI? — **Rewrite:** "Yes, for the technical parts. That gives me more time for what matters: your words, your images and the details. The design choices stay human." FR « Oui, pour la partie technique. Ça me laisse plus de temps pour ce qui compte : vos mots, vos images et les détails. Les choix de design restent humains. » ES « Sí, para la parte técnica. Así tengo más tiempo para lo que importa: tus palabras, tus imágenes y los detalles. Las decisiones de diseño siguen siendo humanas. »
  (Never say AI makes it faster or cheaper.)
- Do you work outside Toulouse? — Yes, remotely, in three languages. For photo shoots and interviews, I travel. (small addition)

### 11.6 Contact form
- Budget options → Under €900 · €900–1,500 · €1,500–2,500 · Over €2,500 · Not sure yet.
  FR « Moins de 900 € · 900 – 1 500 € · 1 500 – 2 500 € · Plus de 2 500 € · Je ne sais pas encore ».
- `?offer=` preselect must accept the new ids (`essentiel`, `complet`, `complet-photos`, `custom`).
- Everything else unchanged.

### 11.7 Who I work with
- Keep the title and the 4 cards (artists stay as a card; the /artists page is reconsidered on 2027-02-14).
- Events card: replace "published for you every month" (sounds like a subscription) with
  "published for you whenever you need". FR « …publiés pour vous quand vous en avez besoin. »
- Restaurants card: don't use the toothy creature next to "as warm as your dining room". Use a calmer
  existing drawing until Orlando draws the fork-headed one.
- The "custom" line stays, its link goes to `#offers`.

### 11.8 Projects (facts must be exactly true: rule §9)
- ~~**Yes I Kahn:** client since 2024 … card sentence "Since 2024, I publish…"~~ _(superseded the same day, see below)_
- **Yes I Kahn: NO project card, NO screenshots** (Florence's answer, 2026-12-17: she did not allow screenshots of her site,
  because Orlando didn't create it; another agency did). Done: the three `yes-i-kahn.md` files and
  `src/assets/projects/yes-i-kahn/*` are deleted (Orlando agreed; git history keeps them). Yes I Kahn appears **only in the Proof strip**:
  - logo in its **original colours** (Orlando's choice, no grey, no hover effect), linking to https://www.yes-i-kahn.com/
    (allowed: yes). File: `src/assets/clients/yes-i-kahn.png`.
  - her photo (allowed: yes): `src/assets/testimonials/florence-kahn.jpg`
  - the testimonial, **word for word, approved by Florence on 2026-12-17** (do not edit, shorten or "fix" it):
    > Je recommande fortement Orlando pour les créations, mises à jour et embellissements de vos sites internet : il comprend exactement ce qui est demandé, il est réactif, précis et a un vrai œil esthétique.
    > — Florence Kahn, fondatrice de Yes I Kahn
  - FR shows the original. EN and ES show **only a translation** in place of the quote, ending with
    "(Translated from French)" / « (Traducido del francés) » (Orlando's choice, 2026-12-17). Current translations live in
    `src/data/testimonials.ts`; first drafts were:
    EN "I strongly recommend Orlando for creating, updating and improving your websites: he understands exactly what is asked, he's responsive, precise, and has a real eye for aesthetics."
    ES « Recomiendo encarecidamente a Orlando para crear, actualizar y embellecer vuestras webs: entiende exactamente lo que se le pide, es reactivo, preciso y tiene un verdadero ojo estético. »
  - Never describe Orlando as the creator of the Yes I Kahn site. If a line under the logo is needed:
    FR « Publication et mises à jour du site depuis 2024. » EN "Publishing and site updates since 2024." ES « Publicación y actualizaciones de la web desde 2024. »
  - Proof strip title « Ils m'ont fait confiance » stays. The separate Testimonials section (§5.8) stays hidden until there
    is a second approved quote (Tikibike), so the same quote isn't shown twice.
  - Projects at launch are therefore studio projects only (Vagari, Buscando a Hopper if its screenshot is fixed), plus
    Tikibike when its redesign is live. The layout must look complete with 2 cards.
- **Tikibike:** the first site dates from **2020** (confirmed by Orlando 2026-12-17). Stays `draft: true` until the redesign
  is live. When publishing, set `year` to the redesign's launch year and make the sentence literally true:
  "I built their first site in 2020 and redesigned it in <launch year>." FR « J'ai créé leur premier site en 2020 et je
  l'ai refait en <année>. » ES « Creé su primera web en 2020 y la rediseñé en <año>. »
- **Buscando a Hopper:** the card shows a placeholder drawing in production. Either add a screenshot with **no Hopper
  paintings** in view, or set it to `draft: true` for launch. Hopper died in 1967, so his paintings remain under
  copyright in the EU until the end of 2037; crediting him doesn't make reproducing them legal (not legal advice).
- ~~**Testimonials / proof:** when Florence Kahn approves her text, show it in the Proof strip and on the Yes I Kahn card.~~ _(superseded 2026-12-17: approved, Proof strip only, see the Yes I Kahn item above)_

### 11.9 Small fixes
- Email: when Orlando has set up `hello@arsomnia.dev` (or similar), change `src/config.ts`. TODO for Orlando, not for code.
- About text: unchanged ("I write, I take photos, and I build websites, tools and games…").

### 11.10 Remaining phases (replace §10 phases 3–5)
- **Phase 3' — Copy and offers** (§11.2–11.8): FR/EN/ES. Build passes.
- **Phase 4' — One-page shell and legal** (§11.1): anchor nav, links fixed, legal page, form preselects.
  Minimal SEO only: unique title + meta description per locale, hreflang (exists), JSON-LD `ProfessionalService`,
  sitemap, one OG image for the home.
- **Phase 5' — QA and ship:** screenshots at 375 and 1440 in 3 locales, link check (0 × 404), contrast,
  reduced motion, one real form test, Lighthouse. Merge `redesign` → `main` and deploy.

### 11.11 After launch (not now)
- /work, /about, /services as separate pages, only if visitors need them.
- /artists landing page and artist offers: decided on **2027-02-14**, based on whether conversations with
  artists showed budget.
- Tikibike before/after card (when the redesign is live), more testimonials, per-card drawings.
