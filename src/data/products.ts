import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "solitaire-ring-18k",
    name: "Solitaire Ring",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "18k yellow gold with a single round diamond.",
    description:
      "A simple band in 18k yellow gold, set with one round brilliant-cut diamond. Made to order and sized to fit.",
    price: 185000,
    images: [
      {
        src: "/images/products/solitaire-ring-gold-01.webp",
        alt: "Yellow gold solitaire ring with a round diamond",
      },
    ],
    material: "18k yellow gold",
    specifications: [
      { label: "Metal", value: "18k yellow gold" },
      { label: "Stone", value: "Round diamond, 0.50 ct" },
      { label: "Made", value: "To order, about 3 weeks" },
    ],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "2",
    slug: "pearl-drop-necklace",
    name: "Pearl Drop Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    shortDescription: "A single freshwater pearl on a fine gold chain.",
    description:
      "One freshwater pearl hangs from a fine 18k gold chain. Light enough for every day, simple enough to layer.",
    price: null,
    images: [
      {
        src: "/images/products/pearl-drop-necklace-01.webp",
        alt: "Freshwater pearl pendant on a fine gold chain",
      },
    ],
    material: "18k gold, freshwater pearl",
    specifications: [
      { label: "Metal", value: "18k yellow gold" },
      { label: "Pearl", value: "Freshwater, 9 mm" },
      { label: "Chain length", value: "45 cm" },
    ],
    isFeatured: true,
    isBestSeller: false,
  },
  {
    id: "3",
    slug: "classic-automatic-watch",
    name: "Classic Automatic",
    category: "watches",
    subcategory: "automatic",
    shortDescription: "38 mm steel case with a leather strap.",
    description:
      "A 38 mm stainless steel watch with an automatic movement and a plain dial. Comes on a brown leather strap.",
    price: 95000,
    images: [
      {
        src: "/images/products/classic-automatic-watch-01.webp",
        alt: "Steel automatic watch with a cream dial and leather strap",
      },
    ],
    material: "Stainless steel",
    specifications: [
      { label: "Case size", value: "38 mm" },
      { label: "Movement", value: "Automatic" },
      { label: "Strap", value: "Brown leather" },
      { label: "Water resistance", value: "50 m" },
    ],
    isFeatured: true,
    isBestSeller: true,
  },
];