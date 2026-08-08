/**
 * Builds the JSON-LD description of the business.
 *
 * The guiding rule is that nothing enters this object unless it is verified.
 * Unverified opening hours, the review rating and the food-hygiene score are
 * all omitted rather than guessed, and the builder picks them up automatically
 * once the corresponding `verified` flag in `business.ts` is switched on.
 *
 * Deliberately absent: email address, price range, geo coordinates, menu,
 * delivery options, founding date and any service the shop does not offer.
 */

import { WEEKDAY_LABELS, WEEKDAYS } from '../data/business.ts';
import type { Business } from '../data/business.ts';

interface OpeningHoursSpecification {
  '@type': 'OpeningHoursSpecification';
  dayOfWeek: string;
  opens: string;
  closes: string;
}

export function buildLocalBusinessSchema(business: Business): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    // The shop is a village convenience store that also prepares food to take
    // away, which is the closest accurate LocalBusiness subtype.
    '@type': 'ConvenienceStore',
    name: business.name,
    description: business.summary,
    url: business.siteUrl,
    telephone: `+${business.telephone.link.replace(/^\+/, '')}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.county,
      postalCode: business.address.postcode,
      addressCountry: business.address.country,
    },
    hasMap: business.links.directions,
    sameAs: [business.links.facebook, business.links.foodStandardsAgency],
  };

  // Hours are published only once the owner has confirmed them: search engines
  // surface this directly, so a reported-but-unchecked value is worse than none.
  if (business.hours.verified) {
    const specification: OpeningHoursSpecification[] = [];
    for (const day of WEEKDAYS) {
      const period = business.hours.value[day];
      if (!period) continue;
      specification.push({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${WEEKDAY_LABELS[day]}`,
        opens: period.open,
        closes: period.close,
      });
    }
    if (specification.length > 0) {
      schema.openingHoursSpecification = specification;
    }
  }

  // An aggregateRating must reflect ratings genuinely collected by this site's
  // publisher, and must be current. It stays out until confirmed at launch.
  if (business.reviews.verified) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: business.reviews.rating,
      reviewCount: business.reviews.count,
      bestRating: business.reviews.scale,
    };
  }

  return schema;
}
