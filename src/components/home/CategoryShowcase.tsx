import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layouts/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductsBySubcategory } from "@/lib/products";
import type { Subcategory } from "@/types/product";

const MIN_TILE_PRODUCTS = 2;

const WATCHES_TILE_IMAGE = {
  src: "/images/category-watches-v4.webp",
  alt: "Square Bracelet Watch with radial Roman-numeral cream dial and articulated gold-tone links",
};

const RINGS_TILE_IMAGE = {
  src: "/images/products/open-oval-ring-hero.webp",
  alt: "Open Oval Ring in gold tone resting against neutral fabric backdrop",
};

const NECKLACES_TILE_IMAGE = {
  src: "/images/products/crescent-pendant-hero.webp",
  alt: "Crescent Pendant Necklace in gold tone on a fine chain",
};

const BRACELETS_TILE_IMAGE = {
  src: "/image/categories/category-bracelets.jpg",
  alt: "Gold-tone hinged bangle with warm champagne stones on cream fabric",
};

type CategoryCard = {
  subcategory: Subcategory;
  label: string;
  href: string;
  src: string;
  alt: string;
};

const categoryCards: CategoryCard[] = [
  {
    subcategory: "watches",
    label: "Watches",
    href: "/watches",
    ...WATCHES_TILE_IMAGE,
  },
  {
    subcategory: "rings",
    label: "Rings",
    href: "/collections/jewellery?type=rings",
    ...RINGS_TILE_IMAGE,
  },
  {
    subcategory: "necklaces",
    label: "Necklaces",
    href: "/collections/jewellery?type=necklaces",
    ...NECKLACES_TILE_IMAGE,
  },
  {
    subcategory: "bracelets",
    label: "Bracelets",
    href: "/collections/jewellery?type=bracelets",
    ...BRACELETS_TILE_IMAGE,
  },
];

const desktopLayoutBySubcategory: Record<
  Subcategory,
  { spanClass: string; aspectClass: string; sizes: string }
> = {
  watches: {
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[4/5]",
    sizes: "(min-width: 768px) 38vw, 100vw",
  },
  rings: {
    spanClass: "md:col-span-4 md:mt-10",
    aspectClass: "aspect-[4/5]",
    sizes: "(min-width: 768px) 30vw, 100vw",
  },
  necklaces: {
    spanClass: "md:col-span-3 md:mt-4",
    aspectClass: "aspect-[4/5] md:aspect-[3/4]",
    sizes: "(min-width: 768px) 23vw, 100vw",
  },
  bracelets: {
    spanClass: "md:col-span-4",
    aspectClass: "aspect-[4/5]",
    sizes: "(min-width: 768px) 30vw, 100vw",
  },
  earrings: {
    spanClass: "md:col-span-4",
    aspectClass: "aspect-[4/5]",
    sizes: "(min-width: 768px) 30vw, 100vw",
  },
};

export function CategoryShowcase() {
  const visibleCategories = categoryCards
    .map((item) => ({
      ...item,
      count: getProductsBySubcategory(item.subcategory).length,
    }))
    .filter((item) => item.count >= MIN_TILE_PRODUCTS);

  return (
    <section
      className="py-16 md:py-22"
      aria-labelledby="shop-category-heading"
    >
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="shop-category-heading"
            eyebrow="Collections"
            title="Browse by category"
          />
          <p className="max-w-xs text-[0.9375rem] leading-relaxed text-muted md:text-base">
            Structured across bracelet timepieces, sculpted bands and delicate
            necklaces.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-12 md:items-start md:gap-8">
          {visibleCategories.map((item, index) => {
            const layout = desktopLayoutBySubcategory[item.subcategory];
            return (
              <li key={item.subcategory} className={layout.spanClass}>
                <Link href={item.href} className="group block">
                  <div
                    className={`relative overflow-hidden border border-line/70 bg-stone transition-colors duration-300 [@media(hover:hover)]:group-hover:border-brass group-focus-visible:border-brass ${layout.aspectClass}`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={layout.sizes}
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-b border-line pb-3 transition-colors duration-300 [@media(hover:hover)]:group-hover:border-brass">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif text-sm lining-nums tabular-nums text-brass">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-serif text-[1.375rem] text-ink transition-colors duration-300 [@media(hover:hover)]:group-hover:text-brass md:text-2xl">
                        {item.label}
                      </h3>
                    </div>
                    <span className="text-[13px] tabular-nums text-muted transition-colors duration-300 [@media(hover:hover)]:group-hover:text-ink">
                      {item.count} {item.count === 1 ? "piece" : "pieces"}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
