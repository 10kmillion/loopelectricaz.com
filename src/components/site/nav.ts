import { hasOwnerInfo } from '@/config/site';

const ALL = [
  { href: '/services/', label: 'Services' },
  { href: '/service-area/', label: 'Service Area' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
] as const;

/** About is hidden until the owner's name/bio replace the placeholders. */
export const NAV = ALL.filter((i) => hasOwnerInfo || i.href !== '/about/');
