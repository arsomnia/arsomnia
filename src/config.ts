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
    address: '31000 Toulouse',
    phone: '', // TODO: optional, left empty
    host: 'GitHub Pages (GitHub, Inc.)', // deployed by .github/workflows/deploy.yml
  },
} as const;
