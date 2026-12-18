import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * THE PHOTOGRAPHS
 * ---------------
 * Royalty-free coffee photography, kept in `public/photos/` and graded to one
 * warm palette so the set reads as one shoot. Sources are listed in CREDITS.md.
 *
 * To swap a picture: drop a new file in `public/photos/` and change the entry
 * below. `width` and `height` are the file's real pixel size.
 */

export type PhotoName =
  | "heroCup"
  | "handCup"
  | "icedLatte"
  | "creamPour"
  | "icedCoffee"

  | "cupSilk"
  | "milkPour"
  | "beansDark"
  | "tableCup"
  | "overheadWood"

  | "icedPair"
  | "baristaCup"
  | "grinder"
  | "overheadIce"
  | "takeawayCup"

  | "cardamomBun"
  | "honeyCake"
  | "croissant"
  | "bunCut";

type PhotoInfo = { src: string; width: number; height: number; alt: string };

export const PHOTOS: Record<PhotoName, PhotoInfo> = {
  heroCup: { src: "/photos/hero-cup.jpg", width: 1125, height: 2000, alt: "Iced coffee in a tall glass, seen from above on a warm table" },
  handCup: { src: "/photos/hand-cup.jpg", width: 794, height: 1200, alt: "A hand holding a cold coffee beside the water" },
  icedLatte: { src: "/photos/iced-latte.jpg", width: 800, height: 1200, alt: "Iced latte layered in a tall glass" },
  creamPour: { src: "/photos/cream-pour.jpg", width: 800, height: 1200, alt: "Cream poured into iced coffee" },
  icedCoffee: { src: "/photos/iced-coffee.jpg", width: 800, height: 1200, alt: "Iced coffee in a clear glass" },
  cupSilk: { src: "/photos/cup-silk.jpg", width: 900, height: 1200, alt: "A glass of iced coffee on pale fabric" },
  milkPour: { src: "/photos/milk-pour.jpg", width: 1400, height: 933, alt: "Milk poured into a cup on a wooden counter" },
  beansDark: { src: "/photos/beans-dark.jpg", width: 1400, height: 1213, alt: "Roasted coffee beans spilling from a sack" },
  tableCup: { src: "/photos/table-cup.jpg", width: 900, height: 1200, alt: "An iced coffee on a warm table, shot from above" },
  overheadWood: { src: "/photos/overhead-wood.jpg", width: 800, height: 1200, alt: "A cup of coffee on a wooden board, shot from above" },
  icedPair: { src: "/photos/iced-pair.jpg", width: 777, height: 1200, alt: "Two iced coffees on a rustic table" },
  baristaCup: { src: "/photos/barista-cup.jpg", width: 800, height: 1200, alt: "A barista finishing a cup" },
  grinder: { src: "/photos/grinder.jpg", width: 800, height: 1200, alt: "Coffee ground into a dosing cup" },
  overheadIce: { src: "/photos/overhead-ice.jpg", width: 1200, height: 800, alt: "Ice and milk swirling in a coffee, seen from above" },
  takeawayCup: { src: "/photos/takeaway-cup.jpg", width: 667, height: 1000, alt: "A takeaway cup of iced coffee" },
  cardamomBun: { src: "/photos/cardamom-bun.jpg", width: 1200, height: 900, alt: "Cardamom buns, rolled and baked" },
  honeyCake: { src: "/photos/honey-cake.jpg", width: 873, height: 1200, alt: "A slice of layered honey cake" },
  bunCut: { src: "/photos/bun-cut.webp", width: 1343, height: 876, alt: "A tray of cardamom buns, cut out" },
  croissant: { src: "/photos/croissant.jpg", width: 1000, height: 666, alt: "A croissant on a pale pedestal" },
};

type PhotoProps = {
  name: PhotoName;
  className?: string;
  imgClassName?: string;
  /** The mask the photo is cut into. */
  shape?: "round" | "blob-a" | "blob-b" | "blob-c" | "arch" | "pill" | "none";
  sizes?: string;
  priority?: boolean;
};

const SHAPES: Record<NonNullable<PhotoProps["shape"]>, string> = {
  round: "rounded-[1.75rem]",
  "blob-a": "blob-a",
  "blob-b": "blob-b",
  "blob-c": "blob-c",
  arch: "arch",
  pill: "rounded-full",
  none: "bg-transparent",
};

export function Photo({ name, className, imgClassName, shape = "round", sizes = "(max-width: 768px) 90vw, 40vw", priority = false }: PhotoProps) {
  const photo = PHOTOS[name];
  return (
    <div className={cn("relative overflow-hidden bg-cream", SHAPES[shape], className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        className={cn(shape === "none" ? "size-full object-contain" : "size-full object-cover", imgClassName)}
      />
    </div>
  );
}

/** A coffee bean, for scattering around the page. */
export function Bean({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 40 56" aria-hidden className={className} style={style}>
      <path d="M20 2c9 0 18 9 18 26S29 54 20 54 2 45 2 28 11 2 20 2Z" fill="currentColor" />
      <path d="M20 6c-5 8-5 36 0 44" stroke="var(--color-shell)" strokeOpacity="0.55" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** A scatter of beans. Purely decorative. */
export function BeanField({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute", className)}>
      <Bean className="absolute left-[4%] top-[12%] w-7 rotate-[24deg] text-brown/70" />
      <Bean className="absolute left-[38%] top-[-4%] w-5 rotate-[-12deg] text-rust/70" />
      <Bean className="absolute left-[64%] top-[22%] w-8 rotate-[38deg] text-brown/55" />
      <Bean className="absolute left-[18%] top-[52%] w-6 rotate-[-30deg] text-clay" />
      <Bean className="absolute left-[78%] top-[64%] w-5 rotate-[10deg] text-brown/45" />
      <Bean className="absolute left-[48%] top-[76%] w-7 rotate-[52deg] text-rust/50" />
    </div>
  );
}

/** A halftone dot patch. Purely decorative. */
export function Dots({ className }: { className?: string }) {
  return <div aria-hidden className={cn("dots pointer-events-none", className)} />;
}

/** The round sticker badge, used for "order now" style calls. */
export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-grid place-items-center rounded-full bg-rust text-shell shadow-[0_10px_24px_rgba(61,29,16,0.18)]",
        className,
      )}
    >
      <span className="display text-center text-[0.95rem] leading-[0.95]">{children}</span>
    </span>
  );
}
