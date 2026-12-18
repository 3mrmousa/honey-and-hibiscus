/* ------------------------------------------------------------------------- */
/*  EDIT THIS FILE TO CHANGE THE BRAND, THE NAV, THE HOURS AND THE CONTACT.   */
/*  Colours and fonts live in src/app/globals.css.                            */
/* ------------------------------------------------------------------------- */

export const site = {
  name: "Honey & Hibiscus",
  /** Shown in the browser tab. */
  title: "Honey & Hibiscus — Garden café in Zamalek, Cairo",
  description:
    "A small garden café in Zamalek. Single-origin coffee, breakfast served all day, and a courtyard that stays cool until sunset.",
  /** Written on the little stamp that sits on the hero photo. */
  stamp: { top: "Est.", year: "2016", bottom: "Zamalek" },
  tagline: "Garden café · Zamalek, Cairo",
  currency: "EGP",
  address: {
    line1: "24 Sharia Brazil",
    line2: "Zamalek, Cairo 11211",
    mapUrl: "https://maps.google.com/?q=Sharia+Brazil+Zamalek+Cairo",
  },
  phone: "+20 2 2736 4480",
  whatsapp: "+20 100 448 2210",
  email: "hello@honeyandhibiscus.cafe",
  hours: [
    { days: "Saturday – Thursday", time: "8:00 – 23:00" },
    { days: "Friday", time: "9:00 – 00:00" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
  /** Small print at the bottom of every page. */
  footerNote:
    "A demo café built as a design template. Every dish, price and address here is invented.",
};

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Visit", href: "/contact" },
];

/* ---------------------------------- HERO --------------------------------- */

export const hero = {
  eyebrow: "Zamalek · Cairo · Since 2016",
  /** Each line animates in on its own. */
  title: ["Slow mornings,", "good coffee,", "a garden to sit in."],
  intro:
    "We roast in small batches, bake before the shutters go up, and keep the courtyard open until the last table leaves. No rush, no queue, no music you have to shout over.",
  primaryCta: { label: "See the menu", href: "/menu" },
  secondaryCta: { label: "Find us", href: "/contact" },
  image: { src: "/images/hero.jpg", alt: "A sunlit corner of the café with a plant and a small round table" },
  detail: { src: "/images/pour.jpg", alt: "Milk being poured into a cup of coffee" },
};

export const marquee = [
  "Single origin",
  "Baked at dawn",
  "Breakfast all day",
  "Courtyard seating",
  "Zamalek since 2016",
];

/* -------------------------------- PROMISES ------------------------------- */

export const promises = [
  {
    number: "01",
    title: "Coffee we actually drink",
    text: "Two rotating single origins and one house blend, roasted every Tuesday. If a bag is older than three weeks it does not get served.",
  },
  {
    number: "02",
    title: "A kitchen that starts at five",
    text: "Croissants, cardamom buns and the honey cake are made in-house before we open. When they run out, they run out.",
  },
  {
    number: "03",
    title: "A courtyard, not a queue",
    text: "Twenty-two seats inside, eighteen in the garden. We do not take bookings for two, and we never turn a table twice in an hour.",
  },
];

/* -------------------------------- SIGNATURE ------------------------------ */

export const signatures = [
  {
    name: "Hibiscus cold brew",
    description: "Eighteen-hour cold brew, hibiscus syrup, orange peel, over one big cube.",
    price: 95,
    image: { src: "/images/iced.jpg", alt: "A tall glass of iced coffee on a woven mat" },
    badge: "House favourite",
  },
  {
    name: "Cardamom bun",
    description: "Laminated dough, green cardamom, pearl sugar. Baked at six, gone by noon.",
    price: 65,
    image: { src: "/images/croissant.jpg", alt: "Fresh croissants stacked in the pastry case" },
    badge: "Baked daily",
  },
  {
    name: "Honey cake",
    description: "Five thin layers, sour cream between each, wild honey from the Delta.",
    price: 80,
    image: { src: "/images/cake.jpg", alt: "A slice of honey cake on a plate with a fork" },
    badge: "Since 2016",
  },
];

/* --------------------------------- STORY --------------------------------- */

export const story = {
  eyebrow: "Our story",
  title: "Two sisters, one courtyard, a very old fig tree",
  paragraphs: [
    "Honey & Hibiscus started as a folding table in a Zamalek courtyard, selling cake to the queue outside the bakery next door. The fig tree was already there. So were the cats.",
    "Ten years later the table is a proper bar, the courtyard has twenty more chairs, and the fig tree still decides how much shade the afternoon gets. We still bake everything ourselves, still roast in batches small enough to taste the difference, and still close when the last table leaves rather than when the clock says so.",
  ],
  stats: [
    { value: "2016", label: "First table set" },
    { value: "3", label: "Origins on the bar" },
    { value: "40", label: "Seats in total" },
    { value: "5am", label: "The oven goes on" },
  ],
  image: { src: "/images/barista.jpg", alt: "A barista pouring milk into a cup at the bar" },
  imageSmall: { src: "/images/latte.jpg", alt: "A latte in a brown ceramic cup" },
};

export const values = [
  {
    title: "Roasted close",
    text: "Beans come from one roastery in Maadi. We buy small, we buy often, and we write the roast date on the bag.",
  },
  {
    title: "Baked here",
    text: "Everything in the pastry case is made in our kitchen that morning. Nothing arrives frozen, nothing is reheated.",
  },
  {
    title: "Grown nearby",
    text: "Mint, basil and the hibiscus come from a farm in Fayoum. The honey comes from a beekeeper we have known for nine years.",
  },
];

/* -------------------------------- VISIT ---------------------------------- */

export const visit = {
  eyebrow: "Visit",
  title: "Come sit in the courtyard",
  intro:
    "We are two minutes from the Zamalek metro exit, behind the old cinema. Look for the green door and the fig tree.",
  note: "Cash and cards. Laptops welcome before noon, less so after. The courtyard is dog-friendly.",
};
