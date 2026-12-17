# arsomnia.dev

Studio website of Orlando (arsomnia), designer-developer in Toulouse.
Redesign in progress: REDESIGN_BRIEF.md is the source of truth. Read it before any change.

## Stack
- Astro 5, static output. Built-in i18n routing: fr (default, no prefix), en, es.
- Plain CSS with custom properties (design tokens). No CSS framework unless agreed.
- Form: Formspree. Fonts self-hosted via Fontsource.

## How to work with me
- Start each phase in plan mode. Show the plan, wait for my OK, then code.
- Work on the `redesign` branch. Small commits with clear messages.
- Ask before deleting a component, a page or an asset.
- After a visual change, check it at 375px and 1440px wide.
- Run `npm run build` before saying a phase is done.

## Copy rules
- English is the master copy; French lines in the brief are final; translate the rest naturally.
- Plain, warm, short sentences. Speak as "I". No jargon ("product builder", "stack", "leverage").
- Never invent testimonials, quotes, logos, metrics or client results. Use marked TODO placeholders,
  hidden in production builds.
- Label projects honestly: Client or Studio project.

## Design rules
- Keep the paper texture, ink drawings, gold accent, CadavreExquis and GoldenThread.
- Gold only for highlights. Body text must pass WCAG AA on the paper background.
- No blank first screen: drawings render in HTML; animation is progressive enhancement and respects prefers-reduced-motion.
- Mobile first: H1, subline and the primary button visible on a 375×812 screen.
