import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layouts/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductsByCategory } from "@/lib/products";
import type { Category } from "@/types/product";

type Tile = {
  category: Category;
  title: string;
  src: string;
};

const tiles: Tile[] = [
  {
    category: "jewellery",
    title: "Jewellery",
    src: "/image/products/solitaire-ring-white-gold-01.webp",
  },
  {
    category: "watches",
    title: "Watches",
    src: "/image/products/oval-gold-bracelet-watch-01.jpg",
  },
];

export function CollectionTiles() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="collections-heading">
      <Container>
        <SectionHeading
          id="collections-heading"
          eyebrow="Collections"
          title="Jewellery and watches"
        />

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-2">
          {tiles.map((tile) => {
            const count = getProductsByCategory(tile.category).length;

            return (
              <Link
                key={tile.category}
                href={`/collections/${tile.category}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-stone md:aspect-square">
                  {/* Decorative: the link text below already names the collection. */}
                  <Image
                    src={tile.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-3xl">{tile.title}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {count} {count === 1 ? "piece" : "pieces"}
                    </p>
                  </div>
                  <ArrowRight
                    size={22}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}