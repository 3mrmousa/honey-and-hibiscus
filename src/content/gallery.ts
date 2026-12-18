import type { PhotoName } from "@/components/art/Photos";

export type Shot = {
  /** The words printed under the photograph. */
  caption: string;
  /** Which photograph from public/photos/ is shown. */
  photo: PhotoName;
};

export const gallery: Shot[] = [
  { caption: "The window bench at nine, before the first order", photo: "tableCup" },
  { caption: "The morning pour, second batch", photo: "milkPour" },
  { caption: "Two cold brews for the courtyard", photo: "icedPair" },
  { caption: "The bar, mid-service", photo: "baristaCup" },
  { caption: "Beans, straight off the Tuesday roast", photo: "beansDark" },
  { caption: "A latte on the way out", photo: "handCup" },
  { caption: "Cream over ice, the house way", photo: "creamPour" },
  { caption: "The grinder at seven", photo: "grinder" },
  { caption: "The last cup of the afternoon", photo: "cupSilk" },
  { caption: "Iced coffee, the courtyard table", photo: "overheadWood" },
  { caption: "A takeaway for the walk to the river", photo: "takeawayCup" },
  { caption: "Ice and milk, close up", photo: "overheadIce" },
];
