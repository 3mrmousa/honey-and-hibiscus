export type Shot = {
  src: string;
  alt: string;
  caption: string;
  /** Controls the tile height in the gallery grid. */
  ratio?: "portrait" | "square" | "landscape";
};

export const gallery: Shot[] = [
  { src: "/images/interior.jpg", alt: "Plants by the window inside the café", caption: "The window bench, 9am", ratio: "portrait" },
  { src: "/images/latte.jpg", alt: "A latte in a brown ceramic cup on a wooden table", caption: "Flat white, third cup of the day", ratio: "square" },
  { src: "/images/croissant.jpg", alt: "Croissants stacked in the pastry case", caption: "Cardamom buns, out of the oven", ratio: "portrait" },
  { src: "/images/barista.jpg", alt: "A barista pouring milk into a cup", caption: "Yara on bar", ratio: "square" },
  { src: "/images/toast.jpg", alt: "Avocado toast on a plate with olives", caption: "Avocado toast, chilli on the side", ratio: "landscape" },
  { src: "/images/matcha.jpg", alt: "A bowl of matcha on a table", caption: "Matcha, whisked to order", ratio: "landscape" },
  { src: "/images/pancakes.jpg", alt: "Pancakes with strawberries and coffee", caption: "Saturday, all day", ratio: "portrait" },
  { src: "/images/iced.jpg", alt: "Iced coffee in a tall glass", caption: "Hibiscus cold brew", ratio: "portrait" },
  { src: "/images/pour.jpg", alt: "Milk poured into a cup of coffee", caption: "The morning pour", ratio: "square" },
  { src: "/images/cake.jpg", alt: "A slice of honey cake on a plate", caption: "Honey cake, five layers", ratio: "portrait" },
];
