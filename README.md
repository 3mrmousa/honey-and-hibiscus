# Honey & Hibiscus

A multi-page café website template. Drawn, not photographed: every food item, plant, cat and coffee cup is a hand-drawn SVG in the repo, set in bold flat colour with thick ink outlines, chunky rounded type, sticker badges and a paper grain.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP** (with `@gsap/react`), **Lenis** smooth scrolling and **lucide-react** icons. No photography and no image files: the illustrations are SVG components filled with the same colour variables as the rest of the site.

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
| The drawings | `src/components/art/Art.tsx` (one component per drawing) |
| Which drawing goes in each gallery tile | the `art` field in `src/content/gallery.ts` |
| Which drawing appears beside a menu item | `dishArt` at the bottom of `src/components/art/Art.tsx` |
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

### The drawings

Every illustration is a small SVG component in `src/components/art/Art.tsx`: a cup with a face, a croissant, a cake, a cat, a plant, the shop front, a sun, sparkles. They use the palette variables, so they change colour with the site.

- **To change a drawing**, edit its component in that file.
- **To use a different drawing somewhere**, change the `art` name in `src/content/gallery.ts`, or the entry in `dishArt` for a menu item.
- **To add a drawing**, write a component with a `viewBox="0 0 200 200"`, use the shared `common` stroke settings, then add it to the `ART` map.

There are no image files in the repo, so nothing to optimise, compress or hotlink.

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
  --color-sky: #79c7e3;        /* illustration backgrounds */
  --color-pink: #f58ea8;
  --color-butter: #ffe08a;
}
```

Change those six values and the whole site re-skins, including the dark story section.

### Fonts

Three Google fonts are loaded in `src/app/layout.tsx` with `next/font`: **Fredoka** (rounded display), **Nunito** (body) and **Caveat** (the handwritten notes). Swap them there.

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
    art/                  Art.tsx: every drawing, plus the dish/slot maps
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
