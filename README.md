# Honey & Hibiscus

A warm coffee-coloured café website template: deep brown ink on a putty ground, one rust-red block, a chunky rounded display face set large, soft organic shapes and rounded cards, and real coffee photography kept in the repo and graded to one warm palette.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP** (with `@gsap/react`), **Lenis** smooth scrolling and **lucide-react** icons. The photographs are stored locally as JPEG files in `public/photos/` and listed in `CREDITS.md` with their source and licence.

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
| The pictures: which photo, and its alt text | `src/components/art/Photos.tsx` (the `PHOTOS` map) |
| Which photo goes in each gallery tile | the `photo` field in `src/content/gallery.ts` |
| Which photo appears beside a menu section or dish | `sectionPhoto` in `src/app/menu/page.tsx`, `signaturePhoto` in `src/components/site/sections/Signatures.tsx` |
| The photographs themselves | `public/photos/` (one `.jpg` per picture) |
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

### The photographs

Every picture is a royalty-free photograph kept in `public/photos/`, graded to one warm palette. `CREDITS.md` lists where each one came from and its licence. Nothing is hotlinked.

The `PHOTOS` map in `src/components/art/Photos.tsx` is the whole picture library:

```ts
heroCup: {
  src: "/photos/hero-cup.jpg",
  width: 1125, height: 2000,   // the file's real pixel size
  alt: "Iced coffee in a tall glass, seen from above on a warm table",
}
```

- **To change a picture**, drop a new file in `public/photos/` and point `src`, `width` and `height` at it.
- **To use a photo somewhere else**, change the `photo` name in `src/content/gallery.ts`, or the entries in `sectionPhoto` / `signaturePhoto`.
- **To add a photo**, add an entry to `PHOTOS` and use its name wherever you want it.

The `<Photo>` component crops the picture into a shape — `round` (the default rounded card), `blob-a`, `blob-b`, `blob-c` or `arch` — so the same file can sit in a card, a hero blob or a gallery tile. `Bean`, `BeanField`, `Dots` and `Badge` are the small decorative pieces (coffee beans, halftone patches, the round sticker).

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
  --color-rust: #b3361b;       /* the accent block */
  --color-pink: #f58ea8;
  --color-butter: #ffe08a;
}
```

Change those six values and the whole site re-skins, including the dark story section.

### Fonts

Two Google fonts are loaded in `src/app/layout.tsx` with `next/font`: **Baloo 2** (the chunky rounded display face) and **DM Sans** (body). Swap them there.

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
    art/                  Photos.tsx: the picture library, plus beans, dots and the badge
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
