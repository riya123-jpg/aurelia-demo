import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { Container } from "@/components/layouts/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { matchesTone } from "@/lib/collections";
import {
  getProductBySlug,
  getProductsByCategory,
  getProductsBySubcategory,
} from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Aurelia's curated jewellery and watch edits—sculpted rings, pearl strands, gold-tone silhouettes and bracelet watches.",
};

export default function CollectionsPage() {
  const jewelleryCount = getProductsByCategory("jewellery").length;
  const ringsCount = getProductsBySubcategory("rings").length;
  const necklacesCount = getProductsBySubcategory("necklaces").length;
  const braceletsCount = getProductsBySubcategory("bracelets").length;
  const watchesCount = getProductsByCategory("watches").length;
  const totalCount = jewelleryCount + watchesCount;
  const goldJewelleryCount = getProductsByCategory("jewellery").filter((p) =>
    matchesTone(p, "gold"),
  ).length;

  const featuredEdits = [
    {
      title: "Sculpted Bands & Solitaires",
      eyebrow: `${ringsCount} ${ringsCount === 1 ? "piece" : "pieces"} · Rings`,
      description:
        "Smooth bands, open ovals and clean solitaire settings sized for solo wear or easy stacking.",
      href: "/collections/jewellery?type=rings",
      src: "/images/products/open-oval-ring-hero.webp",
      alt: "Open oval gold-tone ring resting on a white plinth",
    },
    {
      title: "The Pearl & Pendant Edit",
      eyebrow: `${necklacesCount} ${necklacesCount === 1 ? "piece" : "pieces"} · Necklaces`,
      description:
        "Organic and rice pearl strands alongside sculptural pendants on delicate gold-tone chains.",
      href: "/collections/jewellery?type=necklaces",
      src: "/images/products/sunburst-pendant-hero.webp",
      alt: "Delicate gold-tone chain necklace with a sunburst clear-stone pendant on white fabric",
    },
    {
      title: "Golden Hour",
      eyebrow: `${goldJewelleryCount} ${goldJewelleryCount === 1 ? "piece" : "pieces"} · Gold-tone jewellery`,
      description:
        "Warm gold-tone finishes across sculpted bands, sunburst pendants and pearl clasps.",
      href: "/collections/jewellery?tone=gold",
      src: "/images/products/sculpted-dome-band-hero.webp",
      alt: "Smooth sculpted gold-tone band ring balanced on a faceted white plinth",
    },
    {
      title: "Bracelet Watches",
      eyebrow: `${watchesCount} ${watchesCount === 1 ? "piece" : "pieces"} · Timepieces`,
      description:
        "Compact square, octagonal and round cases paired with articulated gold-tone link bracelets.",
      href: "/watches",
      src: "/images/products/octagon-watch-hero.webp",
      alt: "Octagonal gold-tone bracelet watch with champagne dial on champagne silk",
    },
  ];

  const categoryCards = [
    {
      label: "Watches",
      count: watchesCount,
      summary: "Square, octagonal & round link bracelets",
      href: "/watches",
      src: "/images/category-watches-v4.webp",
      alt: "Square Bracelet Watch with radial cream Roman-numeral dial and articulated gold-tone links",
    },
    {
      label: "Rings",
      count: ringsCount,
      summary: "Sculpted bands, open ovals & solitaire wraps",
      href: "/collections/jewellery?type=rings",
      src: "/images/products/classic-solitaire-ring-hero.webp",
      alt: "Classic Solitaire Ring in gold tone with a clear round stone",
    },
    {
      label: "Necklaces",
      count: necklacesCount,
      summary: "Baroque pearl strands & gold-tone pendants",
      href: "/collections/jewellery?type=necklaces",
      src: "/images/products/pearl-strand-hero.webp",
      alt: "Pearl Strand Necklace with baroque white pearls on neutral surface",
    },
    {
      label: "Bracelets",
      count: braceletsCount,
      summary: "Fluted bangles in gold and silver tones",
      href: "/collections/jewellery?type=bracelets",
      src: "/image/categories/category-bracelets.jpg",
      alt: "Gold-tone hinged bangle with warm champagne stones on cream fabric",
    },
  ].filter((item) => item.count > 0);

  // Uses 4 catalogue pieces distinct from Homepage's Selected pieces to widen discovery.
  const curatedSelection = [
    "oval-stone-wrap-ring",
    "crescent-pendant-necklace",
    "rice-pearl-strand",
    "round-sunburst-watch",
  ]
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="border-b border-line bg-cream/35 pt-6 pb-8 md:pt-8 md:pb-10">
        <Container>
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Collections" }]}
          />

          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.2em] text-brass">
                The Aurelia Collection
              </p>
              <h1 className="mt-3 text-balance font-serif text-[2.5rem] leading-[1.03] tracking-[-0.015em] text-ink sm:text-5xl lg:text-[3.5rem]">
                Pieces that find their place.
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-md text-[0.9375rem] leading-[1.65] text-muted md:text-base">
                Browse the complete edit of{" "}
                <span className="tabular-nums text-ink">{totalCount}</span>{" "}
                pieces—spanning watches, sculpted bands and pearl strands
                predominantly in warm gold tones, alongside select silver-tone
                and pearl accents.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-6">
                <Link
                  href="/collections/jewellery"
                  className="inline-flex items-center gap-2 border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors duration-300 ease-in-out hover:border-brass hover:text-brass"
                >
                  <span>View all jewellery</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <a
                  href="#featured-edits"
                  className="inline-flex items-center gap-2 border-b border-line pb-1 text-xs uppercase tracking-[0.18em] text-muted transition-colors duration-300 ease-in-out hover:border-ink hover:text-ink"
                >
                  <span>Curated edits</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="collections-categories"
        className="scroll-mt-20 py-10 md:py-12"
        aria-labelledby="collections-category-heading"
      >
        <Container>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="collections-category-heading"
              className="text-xs uppercase tracking-[0.2em] text-muted"
            >
              Browse by silhouette
            </h2>
            <p className="text-[13px] text-muted tabular-nums">
              {categoryCards.length} active categories
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
            {categoryCards.map((item, idx) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
                >
                  <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-stone transition-colors duration-300 ease-in-out [@media(hover:hover)]:group-hover:border-brass group-focus-visible:border-brass">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover object-center"
                      preload={idx < 3}
                    />
                  </div>
                  <div className="mt-3.5 border-b border-line pb-3 transition-colors duration-300 ease-in-out [@media(hover:hover)]:group-hover:border-brass group-focus-visible:border-brass">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-serif text-sm lining-nums tabular-nums text-brass">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-serif text-2xl text-ink">
                          <span className="border-b border-transparent pb-0.5 transition-colors duration-300 ease-in-out [@media(hover:hover)]:group-hover:border-brass/75 [@media(hover:hover)]:group-hover:text-brass group-focus-visible:border-brass/75 group-focus-visible:text-brass">
                            {item.label}
                          </span>
                        </h3>
                      </div>
                      <span className="text-[13px] tabular-nums text-muted transition-colors duration-300 [@media(hover:hover)]:group-hover:text-ink group-focus-visible:text-ink">
                        {item.count} {item.count === 1 ? "piece" : "pieces"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[0.9375rem] leading-snug text-muted">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        id="featured-edits"
        className="scroll-mt-20 border-t border-line bg-cream/30 py-14 md:py-20"
        aria-labelledby="featured-edits-heading"
      >
        <Container>
          <SectionHeading
            id="featured-edits-heading"
            eyebrow="Curated edits"
            title="Featured collections"
            description="Focused groupings organised by silhouette, finish tone and pairing ease."
          />

          <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-10">
            {featuredEdits.map((edit) => (
              <Link
                key={edit.title}
                href={edit.href}
                className="group grid items-center gap-5 border border-line bg-ivory/80 p-4 transition-colors duration-300 ease-in-out [@media(hover:hover)]:hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass sm:grid-cols-12 sm:p-5"
              >
                <div className="relative aspect-[4/5] overflow-hidden border border-line/60 bg-stone sm:col-span-5">
                  <Image
                    src={edit.src}
                    alt={edit.alt}
                    fill
                    sizes="(min-width: 768px) 22vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="sm:col-span-7 sm:px-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-brass">
                    {edit.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-ink transition-colors duration-300 ease-in-out [@media(hover:hover)]:group-hover:text-brass group-focus-visible:text-brass md:text-3xl">
                    {edit.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted md:text-base">
                    {edit.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 border-b border-ink pb-0.5 text-xs uppercase tracking-[0.18em] text-ink transition-colors duration-300 ease-in-out [@media(hover:hover)]:group-hover:border-brass [@media(hover:hover)]:group-hover:text-brass">
                    <span>Explore edit</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="border-t border-line py-14 md:py-20"
        aria-labelledby="collections-selected-heading"
      >
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="collections-selected-heading"
              eyebrow="Highlights"
              title="Curator's highlights"
            />
            <Link
              href="/collections/jewellery"
              className="inline-flex items-center gap-2 self-start border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors duration-300 ease-in-out hover:border-brass hover:text-brass md:self-auto"
            >
              <span>Browse all jewellery</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 md:mt-12">
            <ProductGrid products={curatedSelection} columns="four" />
          </div>
        </Container>
      </section>

      <section
        className="border-t border-line bg-stone py-14 md:py-20"
        aria-labelledby="collections-editorial-heading"
      >
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden border border-line/70 bg-ivory lg:col-span-6">
            <Image
              src="/images/collections-editorial-v3.webp"
              alt="Delicate gold-tone disc pendant chain draped across textured ivory linen and a round mirror"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              id="collections-editorial-heading"
              eyebrow="Material & tone"
              title="Warm gold tones, pearls and metallic accents"
            />
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Every listing notes its finish, setting and bracelet or chain
              style clearly—whether you prefer a warm gold-tone band worn on its
              own, organic pearl strands, or a crisp silver-tone solitaire.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <Link
                href="/collections/jewellery"
                className="inline-flex items-center gap-2 border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors duration-300 ease-in-out hover:border-brass hover:text-brass"
              >
                <span>Shop jewellery</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-line pb-1 text-xs uppercase tracking-[0.18em] text-muted transition-colors duration-300 ease-in-out hover:border-ink hover:text-ink"
              >
                <span>Read our story</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <EnquiryCta />
    </>
  );
}
