// Centralized route configuration — all paths managed from one place.
// Do NOT use hardcoded route strings anywhere else in the project.

export const ROUTES = {
  HOME:        '/',
  ABOUT:       '/about',
  WORK:        '/work',
  INSIGHTS:    '/insights',
  CONTACT:     '/contact',
  SERVICES:    '/services',

  // Individual service pages (numbers match the component files). SERVICE_1 is
  // the GTM OS case study, so it lives under /work.
  SERVICE_1:   '/work/gtm-os',
  SERVICE_2:   '/services/design-and-development',
  SERVICE_3:   '/services/content-production',
  SERVICE_4:   '/services/webgl-development',
  SERVICE_5:   '/services/strategy',
  SERVICE_6:   '/services/brand-identity',
  SERVICE_7:   '/services/mobile-app-development',
  SERVICE_8:   '/services/ecommerce',
  SERVICE_9:   '/services/distribution',
  SERVICE_10:  '/services/cloud-solutions',

  // Service detail (dynamic)
  SERVICE_DETAIL: '/services/:id',

  // Work case studies
  WORK_FANTOM:   '/work/simplified-management',
  WORK_WING:     '/work/gtm-publications',
  WORK_SWISHER:  '/work/podcast-studio',

  // Policy pages. Payment providers and customers look for them by these names.
  PRIVACY:  '/privacy-policy',
  TERMS:    '/terms-and-conditions',
  REFUNDS:  '/refund-and-cancellation-policy',
};

// Addresses this site used before, each pointing at the page that replaced it.
// The random codes were live from June to December 2026, so keep them working.
// vercel.json holds the same list as real 308 redirects; `npm run build` fails if
// the two disagree.
export const LEGACY_REDIRECTS = {
  '/services/1': ROUTES.SERVICE_1,
  '/services/2': ROUTES.SERVICE_2,
  '/services/3': ROUTES.SERVICE_3,
  '/services/4': ROUTES.SERVICE_4,
  '/services/5': ROUTES.SERVICE_5,
  '/services/6': ROUTES.SERVICE_6,
  '/services/7': ROUTES.SERVICE_7,
  '/services/8': ROUTES.SERVICE_8,
  '/services/9': ROUTES.SERVICE_9,
  '/services/10': ROUTES.SERVICE_10,
  '/work/fantom': ROUTES.WORK_FANTOM,
  '/work/wing': ROUTES.WORK_WING,
  '/work/swisher': ROUTES.WORK_SWISHER,
  '/a7x9k2m': ROUTES.ABOUT,
  '/w8p3n6q': ROUTES.WORK,
  '/i3f7j4r': ROUTES.INSIGHTS,
  '/c9r2y5k': ROUTES.CONTACT,
  '/s4t8v1z': ROUTES.SERVICES,
  '/s4t8v1z/m2k9p7r': ROUTES.SERVICE_1,
  '/s4t8v1z/b6n3x8w': ROUTES.SERVICE_2,
  '/s4t8v1z/p5q1h4d': ROUTES.SERVICE_3,
  '/s4t8v1z/r7v2j9f': ROUTES.SERVICE_4,
  '/s4t8v1z/t3z6c8n': ROUTES.SERVICE_5,
  '/s4t8v1z/k4y7m2x': ROUTES.SERVICE_6,
  '/s4t8v1z/d9w5b1q': ROUTES.SERVICE_7,
  '/s4t8v1z/f8r3n6k': ROUTES.SERVICE_8,
  '/s4t8v1z/h2v9t4z': ROUTES.SERVICE_9,
  '/s4t8v1z/j6p1w7c': ROUTES.SERVICE_10,
  '/w8p3n6q/x5k2m9r': ROUTES.WORK_FANTOM,
  '/w8p3n6q/q7j4v1n': ROUTES.WORK_WING,
  '/w8p3n6q/y3b8f6p': ROUTES.WORK_SWISHER,
};
