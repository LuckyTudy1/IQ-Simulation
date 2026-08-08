/**
 * Photography slots.
 *
 * No authentic photographs of Passfield Stores were available when the site
 * was built, and inventing them (stock cafés, AI-generated food) would
 * misrepresent the shop. Each slot therefore renders a designed caption panel
 * until a real photograph is supplied.
 *
 * To fill a slot, drop a file with the exact `file` name into `public/images/`.
 * The build detects it and swaps the panel for the photograph automatically —
 * no code change needed. See IMAGE-GUIDE.md for briefs and dimensions.
 */

export interface PhotoSlot {
  /** File name expected inside `public/images/`. */
  readonly file: string;
  /** Alt text used once a real photograph is in place. */
  readonly alt: string;
  /** Shown on the holding panel, and used as the brief in IMAGE-GUIDE.md. */
  readonly subject: string;
  readonly orientation: 'landscape' | 'portrait' | 'square';
  /** Frame ratio. The photograph is cropped to fit, so layout never shifts. */
  readonly ratio: readonly [number, number];
  /** Smallest acceptable supplied file, in pixels. */
  readonly minWidth: number;
  readonly minHeight: number;
  /** Where it appears on the site, for the image guide. */
  readonly placement: string;
}

export const photos = {
  storefront: {
    file: 'passfield-storefront.jpg',
    alt: 'The shop front of Passfield Stores on Passfield Road, with its signage above the entrance.',
    subject: 'The shop front on Passfield Road',
    orientation: 'portrait',
    ratio: [4, 5],
    minWidth: 1200,
    minHeight: 1500,
    placement: 'Hero, beside the headline — the first image anyone sees.',
  },
  breakfastRoll: {
    file: 'breakfast-roll-closeup.jpg',
    alt: 'A hot breakfast roll made at Passfield Stores, wrapped ready to take away.',
    subject: 'A hot breakfast roll, close up',
    orientation: 'square',
    ratio: [1, 1],
    minWidth: 1600,
    minHeight: 1600,
    placement: 'Food section, the large featured image.',
  },
  sandwiches: {
    file: 'fresh-sandwich-selection.jpg',
    alt: 'Freshly filled sandwiches and baguettes on the counter at Passfield Stores.',
    subject: 'Freshly filled sandwiches and baguettes',
    orientation: 'square',
    ratio: [1, 1],
    minWidth: 1000,
    minHeight: 1000,
    placement: 'Food section, left-hand supporting close-up.',
  },
  cakes: {
    file: 'cakes-and-treats.jpg',
    alt: 'Cakes and sweet treats on display at Passfield Stores.',
    subject: 'Cakes and sweet treats',
    orientation: 'square',
    ratio: [1, 1],
    minWidth: 1000,
    minHeight: 1000,
    placement: 'Food section, right-hand supporting close-up.',
  },
  counter: {
    file: 'counter-and-team.jpg',
    alt: 'The food counter at Passfield Stores.',
    subject: 'The food counter',
    orientation: 'landscape',
    ratio: [4, 3],
    minWidth: 1400,
    minHeight: 1050,
    placement: 'The Store section, main image.',
  },
  shelves: {
    file: 'shop-shelves.jpg',
    alt: 'Shelves of everyday groceries and essentials inside Passfield Stores.',
    subject: 'Shelves of everyday essentials',
    orientation: 'landscape',
    ratio: [3, 2],
    minWidth: 1200,
    minHeight: 800,
    placement: 'The Store section, smaller supporting image.',
  },
} as const satisfies Record<string, PhotoSlot>;

export type PhotoName = keyof typeof photos;
