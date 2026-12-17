// Approved testimonials and client logos (brief §9, §11.8). Only what clients approved, word for word.
// `quote` is the approved original: never edit it. On other languages the translation replaces it, marked as such.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/utils';
import florencePhoto from '../assets/testimonials/florence-kahn.jpg';
import yesIKahnLogo from '../assets/clients/yes-i-kahn.png';

export type Testimonial = {
  id: string;
  name: string;
  photo: ImageMetadata;
  /** Language of the approved original. */
  lang: Lang;
  quote: string;
  translations: Partial<Record<Lang, string>>;
  role: Record<Lang, string>;
};

export const testimonials: Testimonial[] = [
  {
    // Approved by Florence Kahn on 2026-12-17, with her photo and logo. She asked not to show her site.
    id: 'yes-i-kahn',
    name: 'Florence Kahn',
    photo: florencePhoto,
    lang: 'fr',
    quote:
      'Je recommande fortement Orlando pour les créations, mises à jour et embellissements de vos sites internet : il comprend exactement ce qui est demandé, il est réactif, précis et a un vrai œil esthétique.',
    translations: {
      en: 'I highly recommend Orlando for creating, updating and enhancing your websites: he understands exactly what is asked, he is responsive, precise and has a real eye for aesthetics.',
      es: 'Recomiendo encarecidamente a Orlando para crear, actualizar y embellecer tus webs: entiende exactamente lo que se le pide, responde rápido, es preciso y tiene un verdadero ojo estético.',
    },
    role: {
      // Non-breaking spaces keep the company name on one line.
      fr: 'fondatrice de Yes\u00a0I\u00a0Kahn',
      en: 'founder of Yes\u00a0I\u00a0Kahn',
      es: 'fundadora de Yes\u00a0I\u00a0Kahn',
    },
  },
];

/** Logos shown in the Proof strip, with the client's permission (and, when allowed, a link to their site). */
export const clientLogos: { name: string; logo: ImageMetadata; url?: string }[] = [
  { name: 'Yes I Kahn', logo: yesIKahnLogo, url: 'https://www.yes-i-kahn.com/' }, // link allowed 2026-12-17
];
