import type { PlateName } from "@/components/art/Art";

export type Shot = {
  /** The words printed under the plate. */
  caption: string;
  /** Which plate from public/plates/ is printed in the frame. */
  plate: PlateName;
  /** Controls the size of the tile in the gallery grid. */
  ratio?: "portrait" | "square" | "landscape";
};

export const gallery: Shot[] = [
  { caption: "The hibiscus by the green door", plate: "hibiscus", ratio: "portrait" },
  { caption: "Coffea arabica, the house blend's family", plate: "coffee", ratio: "portrait" },
  { caption: "The pastry case, as the Dutch drew it", plate: "pastry", ratio: "portrait" },
  { caption: "The fig tree in the courtyard", plate: "fig", ratio: "portrait" },
  { caption: "Tea and rolls, before the shutters go up", plate: "teaRolls", ratio: "landscape" },
  { caption: "Matcha, from leaf to bowl", plate: "tea", ratio: "portrait" },
  { caption: "Strawberries, for the Saturday pancakes", plate: "strawberry", ratio: "portrait" },
  { caption: "Cardamom, ground for the buns", plate: "cardamom", ratio: "portrait" },
  { caption: "Orange peel, for the cold brew", plate: "orange", ratio: "portrait" },
  { caption: "The dessert table, laid for a party", plate: "dessertTable", ratio: "landscape" },
];
