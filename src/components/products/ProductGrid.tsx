import Link from "next/link";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionHref?: string;
  emptyActionLabel?: string;
  resetHref?: string;
  columns?: "default" | "two" | "four";
};

export function ProductGrid({
  products,
  emptyTitle = "No pieces to show here yet",
  emptyDescription = "Explore our full collection or message us to ask about upcoming styles.",
  emptyActionHref = "/contact",
  emptyActionLabel = "Send an enquiry",
  resetHref,
  columns = "default",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border border-line bg-cream/35 px-6 py-14 text-center md:py-20">
        <p className="font-serif text-2xl text-ink md:text-3xl">
          {emptyTitle}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          {emptyDescription}
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={emptyActionHref}
            className="inline-flex items-center justify-center bg-ink px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brass"
          >
            {emptyActionLabel}
          </Link>
          {resetHref && (
            <Link
              href={resetHref}
              className="inline-flex items-center justify-center border border-ink px-6 py-3 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              View all pieces
            </Link>
          )}
        </div>
      </div>
    );
  }

  const gridClass =
    columns === "two"
      ? "grid grid-cols-1 gap-y-10 min-[380px]:grid-cols-2 min-[380px]:gap-x-6 md:gap-x-10 lg:max-w-3xl"
      : columns === "four"
        ? "grid grid-cols-1 gap-y-10 min-[360px]:grid-cols-2 min-[360px]:gap-x-4 md:gap-x-6 lg:grid-cols-4 lg:gap-x-8"
        : "grid grid-cols-1 gap-y-10 min-[380px]:grid-cols-2 min-[380px]:gap-x-4 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4";

  return (
    <ul className={gridClass}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
