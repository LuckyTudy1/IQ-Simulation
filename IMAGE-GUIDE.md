# Photographs

The site is built for real photographs of Passfield Stores. No stock imagery,
no pictures of other shops and no AI-generated food have been used, because
none of those would show the business people are actually visiting.

Until real photographs arrive, each image slot renders a designed holding
panel — a coloured card with the subject set in the site's display typeface.
It is deliberately typographic so nobody can mistake it for a photograph of
the shop.

## How to add a photograph

1. Save the photograph with the exact file name from the table below.
2. Put it in `public/images/`.
3. Rebuild (`npm run build`). The holding panel is replaced automatically —
   no code change is needed.

The build checks for the file at each slot, so photographs can be added one at
a time; slots without a file keep their holding panel.

## Before uploading

- **Format**: JPEG for photographs. WebP or AVIF also work if you change the
  file extension in `src/data/photos.ts` to match.
- **Compression**: aim for under 300 KB per image. Anything straight off a
  phone will be several megabytes and will make the site slow on a mobile
  signal — run it through an image compressor first.
- **Cropping**: don't crop to the exact ratio yourself. Each slot crops to fit
  from the centre, so supply the full frame and leave a little room around the
  subject.
- **Light**: daylight, no flash. Photographs taken at the counter on a normal
  morning will look far better here than anything staged.

## The slots

| File name | Subject | Shape | Minimum size | Where it appears |
| --- | --- | --- | --- | --- |
| `passfield-storefront.jpg` | The shop front on Passfield Road, including the signage | Portrait, 4:5 | 1200 × 1500 | Hero, beside the headline — the first image anyone sees |
| `breakfast-roll-closeup.jpg` | A hot breakfast roll, close up | Square, 1:1 | 1600 × 1600 | Food section, the large featured image |
| `fresh-sandwich-selection.jpg` | Freshly filled sandwiches and baguettes | Square, 1:1 | 1000 × 1000 | Food section, left-hand supporting close-up |
| `cakes-and-treats.jpg` | Cakes and sweet treats | Square, 1:1 | 1000 × 1000 | Food section, right-hand supporting close-up |
| `counter-and-team.jpg` | The food counter | Landscape, 4:3 | 1400 × 1050 | The Store section, main image |
| `shop-shelves.jpg` | Shelves of everyday groceries and essentials | Landscape, 3:2 | 1200 × 800 | The Store section, smaller overlapping image |

## Alt text

Each slot already has alt text written for it, stored in
`src/data/photos.ts`. If the photograph you supply shows something different
from the description, update the `alt` value in that file so it describes what
is actually in the picture.

The current alt text is:

- `passfield-storefront.jpg` — "The shop front of Passfield Stores on Passfield
  Road, with its signage above the entrance."
- `breakfast-roll-closeup.jpg` — "A hot breakfast roll made at Passfield Stores,
  wrapped ready to take away."
- `fresh-sandwich-selection.jpg` — "Freshly filled sandwiches and baguettes on
  the counter at Passfield Stores."
- `cakes-and-treats.jpg` — "Cakes and sweet treats on display at Passfield
  Stores."
- `counter-and-team.jpg` — "The food counter at Passfield Stores."
- `shop-shelves.jpg` — "Shelves of everyday groceries and essentials inside
  Passfield Stores."

## People in photographs

`counter-and-team.jpg` is described as "the food counter" rather than "the
team" on purpose. Only include staff if each person has agreed to appear on the
website, and update the alt text if you do.

## The social sharing image

When someone shares a link to the site on Facebook or WhatsApp, a preview image
can appear alongside it. There is none at the moment, because inventing a
picture of the shop would be a fabrication.

To add one, save a real photograph as `public/og-image.jpg` at **1200 × 630**.
The page picks it up automatically and switches the preview card to the larger
format. The shop front photograph, cropped wide, is the obvious candidate.

## The site icon

`public/favicon.svg` is a plain typographic placeholder: a green square with a
"P" in it. If Passfield Stores has an existing logo, replace that file with it.
No logo has been designed for the shop here — inventing a brand mark for a
business that may already have one would be presumptuous.
