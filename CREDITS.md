# Photo credits

Every photograph on the site is royalty-free stock, downloaded once and kept in `public/photos/` as a
JPEG. Nothing is hotlinked, so the site keeps working if a stock site changes its URLs.

All photographs come from **[Pexels](https://www.pexels.com)** and are used under the
[Pexels licence](https://www.pexels.com/license/): free to use, including commercially, with no
attribution required. Credit is given here anyway so the source of each picture is easy to trace.

Each file has been graded to one warm palette (colour, contrast and a slight brown tint) so the set
reads as a single shoot rather than a stock collage.

| File | Used for | Source |
| --- | --- | --- |
| `hero-cup.jpg` | Home hero | https://www.pexels.com/photo/17906684/ |
| `hand-cup.jpg` | Gallery | https://www.pexels.com/photo/6070962/ |
| `iced-latte.jpg` | Menu — Not coffee | https://www.pexels.com/photo/38519299/ |
| `cream-pour.jpg` | Gallery | https://www.pexels.com/photo/7937429/ |
| `iced-coffee.jpg` | Home signature, Menu — Coffee | https://www.pexels.com/photo/17497896/ |
| `cup-silk.jpg` | Gallery | https://www.pexels.com/photo/8605495/ |
| `milk-pour.jpg` | Home story, About values | https://www.pexels.com/photo/30226603/ |
| `beans-dark.jpg` | About values, Gallery | https://www.pexels.com/photo/12165304/ |
| `table-cup.jpg` | About hero, Gallery | https://www.pexels.com/photo/34329638/ |
| `overhead-wood.jpg` | Visit page, Gallery | https://www.pexels.com/photo/31269832/ |
| `iced-pair.jpg` | About closing, Gallery | https://www.pexels.com/photo/8605915/ |
| `barista-cup.jpg` | About values, Gallery | https://www.pexels.com/photo/9050526/ |
| `grinder.jpg` | Gallery | https://www.pexels.com/photo/32391341/ |
| `overhead-ice.jpg` | Gallery | https://www.pexels.com/photo/37486084/ |
| `takeaway-cup.jpg` | Gallery | https://www.pexels.com/photo/32855267/ |
| `cardamom-bun.jpg` | Home signature — Cardamom bun | https://www.pexels.com/photo/9727093/ |
| `honey-cake.jpg` | Home signature — Honey cake | https://www.pexels.com/photo/15913166/ |
| `croissant.jpg` | Menu — Sweet things | https://www.pexels.com/photo/4828349/ |
| `bun-cut.webp` | Home — floating cut-out by the signatures | https://www.pexels.com/photo/9727093/ (same photo as `cardamom-bun.jpg`, background removed) |

## Replacing a photograph

1. Put the new file in `public/photos/` (JPEG or WebP, roughly 1200–2000 px on the long edge).
2. Update its entry in `PHOTOS` in `src/components/art/Photos.tsx` — `src`, the real `width` and
   `height`, and the alt text.
3. Use the name wherever you want the picture: `name` on `<Photo>`, or a `photo` field in
   `src/content/gallery.ts`.

If you swap in a picture from a different source, add its licence line to the table above.
