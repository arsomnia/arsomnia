// Legal notice (LCEN art. 6) and privacy policy, on one page: /mentions-legales (brief §11.1).
// French is the reference text; English and Spanish translate it. Every value comes from src/config.ts.
// Links use [text](url). If analytics or cookies are ever added, update "Cookies" here first.
import { site } from '../config';
import type { Lang } from './utils';

export type LegalBlock = { title: string; body: string[] };
export type LegalSection = { id: 'mentions' | 'confidentialite'; title: string; blocks: LegalBlock[] };
export type LegalCopy = { meta: { title: string; description: string }; title: string; updated: string; sections: LegalSection[] };

const { owner, email } = site;
const { siret, street, postalCode, phone, vat, host } = site.legal;
const address = `${street}, ${postalCode} ${site.city}`;
const links = {
  githubPages: 'https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages#data-collection',
  formspree: 'https://formspree.io/legal/privacy-policy',
  cal: 'https://cal.com/privacy',
  cnil: 'https://www.cnil.fr/',
};

const fr: LegalCopy = {
  meta: {
    title: 'Mentions légales',
    description: `Mentions légales et politique de confidentialité d’arsomnia, le studio de ${owner} à Toulouse.`,
  },
  title: 'Mentions légales et confidentialité',
  updated: 'Dernière mise à jour : 17 décembre 2026.',
  sections: [
    {
      id: 'mentions',
      title: 'Mentions légales',
      blocks: [
        {
          title: 'Éditeur du site',
          body: [
            `Ce site est édité par ${owner}, entrepreneur individuel (EI) sous le régime de la micro-entreprise.`,
            `SIRET : ${siret}. Adresse : ${address}. Téléphone : ${phone}. E-mail : [${email}](mailto:${email}).`,
            `${vat}.`,
          ],
        },
        { title: 'Directeur de la publication', body: [`${owner}.`] },
        {
          title: 'Hébergement',
          body: [`${host.name}, ${host.address}, États-Unis. Contact : [support.github.com](${host.contact}).`],
        },
        {
          title: 'Propriété intellectuelle',
          body: [
            'Les textes, dessins et photos de ce site sont de moi, sauf mention contraire. Merci de me demander avant de les réutiliser.',
            'Polices : Fraunces et Inter, sous licence SIL Open Font License.',
          ],
        },
      ],
    },
    {
      id: 'confidentialite',
      title: 'Confidentialité',
      blocks: [
        {
          title: 'Qui est responsable',
          body: [`${owner} (coordonnées ci-dessus) est responsable des données envoyées par le formulaire de contact.`],
        },
        {
          title: 'Ce que le formulaire collecte',
          body: [
            'Votre nom, votre e-mail, le type de projet, le budget, le délai, votre message, la langue de la page et, si vous arrivez depuis une offre, le nom de cette offre. Rien d’autre.',
          ],
        },
        {
          title: 'Pourquoi',
          body: [
            'Uniquement pour répondre à votre demande et, si vous le souhaitez, préparer un devis. Base légale : les mesures précontractuelles prises à votre demande (article 6.1.b du RGPD). Pas de newsletter, pas de prospection, pas de revente.',
          ],
        },
        {
          title: 'Qui y a accès',
          body: [
            `Le formulaire passe par Formspree (Formspree, Inc.), qui traite les données pour mon compte, notamment aux États-Unis ([politique de confidentialité de Formspree](${links.formspree})). Les messages arrivent ensuite dans ma boîte e-mail (Gmail). Personne d’autre n’y a accès.`,
          ],
        },
        {
          title: 'Combien de temps',
          body: ['Je garde les messages reçus par le formulaire 2 mois, puis je les supprime.'],
        },
        {
          title: 'Vos droits',
          body: [
            `Vous pouvez demander à accéder à vos données, à les corriger, à les supprimer, à vous opposer à leur traitement ou à les récupérer : écrivez-moi à [${email}](mailto:${email}). Je réponds sous un mois. Vous pouvez aussi adresser une réclamation à la [CNIL](${links.cnil}).`,
          ],
        },
        {
          title: 'Cookies et mesure d’audience',
          body: [
            'Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience. Les polices sont hébergées sur le site lui-même.',
          ],
        },
        {
          title: 'Hébergement et liens externes',
          body: [
            `GitHub enregistre l’adresse IP des visiteurs des sites GitHub Pages, pour des raisons de sécurité ([explications de GitHub](${links.githubPages})).`,
            `Le lien « Réservez un appel de 30 min » mène à Cal.com (Cal.com, Inc., États-Unis), qui a sa propre [politique de confidentialité](${links.cal}).`,
          ],
        },
      ],
    },
  ],
};

const en: LegalCopy = {
  meta: {
    title: 'Legal notice',
    description: `Legal notice and privacy policy of arsomnia, ${owner}’s studio in Toulouse.`,
  },
  title: 'Legal notice and privacy',
  updated: 'Last updated: 17 December 2026.',
  sections: [
    {
      id: 'mentions',
      title: 'Legal notice',
      blocks: [
        {
          title: 'Publisher',
          body: [
            `This site is published by ${owner}, sole trader (entrepreneur individuel, EI) under the French micro-entreprise scheme.`,
            `SIRET: ${siret}. Address: ${address}, France. Phone: ${phone}. Email: [${email}](mailto:${email}).`,
            `${vat} (no VAT charged).`,
          ],
        },
        { title: 'Publication director', body: [`${owner}.`] },
        {
          title: 'Hosting',
          body: [`${host.name}, ${host.address}, United States. Contact: [support.github.com](${host.contact}).`],
        },
        {
          title: 'Intellectual property',
          body: [
            'The texts, drawings and photos on this site are mine unless stated otherwise. Please ask me before reusing them.',
            'Fonts: Fraunces and Inter, under the SIL Open Font License.',
          ],
        },
      ],
    },
    {
      id: 'confidentialite',
      title: 'Privacy',
      blocks: [
        {
          title: 'Who is responsible',
          body: [`${owner} (details above) is responsible for the data sent through the contact form.`],
        },
        {
          title: 'What the form collects',
          body: [
            'Your name, your email, the project type, the budget, the timing, your message, the language of the page and, if you came from an offer, the name of that offer. Nothing else.',
          ],
        },
        {
          title: 'Why',
          body: [
            'Only to answer your request and, if you want one, to prepare a quote. Legal basis: steps taken at your request before a contract (GDPR article 6.1.b). No newsletter, no marketing, no selling of data.',
          ],
        },
        {
          title: 'Who sees it',
          body: [
            `The form goes through Formspree (Formspree, Inc.), which processes the data on my behalf, including in the United States ([Formspree’s privacy policy](${links.formspree})). Messages then arrive in my mailbox (Gmail). Nobody else has access to them.`,
          ],
        },
        {
          title: 'How long',
          body: ['I keep messages sent through the form for 2 months, then delete them.'],
        },
        {
          title: 'Your rights',
          body: [
            `You can ask to access, correct or delete your data, object to its use, or get a copy of it: write to me at [${email}](mailto:${email}). I reply within a month. You can also complain to the [CNIL](${links.cnil}), the French data protection authority.`,
          ],
        },
        {
          title: 'Cookies and analytics',
          body: ['This site sets no cookies and uses no analytics. The fonts are hosted on the site itself.'],
        },
        {
          title: 'Hosting and external links',
          body: [
            `GitHub logs the IP address of visitors to GitHub Pages sites for security purposes ([GitHub’s explanation](${links.githubPages})).`,
            `The “Book a 30-min call” link leads to Cal.com (Cal.com, Inc., United States), which has its own [privacy policy](${links.cal}).`,
          ],
        },
      ],
    },
  ],
};

const es: LegalCopy = {
  meta: {
    title: 'Aviso legal',
    description: `Aviso legal y política de privacidad de arsomnia, el estudio de ${owner} en Toulouse.`,
  },
  title: 'Aviso legal y privacidad',
  updated: 'Última actualización: 17 de diciembre de 2026.',
  sections: [
    {
      id: 'mentions',
      title: 'Aviso legal',
      blocks: [
        {
          title: 'Responsable del sitio',
          body: [
            `Este sitio lo publica ${owner}, empresario individual (entrepreneur individuel, EI) acogido al régimen francés de microempresa.`,
            `SIRET: ${siret}. Dirección: ${address}, Francia. Teléfono: ${phone}. Email: [${email}](mailto:${email}).`,
            `${vat} (sin IVA).`,
          ],
        },
        { title: 'Director de la publicación', body: [`${owner}.`] },
        {
          title: 'Alojamiento',
          body: [`${host.name}, ${host.address}, Estados Unidos. Contacto: [support.github.com](${host.contact}).`],
        },
        {
          title: 'Propiedad intelectual',
          body: [
            'Los textos, dibujos y fotos de este sitio son míos, salvo que se indique lo contrario. Pídemelo antes de reutilizarlos.',
            'Tipografías: Fraunces e Inter, con licencia SIL Open Font License.',
          ],
        },
      ],
    },
    {
      id: 'confidentialite',
      title: 'Privacidad',
      blocks: [
        {
          title: 'Quién es responsable',
          body: [`${owner} (datos arriba) es responsable de los datos enviados con el formulario de contacto.`],
        },
        {
          title: 'Qué recoge el formulario',
          body: [
            'Tu nombre, tu email, el tipo de proyecto, el presupuesto, el plazo, tu mensaje, el idioma de la página y, si llegas desde una oferta, el nombre de esa oferta. Nada más.',
          ],
        },
        {
          title: 'Para qué',
          body: [
            'Solo para responder a tu solicitud y, si lo deseas, preparar un presupuesto. Base legal: medidas precontractuales tomadas a petición tuya (artículo 6.1.b del RGPD). Sin newsletter, sin publicidad, sin venta de datos.',
          ],
        },
        {
          title: 'Quién tiene acceso',
          body: [
            `El formulario pasa por Formspree (Formspree, Inc.), que trata los datos por cuenta mía, también en Estados Unidos ([política de privacidad de Formspree](${links.formspree})). Después, los mensajes llegan a mi buzón de correo (Gmail). Nadie más tiene acceso.`,
          ],
        },
        {
          title: 'Cuánto tiempo',
          body: ['Guardo los mensajes recibidos por el formulario 2 meses y después los borro.'],
        },
        {
          title: 'Tus derechos',
          body: [
            `Puedes pedir acceder a tus datos, corregirlos, borrarlos, oponerte a su uso o recibir una copia: escríbeme a [${email}](mailto:${email}). Respondo en un plazo de un mes. También puedes presentar una reclamación ante la [CNIL](${links.cnil}), la autoridad francesa de protección de datos.`,
          ],
        },
        {
          title: 'Cookies y analítica',
          body: ['Este sitio no instala cookies ni usa herramientas de analítica. Las tipografías se alojan en el propio sitio.'],
        },
        {
          title: 'Alojamiento y enlaces externos',
          body: [
            `GitHub registra la dirección IP de quienes visitan sitios de GitHub Pages, por motivos de seguridad ([explicación de GitHub](${links.githubPages})).`,
            `El enlace «Reserva una llamada de 30 min» lleva a Cal.com (Cal.com, Inc., Estados Unidos), que tiene su propia [política de privacidad](${links.cal}).`,
          ],
        },
      ],
    },
  ],
};

export const legal: Record<Lang, LegalCopy> = { fr, en, es };
