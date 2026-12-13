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
    book: 'Réserver un appel',
    work: 'Réalisations',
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
  home: {
    meta: {
      title: 'Des sites avec une âme',
      description:
        'Orlando, designer et développeur à Toulouse. Sites pour restaurants, événements, activités de plein air et artistes. Dès {price}, en ligne en 2 à 4 semaines.',
    },
    hero: {
      title: 'Ce que vous faites a une *âme*. Votre site aussi devrait en avoir une.',
      subtitle:
        'Je suis Orlando, designer et développeur à Toulouse. Je crée des sites pour restaurants, événements, activités de plein air et artistes : des sites qui transmettent votre atmosphère et font venir des réservations.',
      cta_primary: 'Réserver un appel gratuit',
      cta_secondary: 'Voir les réalisations',
      facts: 'Sites à partir de {price} · En ligne en 2 à 4 semaines · Français, English, español',
    },
  },
} satisfies Dict;
