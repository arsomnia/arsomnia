// English is the master copy. fr.ts and es.ts must match this shape (see `Dict`).
export const en = {
  nav: {
    about: 'About',
    services: 'Services',
    artists: 'Artists',
    book: "Let's talk",
    work: 'Projects',
    menu: 'Menu',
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
        'Independent studio in Toulouse. Websites for venues, events and artists: I write the words, take the photos and build the site. In French, English and Spanish.',
    },
    hero: {
      eyebrow: 'Independent studio · Toulouse',
      title: 'From notebook to *screen*.',
      subtitle: 'Websites that live up to what you do, for venues, events and artists. I write the words, take the photos and build the site. It takes two hours of your time.',
      cta_primary: "Let's talk",
      cta_secondary: 'See projects',
    },
    proof: {
      title: 'They trust arsomnia',
    },
    who: {
      title: 'For people who sell an experience',
      restaurants: { title: 'Restaurants and hospitality', text: 'A site as warm as your dining room. Menu, reservations and your place on Google.' },
      events: { title: 'Events and culture', text: 'Event pages, news and multilingual content, published for you whenever you need.' },
      outdoor: { title: 'Outdoor and experiences', text: 'Activities, prices and online booking, in the languages your visitors speak.' },
      artists: { title: 'Artists and galleries', text: 'Portfolios, archives and private viewing rooms that do justice to the work.', link: 'Let’s talk about your work' },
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
      cta: 'Talk about this offer', // DRAFT
      timeline: 'Timeline:',
      vat: 'No VAT added: the price shown is the final price.',
      recommended: 'Recommended',
      included: 'Every package includes one round of changes and fixes for 30 days after launch. Payment: 50% upfront, 50% at launch.',
      after: 'Changes after launch: on demand, at a fixed price per task, agreed before I start. No subscription.',
    },
    how: {
      title: 'How it works',
      s1: { title: 'A free 30-minute call.', text: 'You tell me about your place or your project. I tell you what I’d do and roughly what it costs.' },
      s2: { title: 'A fixed quote within 48 hours.', text: 'Scope, price and timeline, in writing.' },
      s3: { title: 'One hour of interview.', text: 'I ask the questions and write your texts from your answers. If needed, a half-day photo shoot.' },
      s4: { title: 'Design and build in 2 weeks.', text: 'You see progress on a real link and give feedback once.' },
      s5: { title: 'Launch.', text: 'Fixes are included for 30 days. After that, changes on demand at a fixed price. No subscription.' },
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
      b_under_900: 'Under €900',
      b_900_1500: '€900–1,500',
      b_1500_2500: '€1,500–2,500',
      b_over_2500: 'Over €2,500',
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
