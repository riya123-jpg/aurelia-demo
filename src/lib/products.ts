import { products } from "@/data/products";
import type { Category, Product, Subcategory } from "@/types/product";

const visibleProducts = products.filter(
  (product) => product.photoStatus !== "pending",
);

export function getAllProducts(): Product[] {
  return visibleProducts;
}

export function getAllCatalogProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return visibleProducts.filter((product) => product.isFeatured);
}

export function getProductsByCategory(category: Category): Product[] {
  return visibleProducts.filter((product) => product.category === category);
}

export function getProductsBySubcategory(subcategory: Subcategory): Product[] {
  return visibleProducts.filter(
    (product) => product.subcategory === subcategory,
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameSubcategory = visibleProducts.filter(
    (p) => p.id !== product.id && p.subcategory === product.subcategory,
  );
  const sameCategory = visibleProducts.filter(
    (p) =>
      p.id !== product.id &&
      p.category === product.category &&
      p.subcategory !== product.subcategory,
  );

  return [...sameSubcategory, ...sameCategory].slice(0, limit);
}

export const categories: Category[] = ["jewellery", "watches"];

export function isCategory(value: string): value is Category {
  return (categories as string[]).includes(value);
}
