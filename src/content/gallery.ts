import type { ArtName } from "@/components/art/Art";

export type Shot = {
  /** The words under the tile. */
  caption: string;
  /** Which drawing from components/art/Art.tsx goes in the tile. */
  art: ArtName;
  /** Controls the tile height in the gallery grid. */
  ratio?: "portrait" | "square" | "landscape";
};

export const gallery: Shot[] = [
  { caption: "The window bench, 9am", art: "plant", ratio: "portrait" },
  { caption: "Flat white, third cup of the day", art: "cup", ratio: "square" },
  { caption: "Cardamom buns, out of the oven", art: "croissant", ratio: "portrait" },
  { caption: "Yara on bar", art: "beans", ratio: "square" },
  { caption: "Avocado toast, chilli on the side", art: "toast", ratio: "landscape" },
  { caption: "Matcha, whisked to order", art: "matcha", ratio: "landscape" },
  { caption: "Saturday, all day", art: "pancakes", ratio: "portrait" },
  { caption: "Hibiscus cold brew", art: "iced", ratio: "portrait" },
  { caption: "The morning pour", art: "cup", ratio: "square" },
  { caption: "Honey cake, five layers", art: "cake", ratio: "portrait" },
];
