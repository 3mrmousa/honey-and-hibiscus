# Honey & Hibiscus

A multi-page café website template. Warm, illustrated, editorial: cream paper, marigold and terracotta, a serif display face, dotted menu leaders and a hand-drawn feel.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP** (with `@gsap/react`), **Lenis** smooth scrolling, **Embla** and **lucide-react** icons.

- **Live demo:** _filled in after the first deploy_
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
| The gallery photos and their captions | `src/content/gallery.ts` |
| The photos themselves | `public/images/` |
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

### The photos

Drop your own files into `public/images/` using the same names (`hero.jpg`, `latte.jpg`, …) and nothing else needs to change. Or point the paths in `src/content/site.ts` and `src/content/gallery.ts` at new files.

Photos are served through `next/image`, so they are resized and converted to WebP/AVIF automatically. Portrait photos around 1600px wide look best.

### The colours

```css
/* src/app/globals.css */
@theme {
  --color-paper: #fbf4e4;      /* page background */
  --color-cream: #fffdf6;      /* cards */
  --color-ink: #241b12;        /* text */
  --color-marigold: #e0a02b;   /* accents, stamps */
  --color-terracotta: #bf5a32; /* links, eyebrows */
  --color-moss: #43593c;       /* the dark section */
}
```

Change those six values and the whole site re-skins, including the dark story section.

### Fonts

Three Google fonts are loaded in `src/app/layout.tsx` with `next/font`: **Fraunces** (display), **Karla** (body) and **Caveat** (the handwritten note). Swap them there.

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
