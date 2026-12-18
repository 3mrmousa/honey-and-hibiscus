/* ------------------------------------------------------------------------- */
/*  EDIT THIS FILE TO CHANGE THE MENU. Add a category, add a dish, change a   */
/*  price. Nothing here touches the design.                                    */
/* ------------------------------------------------------------------------- */

export type Tag = "v" | "vg" | "gf" | "spicy";

export type Dish = {
  name: string;
  description: string;
  price: number;
  tags?: Tag[];
  badge?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  note: string;
  dishes: Dish[];
};

export const tagLabels: Record<Tag, string> = {
  v: "Vegetarian",
  vg: "Vegan",
  gf: "Gluten free",
  spicy: "Spicy",
};

export const menu: MenuCategory[] = [
  {
    id: "coffee",
    title: "Coffee",
    note: "Espresso drinks are pulled on the house blend. Ask for the single origin if you take it black.",
    dishes: [
      { name: "Espresso", description: "25ml, house blend, served with a spoon of sparkling water.", price: 45 },
      { name: "Cortado", description: "Equal parts espresso and steamed milk, in a small glass.", price: 60 },
      { name: "Flat white", description: "Two ristretto shots, silk milk, no foam on top.", price: 70 },
      { name: "Hibiscus cold brew", description: "Eighteen-hour cold brew, hibiscus syrup, orange peel.", price: 95, badge: "House favourite" },
      { name: "Cardamom latte", description: "House cardamom syrup, whole milk, a dusting of green cardamom.", price: 80, tags: ["v"] },
      { name: "V60 single origin", description: "Rotating lot, brewed to order. Ask what is on the bar today.", price: 110, tags: ["vg", "gf"] },
    ],
  },
  {
    id: "not-coffee",
    title: "Not coffee",
    note: "All of these are made to order, so give us four minutes.",
    dishes: [
      { name: "Matcha, properly whisked", description: "Ceremonial grade, water at 80°C, no sugar unless you ask.", price: 90, tags: ["vg", "gf"] },
      { name: "Mint & lime cooler", description: "Crushed mint, lime, a little cane sugar, lots of ice.", price: 65, tags: ["vg", "gf"] },
      { name: "Karkade, iced", description: "Hibiscus steeped overnight, served over ice with a slice of orange.", price: 55, tags: ["vg", "gf"] },
      { name: "Hot chocolate", description: "Dark chocolate melted into milk, salted at the end.", price: 75, tags: ["v"] },
    ],
  },
  {
    id: "breakfast",
    title: "All-day breakfast",
    note: "Served from open to close. Bread is baked in-house; gluten-free toast is available.",
    dishes: [
      { name: "Avocado toast", description: "Sourdough, smashed avocado, lemon, chilli flakes, olive oil.", price: 130, tags: ["vg"], badge: "Most ordered" },
      { name: "Pancake stack", description: "Three buttermilk pancakes, strawberries, maple butter, coffee on the side.", price: 150, tags: ["v"] },
      { name: "Shakshuka for one", description: "Two eggs baked in tomato and pepper, warm bread, feta on top.", price: 140, tags: ["v", "spicy"] },
      { name: "Feteer with honey", description: "Layered pastry, warm honey, a spoon of clotted cream.", price: 120, tags: ["v"] },
      { name: "Green eggs", description: "Scrambled eggs, spinach, spring onion, sourdough toast.", price: 125, tags: ["v"] },
    ],
  },
  {
    id: "sweet",
    title: "Sweet things",
    note: "Baked before we open. When the tray is empty, that is the menu.",
    dishes: [
      { name: "Cardamom bun", description: "Laminated dough, green cardamom, pearl sugar.", price: 65, tags: ["v"], badge: "Baked daily" },
      { name: "Honey cake", description: "Five thin layers, sour cream, wild Delta honey.", price: 80, tags: ["v"] },
      { name: "Basbousa", description: "Semolina, coconut, orange blossom syrup, pistachio.", price: 70, tags: ["v"] },
      { name: "Chocolate tart", description: "Dark chocolate, sea salt, a spoon of crème fraîche.", price: 85, tags: ["v"] },
      { name: "Fig & tahini toast", description: "Sourdough, tahini, fresh figs, honey, sesame.", price: 95, tags: ["v"] },
    ],
  },
];

/** Shown under the menu so nobody has to guess. */
export const menuNotes = [
  "Prices are in Egyptian pounds and include service.",
  "Oat, almond and lactose-free milk are available for 15 EGP.",
  "Tell us about allergies before you order; the kitchen handles nuts, gluten and dairy.",
];
