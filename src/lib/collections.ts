import type { Category, Product, Subcategory } from "@/types/product";

export type SortKey = "featured" | "price-asc" | "price-desc";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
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

export function parseSubcategory(
  category: Category,
  value: SearchValue,
): Subcategory | null {
  const raw = firstValue(value);
  return subcategoriesByCategory[category].find((s) => s === raw) ?? null;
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
};

export function buildCollectionHref({ category, type, sort }: HrefOptions) {
  const base = category ? `/collections/${category}` : "/collections";
  const params = new URLSearchParams();

  if (type) params.set("type", type);
  if (sort !== "featured") params.set("sort", sort);

  const query = params.toString();
  return query ? `${base}?${query}` : base;
}