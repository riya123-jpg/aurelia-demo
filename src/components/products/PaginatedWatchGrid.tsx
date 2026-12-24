"use client";

import { useState } from "react";
import { ProductGrid } from "@/components/products/ProductGrid";
import type { Product } from "@/types/product";

type PaginatedWatchGridProps = {
  products: Product[];
  pageSize?: number;
  resetHref?: string;
};

/**
 * Renders the watches catalogue in a responsive multi-column ProductGrid and
 * reveals additional rows incrementally when the catalogue exceeds one page.
 */
export function PaginatedWatchGrid({
  products,
  pageSize = 12,
  resetHref = "/watches",
}: PaginatedWatchGridProps) {
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  return (
    <div className="mt-8 md:mt-10">
      <ProductGrid
        products={visibleProducts}
        emptyTitle="No matching timepieces"
        emptyDescription="Clear active filters to view all available watches."
        resetHref={resetHref}
      />

      {products.length > pageSize ? (
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-[13px] uppercase tracking-[0.14em] text-muted tabular-nums">
            Showing {visibleProducts.length} of {products.length} timepieces
          </p>
          {hasMore ? (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + pageSize)}
              className="inline-flex cursor-pointer items-center justify-center border border-ink px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
            >
              Load more watches
            </button>
          ) : (
            <p className="text-[13px] text-muted">All timepieces shown</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
