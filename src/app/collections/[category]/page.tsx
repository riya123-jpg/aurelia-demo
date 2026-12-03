import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layouts/Container";
import { CollectionFilters } from "@/components/products/CollectionFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import {
  parseSort,
  parseSubcategory,
  sortProducts,
} from "@/lib/collections";
import {
  categories,
  getProductsByCategory,
  isCategory,
} from "@/lib/products";
import type { Category } from "@/types/product";

type CategoryParams = {
  params: Promise<{ category: string }>;
};

type CategoryPageProps = CategoryParams & {
  searchParams: Promise<{
    sort?: string | string[];
    type?: string | string[];
  }>;
};

const categoryCopy: Record<Category, { title: string; intro: string }> = {
  jewellery: {
    title: "Jewellery",
    intro:
      "Rings and necklaces, each shown with its details. Ask us about sizing or availability on WhatsApp.",
  },
  watches: {
    title: "Watches",
    intro:
      "Slim watches on metal bracelets, in gold and silver tones. Small cases, easy to read.",
  },
};

export function generateStaticParams() {
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: CategoryParams): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};

  return {
    title: categoryCopy[category].title,
    description: categoryCopy[category].intro,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  const { sort: sortParam, type: typeParam } = await searchParams;
  const sort = parseSort(sortParam);
  const type = parseSubcategory(category, typeParam);

  const filtered = getProductsByCategory(category).filter(
    (product) => !type || product.subcategory === type,
  );
  const products = sortProducts(filtered, sort);
  const copy = categoryCopy[category];

  return (
    <Container className="py-12 md:py-24">
      <header className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.2em] text-brass">
          Collections
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl">{copy.title}</h1>
        <p className="mt-6 text-muted">{copy.intro}</p>
      </header>

      <CollectionFilters
        category={category}
        type={type}
        sort={sort}
        count={products.length}
      />

      <h2 className="sr-only">Products</h2>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </Container>
  );
}