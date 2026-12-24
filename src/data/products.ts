import type { Product } from "@/types/product";

// All product details and prices below are fictional demo content.
// Materials are described by visual finish only (for example "Gold-tone metal"),
// because sample photography cannot verify precious metal purity or gemstone grade.

export const products: Product[] = [
  {
    id: "1",
    slug: "oval-stone-wrap-ring",
    name: "Oval Stone Wrap Ring",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "A gold-tone band that wraps around one oval stone.",
    description:
      "Two bands curl past each other and hold a single oval stone on top. Designed to sit close to the finger, whether worn on its own or layered with a slim band.",
    price: 12500,
    images: [
      {
        src: "/images/products/oval-stone-wrap-ring-hero.webp",
        alt: "Gold-tone wrap ring with an oval clear stone on a white cone",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone" },
      { label: "Stone", value: "Single oval, clear" },
      { label: "Style", value: "Open wrap band" },
      { label: "Sizing", value: "Enquire for available sizes" },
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
    shortDescription: "A smooth oval outline on a slim polished band.",
    description:
      "A clean oval frame with a polished surface, set on a slender band without stones so the silhouette defines the piece.",
    price: 9800,
    images: [
      {
        src: "/images/products/open-oval-ring-hero.webp",
        alt: "Open oval gold-tone ring resting on a white round plinth",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone, polished" },
      { label: "Style", value: "Open oval front" },
      { label: "Stones", value: "None" },
      { label: "Sizing", value: "Enquire for available sizes" },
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
    shortDescription: "Two slim bands cross, lined with small clear stones.",
    description:
      "Two slim bands cross gently at the front, each traced with small pavé-set stones for subtle light from every angle.",
    price: null,
    images: [
      {
        src: "/images/products/crossover-pave-ring-hero.webp",
        alt: "Crossover gold-tone ring set with small clear stones on a white block",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone" },
      { label: "Stones", value: "Small pavé-set clear stones" },
      { label: "Style", value: "Crossover band" },
      { label: "Sizing", value: "Enquire for available sizes" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "4",
    slug: "classic-solitaire-ring",
    name: "Classic Solitaire Ring",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "A round clear solitaire stone on a smooth gold-tone band.",
    description:
      "A balanced four-prong setting holding a round clear stone above a rounded gold-tone band. Clean proportions suited to daily wear.",
    price: 14200,
    images: [
      {
        src: "/images/products/classic-solitaire-ring-hero.webp",
        alt: "Gold-tone solitaire ring with a round clear stone resting on champagne satin",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone, high polish" },
      { label: "Stone", value: "Round clear solitaire" },
      { label: "Setting", value: "Four-prong" },
      { label: "Sizing", value: "Enquire for available sizes" },
    ],
    isFeatured: false,
    isBestSeller: true,
  },
  {
    id: "5",
    slug: "silver-solitaire-ring",
    name: "Silver Solitaire Ring",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "A cool-toned solitaire silhouette on a tapered band.",
    description:
      "A crisp silver-tone band tapering subtly toward a round clear solitaire stone. Cool, understated, and easy to wear alone or beside contrasting gold-tone bands.",
    price: 13800,
    images: [
      {
        src: "/images/products/silver-solitaire-ring-hero.webp",
        alt: "Silver-tone solitaire ring with a round clear stone nestled in cream silk",
      },
    ],
    material: "Silver-tone metal",
    specifications: [
      { label: "Finish", value: "Silver-tone, polished" },
      { label: "Stone", value: "Round clear solitaire" },
      { label: "Band", value: "Tapered shoulders" },
      { label: "Sizing", value: "Enquire for available sizes" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "6",
    slug: "sculpted-dome-band",
    name: "Sculpted Dome Band",
    category: "jewellery",
    subcategory: "rings",
    shortDescription: "A smooth, gently curved gold-tone band with quiet weight.",
    description:
      "A minimalist curved band finished in a warm gold-tone mirror polish. Designed to catch natural light along its rounded profile.",
    price: 8400,
    images: [
      {
        src: "/images/products/sculpted-dome-band-hero.webp",
        alt: "Smooth gold-tone dome band ring balanced on a faceted white plinth",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone, polished" },
      { label: "Profile", value: "Domed band" },
      { label: "Stones", value: "None" },
      { label: "Sizing", value: "Enquire for available sizes" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "7",
    slug: "sunburst-pendant-necklace",
    name: "Sunburst Pendant",
    category: "jewellery",
    subcategory: "necklaces",
    shortDescription: "A round clear stone ringed by baguette and round cuts.",
    description:
      "A central round clear stone framed by radiating baguette and round stones on a delicate gold-tone link chain.",
    price: 7500,
    images: [
      {
        src: "/images/products/sunburst-pendant-hero.webp",
        alt: "Delicate gold-tone chain necklace with a sunburst clear-stone pendant on white fabric",
      },
      {
        src: "/images/products/sunburst-pendant-detail.webp",
        alt: "Close-up of the gold-tone sunburst pendant showing central round and surrounding baguette stones",
        isCropDetail: true,
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone" },
      { label: "Stones", value: "Round centre, baguette and round surround" },
      { label: "Chain", value: "Slim link chain" },
    ],
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "8",
    slug: "pearl-strand-necklace",
    name: "Pearl Strand Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    shortDescription: "Organic mixed-shape pearls on a single strand.",
    description:
      "A single strand of small organic-shaped pearls finished with a gold-tone lobster clasp. Natural variation between pearls gives each strand character.",
    price: 11000,
    images: [
      {
        src: "/images/products/pearl-strand-hero.webp",
        alt: "Single strand of small organic pearls with a gold-tone clasp on a white ceramic tray",
      },
    ],
    material: "Pearls, gold-tone clasp",
    specifications: [
      { label: "Pearls", value: "Small, organic mixed shapes" },
      { label: "Clasp", value: "Gold-tone lobster clasp" },
      { label: "Style", value: "Single strand" },
    ],
    isFeatured: true,
    isBestSeller: false,
  },
  {
    id: "9",
    slug: "rice-pearl-strand",
    name: "Rice Pearl Strand",
    category: "jewellery",
    subcategory: "necklaces",
    shortDescription: "Elongated oval pearls finished with a gold-tone spring clasp.",
    description:
      "Uniformly rhythmic oval rice pearls strung cleanly with a delicate gold-tone spring clasp and extender chain for clean layering.",
    price: 10500,
    images: [
      {
        src: "/images/products/rice-pearl-strand-hero.webp",
        alt: "Rice pearl strand necklace with gold-tone clasp draped on cream woven fabric",
      },
    ],
    material: "Pearls, gold-tone clasp",
    specifications: [
      { label: "Pearls", value: "Oval rice-shaped pearls" },
      { label: "Clasp", value: "Gold-tone spring clasp with chain" },
      { label: "Style", value: "Single strand" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "10",
    slug: "crescent-pendant-necklace",
    name: "Crescent Pendant Necklace",
    category: "jewellery",
    subcategory: "necklaces",
    shortDescription: "A fluid U-shaped gold-tone pendant on a slim snake chain.",
    description:
      "A sculptural curved crescent form threaded seamlessly onto a supple gold-tone snake chain. Polished to reflect warm light at the collarbone.",
    price: 8600,
    images: [
      {
        src: "/images/products/crescent-pendant-hero.webp",
        alt: "Sculpted gold-tone crescent pendant on a snake chain over champagne silk",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Finish", value: "Gold-tone, high polish" },
      { label: "Pendant", value: "Smooth curved crescent" },
      { label: "Chain", value: "Slim snake chain" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "11",
    slug: "two-tone-floral-bangles",
    name: "Two-Tone Floral Bangles",
    category: "jewellery",
    subcategory: "bracelets",
    shortDescription: "Fluted gold-tone bangles bordered with delicate floral motifs.",
    description:
      "A paired bangle silhouette combining warm gold-tone fluting with silver-and-gold-tone floral edging for a luminous wrist stack.",
    price: null,
    images: [],
    photoStatus: "pending",
    material: "Gold and silver-tone metal",
    specifications: [
      { label: "Finish", value: "Two-tone gold and silver" },
      { label: "Detail", value: "Fluted band with floral border" },
      { label: "Sizing", value: "Enquire for inner diameter" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "12",
    slug: "square-bracelet-watch",
    name: "Square Bracelet Watch",
    category: "watches",
    subcategory: "watches",
    shortDescription: "A small square case with cream dial and Roman numerals.",
    description:
      "A compact square gold-tone case framing a textured cream dial with classic Roman numerals, paired with a smooth articulated link bracelet.",
    price: 8900,
    images: [
      {
        src: "/images/products/square-bracelet-watch-hero.webp",
        alt: "Square gold-tone watch with radial cream Roman-numeral dial and articulated gold-tone link bracelet on knitwear",
      },
      {
        src: "/images/products/square-bracelet-watch-alt.webp",
        alt: "Angled close-up of the Square Bracelet Watch textured Roman-numeral dial and bevelled gold-tone bezel",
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
    id: "13",
    slug: "oval-cocktail-watch",
    name: "Oval Cocktail Watch",
    category: "watches",
    subcategory: "watches",
    shortDescription: "A slim oval face on a chevron-link gold-tone bracelet.",
    description:
      "A slender oval case accented by a slim bezel of small clear stones, flowing seamlessly into a patterned chevron-link gold-tone bracelet.",
    price: null,
    images: [],
    photoStatus: "pending",
    material: "Gold-tone metal",
    specifications: [
      { label: "Case", value: "Slim oval, gold-tone" },
      { label: "Dial", value: "Pale dial with stone-set bezel" },
      { label: "Bracelet", value: "Patterned chevron gold-tone links" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
  {
    id: "14",
    slug: "pink-dial-watch",
    name: "Pink Dial Watch",
    category: "watches",
    subcategory: "watches",
    shortDescription: "A faceted rectangular case with a soft rose-pink dial.",
    description:
      "A compact rectangular silver-tone watch featuring a blush-pink dial and a closely articulated multi-link bracelet.",
    price: 6500,
    images: [],
    photoStatus: "pending",
    material: "Silver-tone metal",
    specifications: [
      { label: "Case", value: "Rectangular, silver-tone" },
      { label: "Dial", value: "Soft pink" },
      { label: "Bracelet", value: "Silver-tone multi-link" },
    ],
    isFeatured: true,
    isBestSeller: false,
  },
  {
    id: "15",
    slug: "octagon-bracelet-watch",
    name: "Octagon Bracelet Watch",
    category: "watches",
    subcategory: "watches",
    shortDescription: "An octagonal gold-tone case with a warm champagne dial.",
    description:
      "Clean geometric facets frame a tonal champagne dial with raised numeral markers at twelve, three, six, and nine, set on a five-row gold-tone bracelet.",
    price: 9400,
    images: [
      {
        src: "/images/products/octagon-watch-hero.webp",
        alt: "Octagonal gold-tone bracelet watch with champagne dial on champagne silk",
      },
      {
        src: "/images/products/octagon-watch-detail.webp",
        alt: "Close-up of the octagonal gold-tone bezel, champagne dial, and five-row link bracelet",
        isCropDetail: true,
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Case", value: "Octagonal, gold-tone" },
      { label: "Dial", value: "Champagne, baton & Arabic numerals" },
      { label: "Bracelet", value: "Five-row gold-tone links" },
    ],
    isFeatured: false,
    isBestSeller: true,
  },
  {
    id: "16",
    slug: "round-sunburst-watch",
    name: "Round Sunburst Watch",
    category: "watches",
    subcategory: "watches",
    shortDescription: "A classic round gold-tone dial with minimalist baton markers.",
    description:
      "A circular timepiece with a brushed gold sunburst dial, slim baton indices, and a polished three-link bracelet. Quartz movement.",
    price: 8200,
    images: [
      {
        src: "/images/products/round-sunburst-watch-hero.webp",
        alt: "Round gold-tone watch with sunburst dial and link bracelet on champagne silk",
      },
    ],
    material: "Gold-tone metal",
    specifications: [
      { label: "Case", value: "Round, gold-tone" },
      { label: "Dial", value: "Brushed gold sunburst" },
      { label: "Movement", value: "Quartz" },
      { label: "Bracelet", value: "Three-link gold-tone" },
    ],
    isFeatured: false,
    isBestSeller: false,
  },
];
