/**
 * Single source of truth for business facts.
 * Placeholders are marked PLACEHOLDER — replace before launch.
 */

/**
 * Arizona ROC license number (digits only, no "ROC" prefix).
 * Leave EMPTY until the license is issued: while empty, the site must serve
 * only the branded "Coming soon" page (no service CTAs, no licensed claims)
 * and the blog is noindex. (Gate is wired up in Phase 3.)
 */
export const LICENSE_NUMBER = '369332';

export const ROC_URL = 'https://roc.az.gov';

export const SITE = {
  name: 'Loop Electric',
  domain: 'loopelectricaz.com',
  url: 'https://loopelectricaz.com',
  region: 'Northwest Tucson, AZ',
  phone: '(520) 261-0770',
  phoneHref: 'tel:+15202610770',
  // No public email — visitors use phone or the contact form (decided 2026-11-28).
} as const;

export const isLicensed = LICENSE_NUMBER.trim().length > 0;

/** Text for the compliance line. Shows XXXXXX when the number isn't set yet (styleguide only). */
export const licenseLabel = `${SITE.name} — ROC #${LICENSE_NUMBER || 'XXXXXX'}`;

/**
 * In `npm run dev` the full (licensed) site is previewed with XXXXXX placeholders
 * so the design can be reviewed. Production builds always enforce the gate.
 */
export const showLicensedContent = isLicensed || import.meta.env.DEV;

/** Cities/communities served. Used by the post "location" field and the Service Area page. */
export const SERVICE_AREAS = [
  'Tucson',
  'Oro Valley',
  'Marana',
  'Catalina Foothills',
  'Casas Adobes',
  'Tortolita',
  'Picture Rocks',
  'Catalina',
] as const;

export const BLOG_CATEGORIES = [
  { slug: 'panels', label: 'Panels' },
  { slug: 'ev-chargers', label: 'EV Chargers' },
  { slug: 'lighting', label: 'Lighting' },
  { slug: 'troubleshooting', label: 'Troubleshooting' },
  { slug: 'commercial', label: 'Commercial' },
] as const;
export type CategorySlug = (typeof BLOG_CATEGORIES)[number]['slug'];
export const categoryLabel = (slug: string) =>
  BLOG_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

/** Blog author. PLACEHOLDERS — replace name, role, bio, and photo. */
export const AUTHOR = {
  name: 'Adam Lehrman',
  role: 'Owner & Electrician',
  bio: 'Adam Lehrman is the owner and electrician behind Loop Electric.',
} as const;

/** False while AUTHOR still has placeholders: hides the blog author box. */
export const hasOwnerInfo = !/\[/.test(AUTHOR.name + AUTHOR.bio);

/** Set to true once src/assets/images/site/author.jpg is replaced with the owner's real photo. */
export const hasOwnerPhoto = false;

/** About page "Meet the owner" story, one string per paragraph (owner-approved 2026-11-30). */
export const ABOUT_STORY: string[] = [
  'After years of working desk jobs, including founding and running Tucson Foodie for 10 years, I wanted a career that was more technical and hands-on, so I switched to electrical work.',
  'I picked it up quickly. After just two years in the trade, I was running the electrical on a 50-home development: leading the crews in the field and working right alongside them. I moved into service work not long after.',
];

/** About page "Why Loop?" section. Empty = section hidden. PENDING from owner. */
export const ABOUT_NAME_STORY = '';

/** The About page is listed, linked and indexed only once the owner's story is in. */
export const aboutReady = hasOwnerInfo && ABOUT_STORY.length > 0;

/** Services offered. DRAFT — confirm with owner. Used by the home page and the contact form. */
export const SERVICES = [
  { slug: 'lighting', icon: 'bulb', title: 'Lighting & Fans', body: 'Recessed, under-cabinet, ceiling fans and outdoor lighting, inside and out.',
    examples: ['Recessed and under-cabinet lighting', 'Ceiling fans and fixture swaps', 'Outdoor, security and landscape lighting', 'Dimmers, switches and smart controls'] },
  { slug: 'troubleshooting', icon: 'wrench', title: 'Troubleshooting & Repairs', body: 'Breakers that trip, outlets that quit, lights that flicker. We find the cause and fix it.',
    examples: ['Breakers that keep tripping', 'Dead outlets or partial power loss', 'Flickering or dimming lights', 'Warm outlets, buzzing or burning smells'] },
  { slug: 'ev-chargers', icon: 'plug', title: 'EV Chargers', body: 'Level 2 charger installs, including a load check to confirm your panel can support it.',
    examples: ['Level 2 (240V) charger installation', 'Panel capacity check before install', 'Garage and driveway placement', 'Permitting where required'] },
  { slug: 'outlets-circuits', icon: 'outlet', title: 'Outlets & Circuits', body: 'New circuits, added outlets, GFCI protection and dedicated lines for appliances and shops.',
    examples: ['New outlets and dedicated circuits', 'GFCI and AFCI protection', '240V circuits for appliances, shops and spas', 'Outdoor and weatherproof outlets'] },
  { slug: 'panels', icon: 'panel', title: 'Panel Upgrades', body: 'Replace an aging or undersized panel so your home can handle A/C, EV charging and modern kitchens.',
    examples: ['Main panel replacement or upgrade (e.g. 100A to 200A)', 'Replacing panels with known problem breakers', 'Subpanels for garages, casitas and additions', 'Load calculations before adding big appliances'] },
  { slug: 'commercial', icon: 'building', title: 'Light Commercial', body: 'Tenant improvements, lighting and repairs for small offices and shops.',
    examples: ['Tenant improvements for small spaces', 'Lighting upgrades and repairs', 'Added circuits and outlets', 'Troubleshooting and service calls'] },
] as const;
