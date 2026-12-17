import type { Dict } from './en';

export const fr = {
  nav: {
    about: 'À propos',
    services: 'Offres',
    artists: 'Artistes',
    book: 'Parlons-en',
    work: 'Projets',
    menu: 'Menu',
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
        'Studio indépendant à Toulouse. Des sites pour les lieux, les événements et les artistes : j’écris les textes, je prends les photos, je construis le site.',
    },
    hero: {
      eyebrow: 'Studio indépendant · Toulouse',
      title: 'Du carnet à *l’écran*.',
      subtitle: 'Des sites à la hauteur de ce que vous faites, pour les lieux, les événements et les artistes. J’écris les textes, je prends les photos, je construis le site. Vous y passez deux heures.',
      cta_primary: 'Parlons-en',
      cta_secondary: 'Voir les projets',
    },
    proof: {
      title: 'Ils m’ont fait confiance',
    },
    who: {
      title: 'Pour ceux qui vendent une expérience',
      restaurants: { title: 'Restaurants et hôtellerie', text: 'Un site aussi chaleureux que votre salle. Carte, réservations et votre place sur Google.' },
      events: { title: 'Événements et culture', text: 'Pages d’événements, actualités et contenus en plusieurs langues, publiés pour vous quand vous en avez besoin.' },
      outdoor: { title: 'Plein air et expériences', text: 'Activités, tarifs et réservation en ligne, dans les langues de vos visiteurs.' },
      artists: { title: 'Artistes et galeries', text: 'Portfolios, archives et salons de visionnage privés, à la hauteur de l’œuvre.', link: 'Parlons de votre travail' },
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
      cta: 'En parler', // DRAFT
      timeline: 'Délai :',
      vat: 'TVA non applicable : le prix affiché est le prix final.',
      recommended: 'Recommandé',
      included: 'Chaque offre comprend une série de modifications et les corrections pendant 30 jours après la mise en ligne. Paiement : 50 % à la commande, 50 % à la mise en ligne.',
      after: 'Après la mise en ligne : des modifications à la demande, à prix fixe par tâche, annoncé avant de commencer. Pas d’abonnement.',
    },
    how: {
      title: 'Comment ça marche',
      s1: { title: 'Un appel gratuit de 30 minutes.', text: 'Vous me parlez de votre lieu ou de votre projet. Je vous dis ce que je ferais et à peu près combien cela coûte.' },
      s2: { title: 'Un devis fixe sous 48 heures.', text: 'Périmètre, prix et délais, par écrit.' },
      s3: { title: 'Une heure d’entretien.', text: 'Je pose les questions et j’écris vos textes à partir de vos réponses. Si besoin, une demi-journée de photos.' },
      s4: { title: 'Conception et réalisation en 2 semaines.', text: 'Vous suivez l’avancement sur un vrai lien et vous faites vos retours en une fois.' },
      s5: { title: 'Mise en ligne.', text: 'Corrections incluses pendant 30 jours. Ensuite, des modifications à la demande, à prix fixe. Pas d’abonnement.' },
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
      b_under_900: 'Moins de 900 €',
      b_900_1500: '900 – 1 500 €',
      b_1500_2500: '1 500 – 2 500 €',
      b_over_2500: 'Plus de 2 500 €',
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
