/**
 * ONE place per client. Fill this in first for every new project.
 * Everything else (SEO tags, structured data, footer, CSP) reads from here.
 */
export const site = {
  name: 'Client Name',
  legalName: 'Client Name B.V.',
  url: 'https://www.example.nl', // production URL, no trailing slash
  locale: 'nl_NL',
  lang: 'nl',
  description: 'Short description of the business (max ~155 characters) for search results.',
  defaultOgImage: '/images/og-default.jpg', // 1200x630

  // Business details: used in footer + LocalBusiness structured data
  business: {
    type: 'LocalBusiness', // or a more specific schema.org type, e.g. 'HomeAndConstructionBusiness'
    phone: '+31 40 000 0000',
    email: 'info@example.nl',
    kvk: '00000000',
    address: {
      street: 'Straatnaam 1',
      postalCode: '1234 AB',
      city: 'Eindhoven',
      country: 'NL',
    },
    openingHours: ['Mo-Fr 08:00-17:00'],
  },

  socials: [] as string[], // full profile URLs, e.g. 'https://www.instagram.com/...'

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /**
   * Analytics. Leave null for no tracking and no cookie banner.
   * Set to a privacy-friendly provider to enable; the consent banner then
   * appears and the script only loads after the visitor accepts.
   */
  analytics: null as null | { scriptSrc: string; domain: string; origin: string },
  // example: { scriptSrc: 'https://plausible.io/js/script.js', domain: 'example.nl', origin: 'https://plausible.io' }
};
