// Single source for values reused across pages. Fill the TODOs; nothing here is invented.
export const site = {
  name: 'arsomnia',
  owner: 'Orlando Corcuera',
  city: 'Toulouse',
  url: 'https://arsomnia.dev',
  email: 'scorcuera6@gmail.com',
  formEndpoint: 'https://formspree.io/f/mgvplpyr',
  bookingUrl: 'https://cal.com/orlando-corcuera-wgk31y/30min',
  analytics: { provider: '' as '' | 'plausible' | 'umami', siteId: '' },
  legal: {
    status: 'micro-entrepreneur',
    siret: '13183077000015',
    street: '27 Boulevard Lazare Carnot',
    postalCode: '31000',
    phone: '+33 7 58 13 20 72',
    vat: 'TVA non applicable, art. 293 B du CGI',
    // Deployed by .github/workflows/deploy.yml. Address from GitHub's privacy statement (no phone published).
    host: {
      name: 'GitHub Pages (GitHub, Inc.)',
      address: '88 Colin P. Kelly Jr. St., San Francisco, CA 94107',
      contact: 'https://support.github.com/',
    },
  },
} as const;
