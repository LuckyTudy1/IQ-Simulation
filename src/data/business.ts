/**
 * Single source of truth for every factual detail shown on the website.
 *
 * Editing rules for whoever maintains this site:
 *  - Nothing about the business should be typed directly into a component.
 *    If it is a fact about the shop, it belongs in this file.
 *  - Every value carries a `verified` flag where the fact is not yet confirmed
 *    by the owner. Unverified values are either hidden from the public site or
 *    presented with honest hedging — never stated as certain.
 *  - See OWNER-CHECKLIST.md for the list of items awaiting confirmation.
 */

export type Weekday =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

/** A single trading period, as 24-hour "HH:MM" strings. */
export interface TradingPeriod {
  readonly open: string;
  readonly close: string;
}

/** `null` means closed all day. */
export type DayHours = TradingPeriod | null;

export type OpeningHours = Readonly<Record<Weekday, DayHours>>;

export const WEEKDAYS: readonly Weekday[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

/** Display labels, kept beside the day keys so components never hard-code them. */
export const WEEKDAY_LABELS: Readonly<Record<Weekday, string>> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

/**
 * Opening hours as currently reported by third-party listings.
 *
 * NOT YET CONFIRMED BY THE OWNER. While `hours.verified` is false the site
 * hedges the live status wording ("Usually open" rather than "Open now") and
 * labels the hours table as reported rather than official.
 *
 * Deliberately NOT taken from the premises licence register — permitted
 * licensing hours are not the same thing as customer trading hours.
 */
const reportedHours: OpeningHours = {
  monday: { open: '05:30', close: '15:00' },
  tuesday: { open: '05:30', close: '15:00' },
  wednesday: { open: '05:30', close: '15:00' },
  thursday: { open: '05:30', close: '15:00' },
  friday: { open: '05:30', close: '15:00' },
  saturday: { open: '06:00', close: '13:00' },
  sunday: null,
};

export interface Business {
  readonly name: string;
  /** One-line description used in metadata and structured data. */
  readonly summary: string;
  readonly telephone: {
    /** How the number is written for people to read. */
    readonly display: string;
    /** E.164 form, used for `tel:` links and structured data. */
    readonly link: string;
  };
  readonly address: {
    readonly street: string;
    readonly locality: string;
    readonly town: string;
    readonly county: string;
    readonly postcode: string;
    readonly country: string;
    /** Address as separate lines, for rendering without re-typing it. */
    readonly lines: readonly string[];
    /** Single-line form for metadata and structured data. */
    readonly oneLine: string;
  };
  /**
   * Coordinates are omitted deliberately. No verified latitude/longitude was
   * available, and structured data must not carry invented values. Add a
   * `geo` block here once the owner confirms the exact position.
   */
  readonly hours: {
    readonly timeZone: string;
    readonly verified: boolean;
    readonly value: OpeningHours;
  };
  readonly links: {
    readonly facebook: string;
    readonly directions: string;
    readonly foodStandardsAgency: string;
  };
  readonly reviews: {
    readonly verified: boolean;
    readonly rating: number;
    readonly count: number;
    readonly scale: number;
    readonly source: string;
    readonly sourceUrl: string;
    /**
     * Recurring themes observed in public customer feedback. These are
     * summaries of what people mention repeatedly — NOT quotations, and not
     * attributed to any named person.
     */
    readonly themes: readonly string[];
  };
  readonly hygiene: {
    /** Date of the inspection recorded by the Food Standards Agency. */
    readonly inspectionDate: string;
    readonly inspectionDateLabel: string;
    readonly authority: string;
    /** The three areas the FSA scores, all recorded as Good. */
    readonly areas: readonly { readonly label: string; readonly result: string }[];
    /**
     * A numeric FSA rating was reported by secondary sources but could not be
     * confirmed against the official listing, so it is NOT displayed anywhere.
     * Set `ratingVerified` to true and fill in `rating` only after checking the
     * official FSA page directly.
     */
    readonly ratingVerified: boolean;
    readonly rating: number | null;
  };
  /** Canonical site origin. Update once the real domain is chosen. */
  readonly siteUrl: string;
}

export const business: Business = {
  name: 'Passfield Stores',
  summary:
    'An independent village store on Passfield Road near Liphook, serving freshly prepared breakfast rolls, sandwiches, hot food, drinks and everyday essentials.',
  telephone: {
    display: '01428 751261',
    link: '+441428751261',
  },
  address: {
    street: 'Passfield Road',
    locality: 'Passfield',
    town: 'Liphook',
    county: 'Hampshire',
    postcode: 'GU30 7RH',
    country: 'GB',
    lines: ['Passfield Road', 'Passfield', 'Liphook', 'Hampshire', 'GU30 7RH'],
    oneLine: 'Passfield Road, Passfield, Liphook, Hampshire, GU30 7RH',
  },
  hours: {
    timeZone: 'Europe/London',
    verified: false,
    value: reportedHours,
  },
  links: {
    facebook: 'https://www.facebook.com/PassfieldStore/',
    directions:
      'https://www.google.com/maps/search/?api=1&query=Passfield+Stores+Passfield+Road+Liphook+GU30+7RH',
    foodStandardsAgency: 'https://ratings.food.gov.uk/business/1635374/passfield-stores',
  },
  reviews: {
    verified: false,
    rating: 4.5,
    count: 142,
    scale: 5,
    source: 'Google',
    sourceUrl:
      'https://www.google.com/maps/search/?api=1&query=Passfield+Stores+Passfield+Road+Liphook+GU30+7RH',
    themes: [
      'Friendly, welcoming service',
      'Freshly prepared food',
      'Good value',
      'Popular breakfast rolls',
      'Good coffee',
      'Quick and easy to take away',
    ],
  },
  hygiene: {
    inspectionDate: '2025-08-26',
    inspectionDateLabel: 'August 2025',
    authority: 'Food Standards Agency',
    areas: [
      { label: 'Hygienic food handling', result: 'Good' },
      { label: 'Cleanliness and condition of facilities', result: 'Good' },
      { label: 'Management of food safety', result: 'Good' },
    ],
    ratingVerified: false,
    rating: null,
  },
  siteUrl: 'https://www.passfieldstores.co.uk',
};

/** `tel:` href, built once so no component has to remember the format. */
export const telHref = `tel:${business.telephone.link}`;
