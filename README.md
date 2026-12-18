# Honey & Hibiscus

An illustrated-print café website template. Every picture on the site is a public-domain plate (hand-coloured botanical engravings and 19th-century paintings), kept in the repo, graded to one palette and mounted on cream paper like a print in a book. Cream stock, ink rules, dotted leaders, gingham and stripe borders, hand-lettered display type.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP** (with `@gsap/react`), **Lenis** smooth scrolling and **lucide-react** icons. The plates are stored locally as WebP files in `public/plates/` and listed in `CREDITS.md` with their source and licence.

- **Live demo:** https://honey-hibiscus.vercel.app
- **Pages:** Home · Menu · Our story · Gallery · Visit
- **License:** MIT (see `LICENSE`)

The café, its menu, its prices and its address are invented. No real business is represented.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Node 20 or newer.

---

## Where to change things

Everything a café owner would want to edit lives in four small files. You should never need to open a component to change the menu.

| What you want to change | File |
| --- | --- |
| Café name, tagline, address, phone, hours, socials, homepage copy | `src/content/site.ts` |
| The menu: categories, dishes, prices, dietary tags | `src/content/menu.ts` |
| The gallery captions | `src/content/gallery.ts` |
| The plates: which picture, its number and its caption | `src/components/art/Art.tsx` (the `PLATES` map) |
| Which plate goes in each gallery tile | the `plate` field in `src/content/gallery.ts` |
| Which plate appears beside a menu section or dish | `sectionPlate` and `dishPlate` at the bottom of `src/components/art/Art.tsx` |
| The pictures themselves | `public/plates/` (one `.webp` per plate) |
| Colours, fonts, spacing, the paper texture | `src/app/globals.css` |
| Page titles and meta descriptions | each page's `metadata` export in `src/app/*/page.tsx` |

### The menu

```ts
// src/content/menu.ts
{
  name: "Cortado",
  description: "Equal parts espresso and steamed milk, in a small glass.",
  price: 60,              // numbers only; the currency comes from site.ts
  tags: ["v"],            // v | vg | gf | spicy — shown as small chips
  badge: "House favourite" // optional, only used on the homepage cards
}
```

Add a dish by adding an object. Add a section by adding a category to the `menu` array; the menu page and its sticky category nav both read from it.

### The plates

Every picture is a public-domain print kept in `public/plates/` as a WebP with a transparent background, graded to the site palette. `CREDITS.md` lists where each one came from and its licence. Nothing is hotlinked, so the site keeps working if the source archives change.

The `PLATES` map in `src/components/art/Art.tsx` is the whole picture library:

```ts
hibiscus: {
  src: "/plates/hibiscus.webp",
  width: 505, height: 900,   // the file's real pixel size
  label: "Hibiscus rosa-sinensis",
  number: "Pl. I",
  alt: "Hand-coloured engraving of a red hibiscus flower",
}
```

- **To change a picture**, drop a new file in `public/plates/` and point `src`, `width` and `height` at it.
- **To use a plate somewhere else**, change the `plate` name in `src/content/gallery.ts`, or the entry in `sectionPlate` (menu sections) or `dishPlate` (homepage cards).
- **To add a plate**, add an entry to `PLATES` and use its name wherever you want it.

New plates should be public domain, cropped to the subject with a soft transparent edge, no larger than about 1000 px on the long side, and saved as WebP. The `<Plate>` component adds the cream mount and the caption under the picture; pass `bare` when the plate sits inside a frame you drew yourself.

### The colours

```css
/* src/app/globals.css */
@theme {
  --color-paper: #fff1d6;      /* page background */
  --color-cream: #fffbf0;      /* cards */
  --color-ink: #201a16;        /* text and every outline */
  --color-marigold: #ffb627;   /* ribbons, badges */
  --color-terracotta: #f0562e; /* buttons, links */
  --color-moss: #2f7d5b;       /* the green section and footer */
  --color-moss: #3f5741;       /* the dark story section */
  --color-pink: #f58ea8;
  --color-butter: #ffe08a;
}
```

Change those six values and the whole site re-skins, including the dark story section.

### Fonts

Three Google fonts are loaded in `src/app/layout.tsx` with `next/font`: **Playfair Display** (display), **EB Garamond** (body) and **Pinyon Script** (the hand-lettered labels). Swap them there.

---

## How the code is organised

```
src/
  app/                    one folder per page (App Router)
    layout.tsx            fonts, header, footer, metadata
    page.tsx              home
    menu/ about/ gallery/ contact/
    globals.css           the design system
  components/
    art/                  Art.tsx: the plate library, plus the dish/section maps
    ui/                   small building blocks: Button, Container, Reveal,
                          Marquee, Stamp, DottedRow, PageHeader
    site/                 Header, Footer, ContactForm, MenuNav, MotionProvider
    site/sections/        the home page sections, one file each
  content/                all the words, prices and photos (edit here)
  lib/                    cn() class helper, money() formatter
```

### Motion

`components/site/MotionProvider.tsx` runs once per page. It starts Lenis for smooth scrolling and animates every element marked with `data-reveal`:

```tsx
<Reveal kind="mask" delay={0.1}>…</Reveal>   // up | mask | scale | fade
```

The hero has its own timeline in `components/site/sections/Hero.tsx`.

Delete `MotionProvider` and the site still works: nothing animates, everything is visible. `prefers-reduced-motion` is respected everywhere.

### The table form

`components/site/ContactForm.tsx` has no backend. It opens the visitor's mail app with the request filled in. To use a real form service, replace `handleSubmit` with a `fetch` to your endpoint.

---

## Deploy

Anywhere that runs Next.js. On Vercel:

```bash
npx vercel --prod
```

Set the project's root to this folder; no environment variables are needed.
