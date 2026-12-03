import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layouts/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import {
  categories,
  getProductsByCategory,
  isCategory,
} from "@/lib/products";
import type { Category } from "@/types/product";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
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
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};

  return {
    title: categoryCopy[category].title,
    description: categoryCopy[category].intro,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  const copy = categoryCopy[category];
  const products = getProductsByCategory(category);

  return (
    <Container className="py-16 md:py-24">
      <header className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.2em] text-brass">
          Collections
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl">{copy.title}</h1>
        <p className="mt-6 text-muted">{copy.intro}</p>
      </header>

      <h2 className="sr-only">Products</h2>
      <div className="mt-14">
        <ProductGrid products={products} />
      </div>
    </Container>
  );
}