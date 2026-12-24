import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { Container } from "@/components/layouts/Container";
import { CollectionFilters } from "@/components/products/CollectionFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import {
  matchesTone,
  parseSort,
  parseSubcategory,
  parseTone,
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
    tone?: string | string[];
  }>;
};

const categoryCopy: Record<Category, { title: string; intro: string }> = {
  jewellery: {
    title: "Jewellery",
    intro:
      "Rings and necklaces presented with clear visual details. Filter by silhouette or finish, and ask about sizing on WhatsApp.",
  },
  watches: {
    title: "Watches",
    intro:
      "Slim bracelet watches in warm gold tones, pairing compact geometric and round cases with uncluttered dials.",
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

  const { sort: sortParam, type: typeParam, tone: toneParam } = await searchParams;
  const sort = parseSort(sortParam);
  const type = parseSubcategory(category, typeParam);
  const tone = parseTone(toneParam);

  const filtered = getProductsByCategory(category).filter(
    (product) =>
      (!type || product.subcategory === type) && matchesTone(product, tone),
  );
  const products = sortProducts(filtered, sort);
  const copy = categoryCopy[category];

  const typeLabel = type
    ? type.charAt(0).toUpperCase() + type.slice(1)
    : null;
  const breadcrumbItems = typeLabel
    ? [
        { label: "Home", href: "/" },
        { label: "Collections", href: "/collections" },
        { label: copy.title, href: `/collections/${category}` },
        { label: typeLabel },
      ]
    : [
        { label: "Home", href: "/" },
        { label: "Collections", href: "/collections" },
        { label: copy.title },
      ];

  return (
    <>
      <section className="border-b border-line bg-cream/35 py-7 md:py-10">
        <Container>
          <Breadcrumb items={breadcrumbItems} />

          <header className="mt-5 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-brass">
              Collections
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.06] md:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {copy.intro}
            </p>
          </header>
        </Container>
      </section>

      <Container className="pt-4 pb-10 md:pt-5 md:pb-14">
        <CollectionFilters
          category={category}
          type={type}
          tone={tone}
          sort={sort}
          count={products.length}
        />

        <h2 className="sr-only">Products</h2>
        <div className="mt-8">
          <ProductGrid
            products={products}
            emptyTitle="No matching pieces found"
            emptyDescription="Try clearing a filter to see every piece in this collection."
            emptyActionHref="/contact"
            emptyActionLabel="Send an enquiry"
            resetHref={`/collections/${category}`}
          />
        </div>
      </Container>

      <EnquiryCta />
    </>
  );
}
