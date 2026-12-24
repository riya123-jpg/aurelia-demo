import type { Category, Product, Subcategory } from "@/types/product";

export type SortKey = "featured" | "price-asc" | "price-desc";
export type ToneKey = "all" | "gold" | "silver";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Lowest price" },
  { value: "price-desc", label: "Highest price" },
];

export const toneOptions: { value: ToneKey; label: string }[] = [
  { value: "all", label: "All tones" },
  { value: "gold", label: "Gold-tone" },
  { value: "silver", label: "Silver-tone" },
];

export const subcategoriesByCategory: Record<Category, Subcategory[]> = {
  jewellery: ["rings", "necklaces"],
  watches: [],
};

type SearchValue = string | string[] | undefined;

function firstValue(value: SearchValue): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseSort(value: SearchValue): SortKey {
  const raw = firstValue(value);
  return sortOptions.find((option) => option.value === raw)?.value ?? "featured";
}

export function parseTone(value: SearchValue): ToneKey {
  const raw = firstValue(value);
  return toneOptions.find((option) => option.value === raw)?.value ?? "all";
}

export function parseSubcategory(
  category: Category,
  value: SearchValue,
): Subcategory | null {
  const raw = firstValue(value);
  return subcategoriesByCategory[category].find((s) => s === raw) ?? null;
}

export function matchesTone(product: Product, tone: ToneKey): boolean {
  if (tone === "all") return true;
  const material = product.material.toLowerCase();
  if (tone === "gold") return material.includes("gold");
  if (tone === "silver") return material.includes("silver");
  return true;
}

export function sortProducts(products: Product[], sort: SortKey): Product[] {
  if (sort === "featured") return products;

  // "Price on enquiry" products (price is null) always go last.
  return [...products].sort((a, b) => {
    if (a.price === null && b.price === null) return 0;
    if (a.price === null) return 1;
    if (b.price === null) return -1;
    return sort === "price-asc" ? a.price - b.price : b.price - a.price;
  });
}

type HrefOptions = {
  category: Category | null;
  type: Subcategory | null;
  sort: SortKey;
  tone?: ToneKey;
  basePath?: string;
};

export function buildCollectionHref({
  category,
  type,
  sort,
  tone = "all",
  basePath,
}: HrefOptions) {
  const base =
    basePath ?? (category ? `/collections/${category}` : "/collections");
  const params = new URLSearchParams();

  if (type) params.set("type", type);
  if (tone !== "all") params.set("tone", tone);
  if (sort !== "featured") params.set("sort", sort);

  const query = params.toString();
  return query ? `${base}?${query}` : base;
}
