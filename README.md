# Passfield Stores

Website for Passfield Stores — an independent village store on Passfield Road,
Passfield, near Liphook, Hampshire.

A single-page site plus a short privacy page. Its job is to get someone to
call the shop, find the shop, or understand what the shop sells, in that order.

---

## Running it locally

Requires Node 20 or newer.

```bash
npm install     # install dependencies
npm run dev     # development server on http://localhost:4321
```

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run check     # TypeScript and Astro diagnostics
npm test          # unit tests for the opening-hours logic
npm run verify    # check + test + build, in that order
```

---

## Editing the site

**Almost everything you would want to change lives in `src/data/`.** No fact
about the business is typed into a component, so a phone number or an opening
time is only ever changed in one place.

| File | What it holds |
| --- | --- |
| `src/data/business.ts` | Name, telephone, address, opening hours, links, review rating, food-hygiene record, site address |
| `src/data/food.ts` | The food categories shown in the Food section |
| `src/data/photos.ts` | Photograph slots, alt text and dimensions |
| `src/data/navigation.ts` | The navigation links |

Two other documents matter:

- **`OWNER-CHECKLIST.md`** — the things the shop still needs to confirm, and
  exactly which file to edit for each one. Read this before launching.
- **`IMAGE-GUIDE.md`** — what photographs are needed and how to add them.

### Verification flags

Some facts are shown differently depending on whether they have been confirmed.
This is intentional, and it is the mechanism that keeps unverified information
off the site:

- `hours.verified` — while `false`, the live indicator says "**Usually** open
  now" instead of "Open now", and the opening hours are withheld from the
  structured data search engines read.
- `reviews.verified` — while `false`, the Google rating and review count are
  not displayed at all and are withheld from structured data. The recurring
  themes are shown either way.
- `hygiene.ratingVerified` — no numeric food-hygiene rating is displayed
  anywhere. Only the three "Good" area results are shown, which is what the
  official record supports.

Set a flag to `true` once the value is confirmed, and the site adjusts itself.

---

## How it is built

- **[Astro](https://astro.build) 7** producing a fully static site. No UI
  framework: the page is HTML and CSS, with three small TypeScript modules for
  the only three things that genuinely need scripting.
- **CSS** is hand-written with design tokens in `src/styles/global.css` and
  component-scoped styles alongside each component. No utility framework, no
  CSS-in-JS.
- **Fonts** are self-hosted variable fonts, latin subset only, preloaded:
  Fraunces for headlines and Source Sans 3 for everything else — about 65 KB
  for both. Nothing is fetched from Google Fonts at runtime.
- **JavaScript** totals a few kilobytes:
  - `src/scripts/openingStatus.ts` — fills in the live open/closed status and
    marks today in the hours table.
  - `src/scripts/nav.ts` — the mobile menu and the sticky header rule.
  - `src/scripts/actionBar.ts` — shows the mobile call/directions bar once the
    hero buttons scroll away.

  With JavaScript switched off the page is fully usable: every link, the hours,
  the address and the phone number all work. The status indicator simply reads
  "Opening hours" and links to the table, rather than guessing.

### Opening-hours logic

`src/lib/opening.ts` is the one piece of real logic on the site, and it is
covered by 37 unit tests in `src/lib/opening.test.ts` (`npm test`). It handles
open, closing soon, opening soon, closed, Sunday closure, midnight boundaries,
periods that run past midnight, malformed or missing data, and British Summer
Time. Times are resolved through `Intl` in the `Europe/London` zone rather than
by manual offset arithmetic, so BST transitions are handled by the platform.

The status is computed in the browser rather than at build time. A status baked
into the HTML would be confidently wrong within the hour.

---

## Deploying

The build produces a plain static site in `dist/` — no server, no database, no
build-time API calls. It will run on any static host.

**Cloudflare Pages** (recommended — free, fast, and fine for a site like this):

1. Push this repository to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to
   Git**, and pick the repository.
3. Settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `20` or newer
4. Deploy, then add the real domain under **Custom domains**.

**Netlify**: build command `npm run build`, publish directory `dist`.

**GitHub Pages** or any other static host: run `npm run build` and upload the
contents of `dist/`.

Whichever host is used, set `siteUrl` in `src/data/business.ts` to the real
address first — it is used for the canonical link and the structured data.

---

## Notes on content

The site describes the shop as it operates now: an independent village store
selling freshly prepared breakfast and lunch food, takeaway items, drinks,
treats and everyday essentials.

**Passfield Stores does not offer catering.** No catering page, link, form or
mention exists anywhere in this project. Some third-party directories and older
listings still describe catering services; that information is out of date.

Nothing on the site is invented. There is no founding year, no owner biography,
no staff names, no awards, no supplier or sourcing claims, no delivery or online
ordering, no menu, no prices, no email address, no invented testimonials and no
claims about parking, payment or accessibility. Where something could not be
verified, it was left out — see `OWNER-CHECKLIST.md`.

---

## Licences

The two typefaces are used under the SIL Open Font License 1.1:

- Fraunces — Undercase Type
- Source Sans 3 — Adobe

Font files live in `public/fonts/` and are copied from the `@fontsource`
packages by `npm run fonts:sync`.
