import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];

  return (
    <article>
      <Link href={`/products/${product.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-stone">
          {image && (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          )}
        </div>

        <div className="mt-4">
          <p className="text-xs uppercase tracking-wider text-muted md:tracking-widest">
            {product.subcategory}
          </p>
         <h3 className="mt-1 font-serif text-lg leading-snug md:text-xl">{product.name}</h3>
          <p className="mt-1 text-sm text-muted">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}