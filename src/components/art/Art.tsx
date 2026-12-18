import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * THE PLATES
 * ----------
 * Every illustration on the site is a public-domain plate kept in
 * `public/plates/`. They are hand-coloured engravings and paintings, graded to
 * the site's palette, so they read as one printed set. Sources and licences are
 * listed in CREDITS.md.
 *
 * To swap a picture: change the file in `public/plates/` and the entry below.
 */

export type PlateName =
  | "hibiscus"
  | "coffee"
  | "fig"
  | "cardamom"
  | "cacao"
  | "orange"
  | "strawberry"
  | "tea"
  | "pastry"
  | "teaRolls"
  | "dessertTable";

type PlateInfo = {
  src: string;
  width: number;
  height: number;
  /** The name printed under the plate, like a book plate. */
  label: string;
  /** The plate number, printed before the label. */
  number: string;
  alt: string;
};

export const PLATES: Record<PlateName, PlateInfo> = {
  hibiscus: {
    src: "/plates/hibiscus.webp",
    width: 505,
    height: 900,
    label: "Hibiscus rosa-sinensis",
    number: "Pl. I",
    alt: "Hand-coloured engraving of a red hibiscus flower",
  },
  coffee: {
    src: "/plates/coffee.webp",
    width: 725,
    height: 1000,
    label: "Coffea arabica",
    number: "Pl. II",
    alt: "Chromolithograph of a coffee branch with leaves, flowers and beans",
  },
  fig: {
    src: "/plates/fig.webp",
    width: 651,
    height: 1000,
    label: "Ficus carica",
    number: "Pl. III",
    alt: "Hand-coloured plate of a fig branch with fruit and a cut fig",
  },
  cardamom: {
    src: "/plates/cardamom.webp",
    width: 763,
    height: 1000,
    label: "Elettaria cardamomum",
    number: "Pl. IV",
    alt: "Chromolithograph of a cardamom plant with pods, flowers and root",
  },
  cacao: {
    src: "/plates/cacao.webp",
    width: 692,
    height: 1000,
    label: "Theobroma cacao",
    number: "Pl. V",
    alt: "Chromolithograph of a cacao pod, opened to show the beans",
  },
  orange: {
    src: "/plates/orange.webp",
    width: 694,
    height: 950,
    label: "Citrus aurantium",
    number: "Pl. VI",
    alt: "Hand-coloured plate of an orange with blossom and leaves",
  },
  strawberry: {
    src: "/plates/strawberry.webp",
    width: 744,
    height: 1000,
    label: "Fragaria vesca",
    number: "Pl. VII",
    alt: "Plate of a wild strawberry plant in flower and fruit",
  },
  tea: {
    src: "/plates/tea.webp",
    width: 536,
    height: 950,
    label: "Camellia sinensis",
    number: "Pl. VIII",
    alt: "Hand-coloured engraving of a tea plant with leaves and flowers",
  },
  pastry: {
    src: "/plates/pastry-plate.webp",
    width: 669,
    height: 1000,
    label: "Assorted pâtisserie",
    number: "Pl. IX",
    alt: "Chromolithograph plate of Dutch pastries arranged on a shelf",
  },
  teaRolls: {
    src: "/plates/tea-rolls.webp",
    width: 1000,
    height: 686,
    label: "Tea and morning rolls",
    number: "Pl. X",
    alt: "Painting of a plate of rolls, a teapot and a cup of tea",
  },
  dessertTable: {
    src: "/plates/dessert-table.webp",
    width: 1000,
    height: 833,
    label: "The dessert table",
    number: "Pl. XI",
    alt: "Painting of a dessert table with a cake stand, raspberries and cream",
  },
};

type PlateProps = {
  name: PlateName;
  className?: string;
  /** Print the plate number and name underneath. */
  caption?: boolean;
  /** Drop the paper mount and hairline, for plates that sit inside another frame. */
  bare?: boolean;
  sizes?: string;
  priority?: boolean;
  /** A short line printed in italic under the label. */
  note?: string;
  /** Extra classes on the image itself, for height limits. */
  imgClassName?: string;
};

export function Plate({
  name,
  className,
  caption = true,
  bare = false,
  sizes = "(max-width: 768px) 90vw, 30vw",
  priority = false,
  note,
  imgClassName,
}: PlateProps) {
  const plate = PLATES[name];

  return (
    <figure className={cn("m-0", className)}>
      <div className={cn(bare ? "" : "plate-mount")}>
        <Image
          src={plate.src}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          sizes={sizes}
          priority={priority}
          className={cn("block h-auto w-full mix-blend-multiply", imgClassName)}
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-center leading-snug text-ink-soft">
          <span className="smallcaps text-ink/55">{plate.number}</span>
          <span className="mx-1.5 text-ink/30">·</span>
          <span className="font-display text-[0.86rem] italic tracking-wide">{plate.label}</span>
          {note && <span className="mt-1 block font-display text-[0.82rem] italic text-ink/60">{note}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/** Which plate is printed beside a menu section, matched by section id. */
export const sectionPlate: Record<string, PlateName> = {
  coffee: "coffee",
  "not-coffee": "hibiscus",
  breakfast: "teaRolls",
  sweet: "pastry",
};

/** Which plate stands beside a signature dish, matched by dish name. */
export const dishPlate: Record<string, PlateName> = {
  "Hibiscus cold brew": "hibiscus",
  "Cardamom bun": "cardamom",
  "Honey cake": "cacao",
};
