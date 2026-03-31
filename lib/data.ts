export type Archetype = "cozy" | "dark" | "epic" | "haunted";

export interface Candle {
  slug: string;
  name: string;
  number: string;
  price: string;
  archetype: Archetype;
  scent: string[];
  tagline: string;
  lore: string;
  tags: string[];
  variants: { name: string; price: string }[];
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
    number: "001",
    price: "$20–$22",
    archetype: "cozy",
    scent: ["Firewood", "Aged oak", "Cedar", "Clove"],
    tagline: "For the reader who never left the forest.",
    lore: "They say if you light The Hearth at midnight and open a book you have never read, the smoke will carry you into its pages.",
    tags: ["cozy", "cottage-core", "warm"],
    variants: [
      { name: "Cotton Wick", price: "$20" },
      { name: "Wooden Wick", price: "$22" },
    ],
  },
  {
    slug: "nightshade",
    name: "The Nightshade",
    number: "002",
    price: "$22",
    archetype: "dark",
    scent: ["Dark musk", "Black rose", "Night-blooming jasmine", "Smoke"],
    tagline: "Lit by those who court beautiful danger.",
    lore: "The Nightshade was first poured under a new moon. Those who light it say the shadows in the room grow softer — as if they are listening.",
    tags: ["dark", "court", "villain-era"],
    variants: [
      { name: "Cotton Wick", price: "$20" },
      { name: "Wooden Wick", price: "$22" },
    ],
  },
  {
    slug: "emberfall",
    name: "The Emberfall",
    number: "003",
    price: "$22",
    archetype: "epic",
    scent: ["Cedarwood", "Leather", "Cold iron", "Distant bonfire"],
    tagline: "Carried into battle by those who knew they might not return.",
    lore: "The Emberfall was named for the last light that falls from a dying fire — the one that refuses to go out. Warriors carried its scent into battle.",
    tags: ["epic", "high-fantasy", "war"],
    variants: [
      { name: "Cotton Wick", price: "$20" },
      { name: "Wooden Wick", price: "$22" },
    ],
  },
  {
    slug: "witching-hour",
    name: "The Witching Hour",
    number: "004",
    price: "$20",
    archetype: "haunted",
    scent: ["Aged paper", "Clove", "Rain on stone", "Something sweet you cannot name"],
    tagline: "Do not blow it out before the chapter ends.",
    lore: "The Witching Hour was found, not made. The recipe appeared one morning on a page that had been blank the night before.",
    tags: ["gothic", "haunted", "mystery"],
    variants: [
      { name: "Cotton Wick", price: "$18" },
      { name: "Wooden Wick", price: "$20" },
    ],
  },
];

export const booksByCategory: {
  category: string;
  archetype: Archetype;
  books: Book[];
}[] = [
  {
    category: "Cozy Fantasy",
    archetype: "cozy",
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
    category: "Dark Romance & Dark Fantasy",
    archetype: "dark",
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
    archetype: "epic",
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
    category: "Gothic & Haunted",
    archetype: "haunted",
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

export const archetypeMap: Record<
  Archetype,
  {
    emoji: string;
    label: string;
    tagline: string;
    stamp: string;
    candle: { name: string; scent: string; lore: string; slug: string };
    books: { title: string; author: string; vibe: string; link: string }[];
  }
> = {
  cozy: {
    emoji: "\u{1F56F}\u{FE0F}",
    label: "Cozy",
    tagline: "Warm hearths. Soft magic. Chosen family.",
    stamp: "FIRESIDE",
    candle: {
      name: "The Hearth",
      scent: "Firewood. Aged oak. Cedar and clove.",
      lore: "For the reader who never left the forest.",
      slug: "hearth",
    },
    books: [
      {
        title: "Legends & Lattes",
        author: "Travis Baldree",
        vibe: "Found family in a coffee shop.",
        link: "https://bookshop.org/search?keywords=legends+and+lattes",
      },
      {
        title: "The House in the Cerulean Sea",
        author: "TJ Klune",
        vibe: "A caseworker. A mysterious island.",
        link: "https://bookshop.org/search?keywords=house+cerulean+sea",
      },
    ],
  },
  dark: {
    emoji: "\u{1F319}",
    label: "Dark",
    tagline: "Forbidden courts. Sharp edges. Beautiful villains.",
    stamp: "MIDNIGHT",
    candle: {
      name: "The Nightshade",
      scent: "Dark musk. Black rose. Night-blooming jasmine.",
      lore: "Lit by those who court beautiful danger.",
      slug: "nightshade",
    },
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
    ],
  },
  epic: {
    emoji: "\u{2694}\u{FE0F}",
    label: "Epic",
    tagline: "World-ending stakes. Ancient power. Unlikely heroes.",
    stamp: "CHRONICLE",
    candle: {
      name: "The Emberfall",
      scent: "Cedarwood. Leather. Cold iron. Distant bonfire.",
      lore: "Carried into battle by those who knew they might not return.",
      slug: "emberfall",
    },
    books: [
      {
        title: "Mistborn: The Final Empire",
        author: "Brandon Sanderson",
        vibe: "Steal the empire. Overthrow the Lord Ruler.",
        link: "https://bookshop.org/search?keywords=mistborn+final+empire",
      },
      {
        title: "The Name of the Wind",
        author: "Patrick Rothfuss",
        vibe: "The most notorious wizard, in his own words.",
        link: "https://bookshop.org/search?keywords=name+of+the+wind",
      },
    ],
  },
  haunted: {
    emoji: "\u{1F33F}",
    label: "Haunted",
    tagline: "Gothic estates. Restless spirits. Secrets in the walls.",
    stamp: "S\u00C9ANCE",
    candle: {
      name: "The Witching Hour",
      scent: "Aged paper. Clove. Rain on stone.",
      lore: "Do not blow it out before the chapter ends.",
      slug: "witching-hour",
    },
    books: [
      {
        title: "Mexican Gothic",
        author: "Silvia Moreno-Garcia",
        vibe: "A crumbling mansion. Something wrong with the walls.",
        link: "https://bookshop.org/search?keywords=mexican+gothic",
      },
      {
        title: "We Have Always Lived in the Castle",
        author: "Shirley Jackson",
        vibe: "Merricat did not trust the world.",
        link: "https://bookshop.org/search?keywords=we+have+always+lived+in+the+castle",
      },
    ],
  },
};
