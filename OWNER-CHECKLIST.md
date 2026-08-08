# Before the website goes live

Everything on the site is either verified or deliberately hedged. This is the
list of things only the shop can confirm. Where an answer is still missing, the
site says less rather than guessing — an unanswered question here is never a
reason to invent something.

Each item says exactly which file to edit once you have the answer.

---

## 1. Opening hours — **needed before launch**

The site currently shows these hours, taken from third-party listings and **not
yet confirmed**:

| Day | Hours |
| --- | --- |
| Monday | 5.30am – 3pm |
| Tuesday | 5.30am – 3pm |
| Wednesday | 5.30am – 3pm |
| Thursday | 5.30am – 3pm |
| Friday | 5.30am – 3pm |
| Saturday | 6am – 1pm |
| Sunday | Closed |

Because they are unconfirmed, the live open/closed indicator says "**Usually**
open now" rather than "Open now", and the opening hours are left out of the
data that search engines read.

- [ ] Are these hours correct?
- [ ] Do they change seasonally?
- [ ] What happens on bank holidays? (The site currently just warns that hours
      may change and points people at Facebook.)

**To apply:** correct the times in `src/data/business.ts` (`reportedHours`),
then set `hours.verified` to `true`. That single change removes the hedging
everywhere and publishes the hours to search engines.

---

## 2. Google rating and review count — **needed before launch**

A third-party listing reported roughly **4.5 out of 5 from about 142 reviews**.
This is **not currently displayed**, because a rating drifts and a stale number
on the shop's own website is worse than none.

- [ ] Check the current rating and review count on Google.

**To apply:** update `reviews.rating` and `reviews.count` in
`src/data/business.ts`, then set `reviews.verified` to `true`. The rating block
appears in the Reviews section and is published to search engines.

Do this immediately before launch, not weeks in advance.

---

## 3. Food-hygiene rating

The site states, accurately, that the Food Standards Agency recorded **Good**
standards for food handling, cleanliness and food-safety management at the
inspection on **26 August 2025**.

A numeric FSA rating was reported by secondary websites but could not be
confirmed against the official FSA listing, so **no number is shown anywhere**
and no hygiene badge is displayed.

- [ ] Confirm the exact numeric rating on the official FSA page:
      <https://ratings.food.gov.uk/business/1635374/passfield-stores>

**To apply:** set `hygiene.rating` and `hygiene.ratingVerified` in
`src/data/business.ts`. Note that displaying the number also requires adding it
to the Reputation component — it is intentionally not wired up, so that nobody
can publish a rating by flipping a flag alone.

---

## 4. What the shop sells

The Food section lists categories, not a menu, and says plainly that the
selection changes. There are no prices anywhere.

- [ ] Are these the right categories?

  Breakfast rolls · Fresh sandwiches · Baguettes and filled rolls · Hot food ·
  Salads and deli sides · Cakes and sweet treats · Coffee and cold drinks

- [ ] Is anything missing, or listed that you no longer do?
- [ ] Should any prices be shown? (None are shown at present.)

**To apply:** edit `src/data/food.ts`.

---

## 5. Telephone orders

The site says "give the shop a quick call before setting off, especially if you
have something particular in mind." It does **not** promise pre-ordering,
reservations or collection, because none of that has been confirmed.

- [ ] Can customers ring ahead to check what's available? (Assumed yes — this
      is what the site currently implies.)
- [ ] Can customers pre-order or reserve food?
- [ ] If yes to pre-ordering, how should it be described?

**To apply:** the wording is in `src/components/CallBand.astro` and the notice
in `src/components/FoodSection.astro`.

---

## 6. Things the site does not mention

Each of these was left out on purpose, because it could not be verified. Say
the word and any of them can be added; until then they stay off.

- [ ] Outdoor seating or benches
- [ ] Parking
- [ ] Step-free access, or any other accessibility information
- [ ] Payment methods accepted
- [ ] Whether the shop is family-run, and for how long
- [ ] Any suppliers, local sourcing or homemade claims
- [ ] Post Office or lottery services
- [ ] Wi-Fi

Some of these appear on third-party directory listings, but directory
descriptions are frequently wrong and none of it was treated as fact.

**Catering has been deliberately and completely excluded** from the website,
including from every page, link, form and piece of search-engine data, in line
with the instruction that Passfield Stores does not offer it. Old catering
references still exist on third-party sites; those are outside this site's
control and would need contacting each directory to correct.

---

## 7. Reviews

The Reviews section summarises recurring **themes** in public feedback and says
in the copy that they are themes, not quotations. No customer names, initials,
dates or invented testimonials appear anywhere.

- [ ] Are these themes fair?

  Friendly, welcoming service · Freshly prepared food · Good value · Popular
  breakfast rolls · Good coffee · Quick and easy to take away

- [ ] Would you like specific customer reviews quoted instead? If so, they must
      be real, publicly visible, quoted accurately, kept short and linked to
      the source.

**To apply:** edit `reviews.themes` in `src/data/business.ts`.

---

## 8. Facebook

The site links to <https://www.facebook.com/PassfieldStore/> in the header,
footer and three sections, and tells people to check it for daily food and
temporary changes to opening hours.

- [ ] Is this the correct and current page?
- [ ] Is it updated often enough to point people at?

**To apply:** edit `links.facebook` in `src/data/business.ts`.

---

## 9. Photographs

Every image slot is currently a designed holding panel. The site will look
substantially better once real photographs are in place, and this is the single
biggest outstanding item.

- [ ] Supply the six photographs listed in `IMAGE-GUIDE.md`
- [ ] Confirm permission for anyone appearing in them
- [ ] Supply a logo, if the shop has one (otherwise the placeholder site icon
      stays)

---

## 10. Domain and hosting

The site is currently configured for `https://www.passfieldstores.co.uk`. This
address appears in the page's canonical link and in the data search engines
read, so it must be corrected before launch even if nothing else changes.

- [ ] What web address should the site use?

**To apply:** edit `siteUrl` in `src/data/business.ts`.

---

## 11. Privacy and analytics

The site collects nothing: no forms, no sign-ups, no analytics, no cookies of
its own. The only third-party content is the Google map in the Visit section,
which is explained on the privacy page.

- [ ] Do you want visitor statistics? (This would need a privacy-friendly,
      cookie-free analytics service, and the privacy page would need updating.)
- [ ] Would you rather remove the embedded map entirely? The written address
      and the "Get directions" button work without it.
