import type { Metadata } from "next";
import { Container } from "@/components/layouts/Container";
import { CollectionFilters } from "@/components/products/CollectionFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { parseSort, sortProducts } from "@/lib/collections";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Browse all Aurelia jewellery and watches. Ask about any piece on WhatsApp.",
};

type CollectionsPageProps = {
  searchParams: Promise<{ sort?: string | string[] }>;
};

export default async function CollectionsPage({
  searchParams,
}: CollectionsPageProps) {
  const { sort: sortParam } = await searchParams;
  const sort = parseSort(sortParam);
  const products = sortProducts(getAllProducts(), sort);

  return (
    <Container className="py-12 md:py-24">
      <header className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.2em] text-brass">
          Collections
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl">All pieces</h1>
        <p className="mt-6 text-muted">
          Rings, necklaces and watches. Open any piece for details, or message
          us and we will answer on WhatsApp.
        </p>
      </header>

      <CollectionFilters
        category={null}
        type={null}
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