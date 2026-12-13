// English is the master copy. fr.ts and es.ts must match this shape (see `Dict`).
// `hero`, `about`, `projects`, `contact` and `meta` are the OLD home copy (used only by HomeLegacy).
// Phase 2 removes them. New copy lives under `home`.
export const en = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Work',
    contact: 'Contact',
    services: 'Services',
    artists: 'Artists',
    book: "Let's talk",
    work: 'Projects',
    menu: 'Menu',
  },
  hero: {
    title: "Great ideas get stuck in notebooks.<br><span class='hero-title-accent'>I build them.</span>",
    subtitle:
      'I design and build <strong>portfolios, websites and web apps</strong> for artists and creative businesses — so your idea becomes something people can see, click and share.',
    cta_primary: 'See my work',
    cta_secondary: 'Free idea check',
  },
  about: {
    headline: "Hi, I'm Orlando — Product builder",
    subtitle: "For the past three years I've been building creative websites and web apps",
    intro:
      "I work between two worlds: I handle the technical build, and I care about how things look and feel. So you don't have to explain your idea to a developer and then again to a designer. You explain it once, to me.",
    how_i_work_title: 'How I work',
    how_1_title: 'Simple.',
    how_1_text: 'Clear plans, plain-language updates, no jargon.',
    how_2_title: 'Fast.',
    how_2_text: 'Short cycles, so you see your idea take shape in days, not only at the end.',
    how_3_title: 'Creative.',
    how_3_text: "I'll bring ideas to the table, not just follow a brief.",
    what_i_build_title: 'What I can build for you:',
    what_i_build_1: 'Portfolios that feel like your work — for artists, photographers, performers and companies',
    what_i_build_2: 'Your idea, made digital — apps, interactive experiences, a home for your project',
    what_i_build_3: 'Website care — updates and fixes for the site you already have, no long contract',
    what_i_build_4: 'Small automations that connect the tools you already use',
    meta: 'English · Français · Español • Toulouse / remote • Freelance projects',
    transition_banner: 'Simplicity • <em>Speed</em> • Creativity',
  },
  projects: {
    title: "Ideas I've brought to life",
    subtitle: "Don't take my word for it — open them and look around.",
    filter_apps: 'Apps',
    filter_websites: 'Websites',
    nectario: { name: 'El nectario', category: 'Writing blog' },
    hopper: { name: 'Buscando a Hopper', category: 'Photography portfolio' },
    vagari: { name: 'Vagari', category: 'Immersive experience' },
  },
  contact: {
    title: 'Tell me about your idea',
    subtitle: 'Half-formed is fine. Write a few lines, or ask for a free 30-min idea check.',
    form: {
      name: 'Name',
      name_placeholder: 'Your name',
      email: 'Email',
      email_placeholder: 'your@email.com',
      profile_type: 'You are...',
      profile_type_placeholder: 'Select an option',
      profile_type_artist: 'Artist / Creative',
      profile_type_small_business: 'Small business',
      profile_type_company: 'Company / Startup',
      profile_type_recruiter: 'Recruiter / HR',
      profile_type_other: 'Other',
      message: 'Message',
      message_placeholder: "What's your idea? Any deadline?",
      submit: 'Send my idea',
      trust_message:
        'Reply within 24h • Also open to remote, part-time or project-based frontend / web developer roles — CV on request',
    },
  },
  meta: {
    title: 'Orlando — Websites, portfolios & apps for artists and creative businesses | arsomnia',
    description:
      'I design and build portfolios, websites and web apps for artists, performers and small creative businesses. Toulouse / remote. English, French, Spanish.',
  },
  a11y: {
    skip: 'Skip to content',
    nav: 'Main navigation',
    lang: 'Language',
    close: 'Close menu',
  },
  footer: {
    legal: 'Legal notice',
    privacy: 'Privacy',
    siret: 'SIRET',
  },
  project: {
    client: 'Client',
    studio: 'Studio project',
    visit: 'Visit the site',
  },
  home: {
    meta: {
      title: 'From notebook to screen',
      description:
        'Independent studio in Toulouse. Websites, tools, games and interactive experiences for venues, events and artists. In French, English and Spanish.',
    },
    hero: {
      eyebrow: 'Independent studio · Toulouse',
      title: 'From notebook to *screen*.',
      subtitle: 'Websites, tools, games and interactive experiences for venues, events and artists.',
      cta_primary: "Let's talk",
      cta_secondary: 'See projects',
    },
    proof: {
      title: 'They trust arsomnia',
    },
    who: {
      title: 'For people who sell an experience',
      restaurants: { title: 'Restaurants and hospitality', text: 'A site as warm as your dining room. Menu, reservations and your place on Google.' },
      events: { title: 'Events and culture', text: 'Event pages, news and multilingual content, published for you every month.' },
      outdoor: { title: 'Outdoor and experiences', text: 'Activities, prices and online booking, in the languages your visitors speak.' },
      artists: { title: 'Artists and galleries', text: 'Portfolios, archives and private viewing rooms that do justice to the work.', link: 'For artists' },
      // DRAFT (not in the brief): carries the "tools, games" positioning of the hero.
      custom: 'And when an idea fits no template: tools, browser games and interactive experiences.',
      custom_link: 'Custom projects',
    },
    work: {
      title: 'Recent work',
      intro: "Don't take my word for it: open them and look around.",
      all: 'All projects',
    },
    offers: {
      title: 'Clear packages, clear prices',
      line: 'Every project starts with a fixed quote. No hourly surprises.',
      all: 'All offers, including for artists',
      cta: 'Talk about this offer', // DRAFT
      timeline: 'Timeline:',
      vat: 'Prices excl. VAT.',
    },
    how: {
      title: 'How it works',
      s1: { title: 'A free 30-minute call.', text: "You tell me about your place or your project. I tell you what I'd build and roughly what it costs." },
      s2: { title: 'A fixed quote within 48 hours.', text: 'Scope, price and timeline, in writing.' },
      s3: { title: 'Design and build, 2 to 4 weeks.', text: 'You see progress every week, on a real link.' },
      s4: { title: 'Launch and care.', text: 'I stay on hand for updates, content and fixes.' },
    },
    testimonials: {
      title: 'What clients say', // DRAFT
    },
    about: {
      title: "Hi, I'm Orlando.",
      // DRAFT first sentence: the brief says "I build websites"; widened to the new positioning.
      text: 'I write, I take photos, and I build websites, tools and games. arsomnia comes from ars, art, and insomnia: the ideas that keep you awake. You explain your project once, to one person, in French, English or Spanish.',
      more: 'More about me',
      toggle: 'Show the photo',
      photo_alt: 'Orlando, portrait photo',
    },
    faq: {
      title: 'Frequently asked questions',
    },
    contact: {
      title: 'Tell me about your project',
      intro: 'Half-formed is fine. I reply within 24 hours.',
      name: 'Name',
      email: 'Email',
      type: 'Project type',
      choose: 'Choose…',
      t_restaurant: 'Restaurant / hospitality',
      t_event: 'Event / culture',
      t_outdoor: 'Outdoor / tourism',
      t_artist: 'Artist / gallery',
      t_other: 'Other',
      budget: 'Budget',
      b_under: 'Under €1,500',
      b_low: '€1,500–3,000',
      b_mid: '€3,000–6,000',
      b_over: 'Over €6,000',
      b_unsure: 'Not sure yet',
      when: 'When?',
      optional: 'optional',
      when_ph: 'e.g. before the summer season',
      message: 'Message',
      message_ph: 'Your place, your idea, a site you like…',
      submit: 'Send my project',
      call: 'Prefer to talk? Book a 30-min call',
    },
  },
};

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<typeof en>;
