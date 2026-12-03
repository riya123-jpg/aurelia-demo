import type { Product } from "@/types/product";

// All product details and prices below are fictional demo content.
// Materials are described by look only (for example "gold-tone"), because
// the sample photos cannot prove a purity or a stone type.

export const products: Product[] = [
  {
    id: "1",
    slug: "oval-stone-wrap-ring",
    name: "Oval Stone Wrap Ring",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "A gold-tone band that wraps around one oval stone.",
    description:
      "Two bands curl past each other and hold a single oval stone on top. It sits close to the finger and works alone or stacked.",
    price: 12500,
    images: [
      {
        src: "/image/products/oval-stone-wrap-ring-gold-01.avif",
        alt: "Gold-tone wrap ring with an oval clear stone on a white cone",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone" },
      { label: "Stone", value: "Single oval, clear" },
      { label: "Style", value: "Open wrap band" },
      { label: "Sizing", value: "Made to order" },
    ],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "2",
    slug: "open-oval-ring",
    name: "Open Oval Ring",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "A smooth oval outline on a thin band.",
    description:
      "A plain oval frame with a polished surface, set on a thin band. No stones, so the shape does all the work.",
    price: 9800,
    images: [
      {
        src: "/image/products/open-oval-ring-gold-01.avif",
        alt: "Open oval gold-tone ring on a white round plinth",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone, polished" },
      { label: "Style", value: "Open oval front" },
      { label: "Stones", value: "None" },
      { label: "Sizing", value: "Made to order" },
    ],
    isFeatured: true,
    isBestSeller: false,
  },
  {
    id: "3",
    slug: "crossover-pave-ring",
    name: "Crossover Pavé Ring",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "Two thin bands cross, set with small stones.",
    description:
      "Two fine bands cross at the front, each lined with tiny stones. Light on the hand, with a little shine from every angle.",
    price: null,
    images: [
      {
        src: "/image/products/crossover-pave-ring-gold-01.avif",
        alt: "Crossover gold-tone ring set with small stones on a white block",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone" },
      { label: "Stones", value: "Small pavé-set stones" },
      { label: "Style", value: "Crossover band" },
      { label: "Sizing", value: "Made to order" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "4",
    slug: "sunburst-pendant-necklace",
    name: "Sunburst Pendant",
    category: "jewellery",
    subcategory: "necklaces",
    shortDescription: "A round stone ringed by baguette and round cuts.",
    description:
      "One round centre stone sits inside a ring of baguette and round stones, like a small sunburst. It hangs from a fine chain.",
    price: 7500,
    images: [
      {
        src: "/image/products/sunburst-pendant-gold-01.jpg",
        alt: "Gold-tone chain with a sunburst pendant of clear stones on white fabric",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone" },
      { label: "Stones", value: "Round centre, baguette and round surround" },
      { label: "Chain", value: "Fine link chain" },
    ],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "5",
    slug: "pearl-strand-necklace",
    name: "Pearl Strand Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    shortDescription: "Small, uneven pearls on a single strand.",
    description:
      "A single strand of small pearls in mixed shapes, closed with a gold-tone clasp. The slight differences between pearls are part of the look.",
    price: 11000,
    images: [
      {
        src: "/image/products/freshwater-pearl-strand-01.jpg",
        alt: "Strand of small pearls with a gold-tone clasp on a white tray",
      },
    ],
    material: "Pearls, gold-tone clasp",
    specifications: [
      { label: "Pearls", value: "Small, mixed shapes" },
      { label: "Clasp", value: "Gold-tone lobster clasp" },
      { label: "Style", value: "Single strand" },
    ],
    isFeatured: true,
    isBestSeller: false,
  },
  {
    id: "6",
    slug: "square-bracelet-watch",
    name: "Square Bracelet Watch",
    category: "watches",
    subcategory: "bracelet watches",
    shortDescription: "A small square case with Roman numerals.",
    description:
      "A small square case with a cream dial and Roman numerals, on a gold-tone link bracelet with a fold-over clasp.",
    price: 8900,
    images: [
      {
        src: "/image/products/square-gold-bracelet-watch-01.jpg",
        alt: "Square gold-tone bracelet watch with Roman numerals resting on a branch",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Case", value: "Square, gold-tone" },
      { label: "Dial", value: "Cream, Roman numerals" },
      { label: "Bracelet", value: "Gold-tone links, fold-over clasp" },
    ],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "7",
    slug: "oval-cocktail-watch",
    name: "Oval Cocktail Watch",
    category: "watches",
    subcategory: "bracelet watches",
    shortDescription: "A slim oval face on a patterned gold-tone band.",
    description:
      "A slim oval case with a pale dial and a thin ring of small stones around it. The bracelet is a woven pattern of gold-tone links.",
    price: null,
    images: [
      {
        src: "/image/products/oval-gold-bracelet-watch-01.jpg",
        alt: "Slim oval gold-tone bracelet watch on a linen cloth",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Case", value: "Slim oval, gold-tone" },
      { label: "Dial", value: "Pale, with small stones on the case" },
      { label: "Bracelet", value: "Patterned gold-tone links" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "8",
    slug: "pink-dial-watch",
    name: "Pink Dial Watch",
    category: "watches",
    subcategory: "bracelet watches",
    shortDescription: "A small rectangular case with a soft pink dial.",
    description:
      "A small rectangular case with a soft pink dial, on a slim silver-tone bracelet. Quartz movement.",
    price: 6500,
    images: [
      {
        src: "/image/products/rectangular-silver-watch-pink-dial-01.jpg",
        alt: "Silver-tone rectangular watch with a pink dial on a mirrored surface",
      },
    ],
    material: "Silver-tone metal",
    specifications: [
      { label: "Case", value: "Rectangular, silver-tone" },
      { label: "Dial", value: "Soft pink" },
      { label: "Movement", value: "Quartz" },
      { label: "Bracelet", value: "Silver-tone links" },
    ],
    isFeatured: true,
    isBestSeller: false,
  },
];