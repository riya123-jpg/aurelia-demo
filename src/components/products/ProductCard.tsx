import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";
import { ProductCardMedia } from "./ProductCardMedia";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images[0];
  const alternateCandidate = product.images[1];
  const secondaryImage =
    alternateCandidate && !alternateCandidate.isCropDetail
      ? alternateCandidate
      : undefined;

  return (
    <article className="h-full">
      <Link
        href={`/products/${product.slug}`}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
      >
        <ProductCardMedia
          key={primaryImage?.src ?? "missing"}
          primaryImage={primaryImage}
          secondaryImage={secondaryImage}
          productName={product.name}
        />

        <div className="mt-4 flex flex-1 flex-col border-b border-line pb-3.5 transition-colors duration-300 ease-in-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:border-brass group-focus-visible:border-brass">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">
              {product.subcategory}
            </p>
            <p className="text-xs text-muted">
              {product.material.includes("Gold")
                ? "Gold-tone"
                : product.material.includes("Silver")
                  ? "Silver-tone"
                  : "Pearl"}
            </p>
          </div>
          <h3 className="mt-1.5 font-serif text-xl leading-snug text-ink md:text-[1.375rem]">
            <span className="border-b border-transparent pb-0.5 transition-colors duration-300 ease-in-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:border-brass/75 [@media(hover:hover)]:group-hover:text-brass group-focus-visible:border-brass/75 group-focus-visible:text-brass">
              {product.name}
            </span>
          </h3>
          <p className="mt-auto pt-2.5 text-[0.9375rem] font-medium tabular-nums text-ink md:text-base">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </article>
  );
}
