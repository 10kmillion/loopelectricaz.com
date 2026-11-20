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
export const LICENSE_NUMBER = '';

export const ROC_URL = 'https://roc.az.gov';

export const SITE = {
  name: 'Loop Electric',
  domain: 'loopelectricaz.com',
  url: 'https://loopelectricaz.com',
  region: 'Northwest Tucson, AZ',
  phone: '(520) 555-0100', // PLACEHOLDER
  phoneHref: 'tel:+15205550100', // PLACEHOLDER
  email: 'hello@loopelectricaz.com', // PLACEHOLDER
} as const;

export const isLicensed = LICENSE_NUMBER.trim().length > 0;

/** Text for the compliance line. Shows XXXXXX when the number isn't set yet (styleguide only). */
export const licenseLabel = `${SITE.name} — ROC #${LICENSE_NUMBER || 'XXXXXX'}`;
