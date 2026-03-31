export type Archetype = "cozy" | "dark" | "epic" | "haunted";

export interface Candle {
  slug: string;
  name: string;
  price: string;
  archetype: Archetype;
  scent: string;
  lore: string;
  tags: string[];
  variants?: { name: string; price: string }[];
}

export interface Book {
  title: string;
  author: string;
  vibe: string;
  link: string;
}

export const candles: Candle[] = [
  {
    slug: "hearth",
    name: "The Hearth",
    price: "$20–$22",
    archetype: "cozy",
    scent: "Firewood, aged oak, cedar, clove",
    lore: "For the reader who never left the forest.",
    tags: ["cozy", "cottage-core", "warm"],
    variants: [
      { name: "Cotton Wick", price: "$20" },
      { name: "Wooden Wick", price: "$22" },
    ],
  },
  {
    slug: "nightshade",
    name: "The Nightshade",
    price: "$22",
    archetype: "dark",
    scent: "Dark musk, black rose, night-blooming jasmine, a hint of smoke",
    lore: "Lit by those who court beautiful danger.",
    tags: ["dark", "court", "villain-era"],
    variants: [
      { name: "Cotton Wick", price: "$20" },
      { name: "Wooden Wick", price: "$22" },
    ],
  },
  {
    slug: "emberfall",
    name: "The Emberfall",
    price: "$22",
    archetype: "epic",
    scent: "Cedarwood, leather, cold iron, distant bonfire",
    lore: "Carried into battle by those who knew they might not return.",
    tags: ["epic", "high-fantasy", "war"],
    variants: [
      { name: "Cotton Wick", price: "$20" },
      { name: "Wooden Wick", price: "$22" },
    ],
  },
  {
    slug: "witching-hour",
    name: "The Witching Hour",
    price: "$20",
    archetype: "haunted",
    scent: "Aged paper, clove, rain on stone, something sweet you cannot name",
    lore: "Do not blow it out before the chapter ends.",
    tags: ["gothic", "haunted", "mystery"],
    variants: [
      { name: "Cotton Wick", price: "$18" },
      { name: "Wooden Wick", price: "$20" },
    ],
  },
];

export const booksByCategory: { category: string; books: Book[] }[] = [
  {
    category: "Cozy Fantasy",
    books: [
      {
        title: "Legends & Lattes",
        author: "Travis Baldree",
        vibe: "Found family in a coffee shop. No apocalypse required.",
        link: "https://bookshop.org/search?keywords=legends+and+lattes",
      },
      {
        title: "The House in the Cerulean Sea",
        author: "TJ Klune",
        vibe: "A caseworker. A mysterious island. Unexpected love.",
        link: "https://bookshop.org/search?keywords=house+cerulean+sea",
      },
      {
        title: "A Psalm for the Wild-Built",
        author: "Becky Chambers",
        vibe: "A monk. A robot. The question of what makes a good life.",
        link: "https://bookshop.org/search?keywords=psalm+for+the+wild+built",
      },
    ],
  },
  {
    category: "Dark Romance / Dark Fantasy",
    books: [
      {
        title: "A Court of Thorns and Roses",
        author: "Sarah J. Maas",
        vibe: "She hunted the wolf. The wolf had other plans.",
        link: "https://bookshop.org/search?keywords=court+of+thorns+and+roses",
      },
      {
        title: "The Cruel Prince",
        author: "Holly Black",
        vibe: "She wanted to be powerful. He wanted her gone.",
        link: "https://bookshop.org/search?keywords=cruel+prince+holly+black",
      },
      {
        title: "From Blood and Ash",
        author: "Jennifer L. Armentrout",
        vibe: "A maiden. A guard. Forbidden in every possible way.",
        link: "https://bookshop.org/search?keywords=from+blood+and+ash",
      },
    ],
  },
  {
    category: "Epic Fantasy",
    books: [
      {
        title: "Mistborn: The Final Empire",
        author: "Brandon Sanderson",
        vibe: "Steal the empire. Overthrow the Lord Ruler. No big deal.",
        link: "https://bookshop.org/search?keywords=mistborn+final+empire",
      },
      {
        title: "The Name of the Wind",
        author: "Patrick Rothfuss",
        vibe: "The story of the most notorious wizard who ever lived, in his own words.",
        link: "https://bookshop.org/search?keywords=name+of+the+wind",
      },
      {
        title: "The Way of Kings",
        author: "Brandon Sanderson",
        vibe: "Ancient war. Shattered plains. The weight of destiny.",
        link: "https://bookshop.org/search?keywords=way+of+kings+sanderson",
      },
    ],
  },
  {
    category: "Gothic / Haunted",
    books: [
      {
        title: "Mexican Gothic",
        author: "Silvia Moreno-Garcia",
        vibe: "A glamorous socialite. A crumbling mansion. Something wrong with the walls.",
        link: "https://bookshop.org/search?keywords=mexican+gothic",
      },
      {
        title: "The Haunting of Hill House",
        author: "Shirley Jackson",
        vibe: "No live organism can continue for long to exist sanely under conditions of absolute reality.",
        link: "https://bookshop.org/search?keywords=haunting+of+hill+house",
      },
      {
        title: "We Have Always Lived in the Castle",
        author: "Shirley Jackson",
        vibe: "Merricat Blackwood did not trust the world. The world was right to be afraid.",
        link: "https://bookshop.org/search?keywords=we+have+always+lived+in+the+castle",
      },
    ],
  },
];

export const archetypeMap = {
  cozy: {
    emoji: "\ud83d\udd6f\ufe0f",
    label: "Cozy",
    tagline: "Warm hearths. Soft magic. Chosen family.",
    candle: { name: "The Hearthstone", scent: "Firewood. Aged oak. Cedar and clove.", slug: "hearth" },
    books: [
      { title: "Legends & Lattes", author: "Travis Baldree", link: "https://bookshop.org/search?keywords=legends+and+lattes" },
      { title: "The House in the Cerulean Sea", author: "TJ Klune", link: "https://bookshop.org/search?keywords=house+cerulean+sea" },
    ],
  },
  dark: {
    emoji: "\ud83c\udf19",
    label: "Dark",
    tagline: "Forbidden courts. Sharp edges. Beautiful villains.",
    candle: { name: "The Nightshade", scent: "Dark musk. Black rose. Night-blooming jasmine.", slug: "nightshade" },
    books: [
      { title: "A Court of Thorns and Roses", author: "Sarah J. Maas", link: "https://bookshop.org/search?keywords=court+of+thorns+and+roses" },
      { title: "The Cruel Prince", author: "Holly Black", link: "https://bookshop.org/search?keywords=cruel+prince+holly+black" },
    ],
  },
  epic: {
    emoji: "\u2694\ufe0f",
    label: "Epic",
    tagline: "World-ending stakes. Ancient power. Unlikely heroes.",
    candle: { name: "The Emberfall", scent: "Cedarwood. Leather. Cold iron. Distant bonfire.", slug: "emberfall" },
    books: [
      { title: "Mistborn: The Final Empire", author: "Brandon Sanderson", link: "https://bookshop.org/search?keywords=mistborn+final+empire" },
      { title: "The Name of the Wind", author: "Patrick Rothfuss", link: "https://bookshop.org/search?keywords=name+of+the+wind" },
    ],
  },
  haunted: {
    emoji: "\ud83c\udf3f",
    label: "Haunted",
    tagline: "Gothic estates. Restless spirits. Secrets in the walls.",
    candle: { name: "The Witching Hour", scent: "Aged paper. Clove. Rain on stone.", slug: "witching-hour" },
    books: [
      { title: "Mexican Gothic", author: "Silvia Moreno-Garcia", link: "https://bookshop.org/search?keywords=mexican+gothic" },
      { title: "We Have Always Lived in the Castle", author: "Shirley Jackson", link: "https://bookshop.org/search?keywords=we+have+always+lived+in+the+castle" },
    ],
  },
} as const;
