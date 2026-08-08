import { business } from './business.ts';

export interface NavLink {
  readonly href: string;
  readonly label: string;
  readonly external?: boolean;
}

/**
 * Site navigation. Deliberately short: the shop needs people to find the food,
 * the address and the phone number, and nothing else competes with that.
 */
export const navLinks: readonly NavLink[] = [
  { href: '#food', label: 'Food' },
  { href: '#store', label: 'The Store' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
  { href: business.links.facebook, label: 'Facebook', external: true },
];
