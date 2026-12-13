import type { Dict } from './en';

// Temporary French version of the old home copy. Phase 2 replaces it with the brief's final lines.
export const fr = {
  nav: {
    home: 'Accueil',
    about: 'À propos',
    projects: 'Réalisations',
    contact: 'Contact',
    services: 'Offres',
    artists: 'Artistes',
    book: 'Parlons-en',
    work: 'Projets',
    menu: 'Menu',
  },
  hero: {
    title: "Les belles idées restent dans les carnets.<br><span class='hero-title-accent'>Je les construis.</span>",
    subtitle:
      'Je conçois et je construis des <strong>portfolios, des sites et des applications web</strong> pour les artistes et les entreprises créatives, pour que votre idée devienne quelque chose que l’on peut voir, cliquer et partager.',
    cta_primary: 'Voir mon travail',
    cta_secondary: 'Parlons de votre idée',
  },
  about: {
    headline: 'Bonjour, je suis Orlando',
    subtitle: 'Depuis trois ans, je crée des sites et des applications web créatifs.',
    intro:
      "Je travaille entre deux mondes : je m’occupe de la technique, et je tiens à ce que tout soit beau et agréable à utiliser. Vous n’avez pas à expliquer votre idée à un développeur, puis à un designer. Vous l’expliquez une fois, à moi.",
    how_i_work_title: 'Ma façon de travailler',
    how_1_title: 'Simple.',
    how_1_text: 'Des plans clairs, des nouvelles en mots simples, pas de jargon.',
    how_2_title: 'Rapide.',
    how_2_text: 'Des cycles courts : vous voyez votre idée prendre forme en quelques jours, pas seulement à la fin.',
    how_3_title: 'Créatif.',
    how_3_text: 'J’apporte des idées, je ne me contente pas de suivre un cahier des charges.',
    what_i_build_title: 'Ce que je peux construire pour vous :',
    what_i_build_1: 'Des portfolios qui ressemblent à votre travail, pour artistes, photographes, interprètes et entreprises',
    what_i_build_2: 'Votre idée, passée au numérique : applications, expériences interactives, une maison pour votre projet',
    what_i_build_3: 'Le suivi de votre site : mises à jour et corrections, sans long contrat',
    what_i_build_4: 'Des petits automatismes qui relient les outils que vous utilisez déjà',
    meta: 'English · Français · Español • Toulouse / à distance • Projets en freelance',
    transition_banner: 'Simplicité • <em>Rapidité</em> • Créativité',
  },
  projects: {
    title: 'Des idées devenues réelles',
    subtitle: 'Ne me croyez pas sur parole : ouvrez-les et promenez-vous.',
    filter_apps: 'Applications',
    filter_websites: 'Sites web',
    nectario: { name: 'El nectario', category: "Blog d'écriture" },
    hopper: { name: 'Buscando a Hopper', category: 'Portfolio photo' },
    vagari: { name: 'Vagari', category: 'Expérience immersive' },
  },
  contact: {
    title: 'Parlez-moi de votre idée',
    subtitle: 'Une idée à moitié formée, c’est très bien. Écrivez quelques lignes, ou demandez un échange gratuit de 30 minutes.',
    form: {
      name: 'Nom',
      name_placeholder: 'Votre nom',
      email: 'Email',
      email_placeholder: 'votre@email.com',
      profile_type: 'Vous êtes...',
      profile_type_placeholder: 'Choisissez une option',
      profile_type_artist: 'Artiste / Créatif',
      profile_type_small_business: 'Petite entreprise',
      profile_type_company: 'Entreprise / Startup',
      profile_type_recruiter: 'Recruteur / RH',
      profile_type_other: 'Autre',
      message: 'Message',
      message_placeholder: 'Quelle est votre idée ? Une échéance ?',
      submit: 'Envoyer mon idée',
      trust_message:
        'Réponse sous 24 h • Ouvert aussi à des missions de développeur web front-end, à distance, à temps partiel ou par projet : CV sur demande',
    },
  },
  meta: {
    title: 'Orlando — Sites web, portfolios et applications pour artistes et créatifs | arsomnia',
    description:
      'Je conçois et je construis des portfolios, des sites et des applications web pour artistes, interprètes et petites entreprises créatives. Toulouse / à distance. Français, anglais, espagnol.',
  },
  a11y: {
    skip: 'Aller au contenu',
    nav: 'Navigation principale',
    lang: 'Langue',
    close: 'Fermer le menu',
  },
  footer: {
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    siret: 'SIRET',
  },
  project: {
    client: 'Client',
    studio: 'Projet studio',
    visit: 'Voir le site',
  },
  home: {
    meta: {
      title: 'Du carnet à l’écran',
      description:
        'Studio indépendant à Toulouse. Sites, outils, jeux et expériences interactives pour lieux, événements et artistes. En français, anglais et espagnol.',
    },
    hero: {
      eyebrow: 'Studio indépendant · Toulouse',
      title: 'Du carnet à *l’écran*.',
      subtitle: 'Sites, outils, jeux et expériences interactives pour lieux, événements et artistes.',
      cta_primary: 'Parlons-en',
      cta_secondary: 'Voir les projets',
    },
    proof: {
      title: 'Ils m’ont fait confiance',
    },
    who: {
      title: 'Pour ceux qui vendent une expérience',
      restaurants: { title: 'Restaurants et hôtellerie', text: 'Un site aussi chaleureux que votre salle. Carte, réservations et votre place sur Google.' },
      events: { title: 'Événements et culture', text: 'Pages d’événements, actualités et contenus en plusieurs langues, publiés pour vous chaque mois.' },
      outdoor: { title: 'Plein air et expériences', text: 'Activités, tarifs et réservation en ligne, dans les langues de vos visiteurs.' },
      artists: { title: 'Artistes et galeries', text: 'Portfolios, archives et salons de visionnage privés, à la hauteur de l’œuvre.', link: 'Pour les artistes' },
      // DRAFT (not in the brief): carries the "tools, games" positioning of the hero.
      custom: 'Et quand une idée ne rentre dans aucun modèle : outils, jeux dans le navigateur, expériences interactives.',
      custom_link: 'Projets sur mesure',
    },
    work: {
      title: 'Projets récents',
      intro: 'Ne me croyez pas sur parole : ouvrez-les et faites un tour.',
      all: 'Tous les projets',
    },
    offers: {
      title: 'Des offres claires, des prix clairs',
      line: 'Chaque projet commence par un devis fixe. Pas de surprise à l’heure.',
      all: 'Toutes les offres, y compris pour les artistes',
      cta: 'En parler', // DRAFT
      timeline: 'Délai :',
      vat: 'Prix HT.',
    },
    how: {
      title: 'Comment ça marche',
      s1: { title: 'Un appel gratuit de 30 minutes.', text: 'Vous me parlez de votre lieu ou de votre projet. Je vous dis ce que je construirais et à peu près combien cela coûte.' },
      s2: { title: 'Un devis fixe sous 48 heures.', text: 'Périmètre, prix et délais, par écrit.' },
      s3: { title: 'Conception et réalisation, 2 à 4 semaines.', text: 'Vous voyez l’avancement chaque semaine, sur un vrai lien.' },
      s4: { title: 'Mise en ligne et suivi.', text: 'Je reste disponible pour les mises à jour, les contenus et les corrections.' },
    },
    testimonials: {
      title: 'Ce qu’en disent mes clients', // DRAFT
    },
    about: {
      title: 'Bonjour, je suis Orlando.',
      // DRAFT first sentence: the brief says "I build websites"; widened to the new positioning.
      text: 'J’écris, je prends des photos, et je crée des sites, des outils et des jeux. arsomnia vient de ars, l’art, et d’insomnia : les idées qui empêchent de dormir. Vous expliquez votre projet une seule fois, à une seule personne, en français, en anglais ou en espagnol.',
      more: 'En savoir plus sur moi',
      toggle: 'Voir la photo',
      photo_alt: 'Orlando, photo portrait',
    },
    faq: {
      title: 'Questions fréquentes',
    },
    contact: {
      title: 'Parlez-moi de votre projet',
      intro: 'Une idée encore floue, c’est très bien. Je réponds sous 24 heures.',
      name: 'Nom',
      email: 'E-mail',
      type: 'Type de projet',
      choose: 'Choisir…',
      t_restaurant: 'Restaurant / hôtellerie',
      t_event: 'Événement / culture',
      t_outdoor: 'Plein air / tourisme',
      t_artist: 'Artiste / galerie',
      t_other: 'Autre',
      budget: 'Budget',
      b_under: 'Moins de 1 500 €',
      b_low: '1 500 – 3 000 €',
      b_mid: '3 000 – 6 000 €',
      b_over: 'Plus de 6 000 €',
      b_unsure: 'Je ne sais pas encore',
      when: 'Pour quand ?',
      optional: 'facultatif',
      when_ph: 'ex. avant la saison d’été',
      message: 'Message',
      message_ph: 'Votre lieu, votre idée, un site que vous aimez…',
      submit: 'Envoyer mon projet',
      call: 'Vous préférez en parler ? Réservez un appel de 30 min',
    },
  },
} satisfies Dict;
