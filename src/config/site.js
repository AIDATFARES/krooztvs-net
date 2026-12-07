/**
 * Krooz TV — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for Krooz TV.
 */

export const site = {
  name: 'Krooz TV',
  shortName: 'Krooz TV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['KroozTV', 'Krooz IPTV', 'KroozTV IPTV', 'Krooz TV IPTV', 'KroozTVs', 'krooztvs.net'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.krooztvs.net',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'The best IPTV subscription for live TV, sport, movies and series in up to 4K.',
  description:
    'Krooz TV: the best IPTV subscription with 50,000+ channels and 200,000+ VOD movies and series in 4K for the USA, Canada and Europe. TV guide, 1 to 3 screens, free trial and 24/7 support.',
  ogImage: '/og/krooz-share.png',
  themeColor: '#ffffff',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello Krooz TV, I would like to know more about your IPTV subscription and plans.',
  header: 'Hello Krooz TV, I have a quick question before I order.',
  support: 'Hello Krooz TV, I need help with my IPTV setup.',
  help: (topic) => `Hello Krooz TV, I read "${topic}" in the help centre but I still need help.`,
  installation: (device) => `Hello Krooz TV, could you help me set up IPTV on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello Krooz TV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hello Krooz TV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: 'Hello Krooz TV, could you confirm that the channels I watch are in your line-up?',
  category: (name) => `Hello Krooz TV, I would like details about your ${name} section.`,
  freeTrial: 'Hello Krooz TV, please set me up with a free IPTV trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Krooz TV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hello Krooz TV, please send me details about the reseller program.',
  resellerDemo: 'Hello Krooz TV, can you show me the reseller panel before I buy credits?',
  footer: 'Hello Krooz TV, I have a question for your team.',
};
