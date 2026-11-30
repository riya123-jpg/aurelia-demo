export type Category = "jewellery" | "watches";

export type Subcategory =
  | "rings"
  | "necklaces"
  | "earrings"
  | "bracelets"
  | "mechanical"
  | "automatic";

export type ProductImage = {
  src: string;
  alt: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  subcategory: Subcategory;
  shortDescription: string;
  description: string;
  price: number | null; // null means "price on enquiry"
  images: ProductImage[];
  material: string;
  specifications: ProductSpec[];
  isFeatured: boolean;
  isBestSeller: boolean;
};