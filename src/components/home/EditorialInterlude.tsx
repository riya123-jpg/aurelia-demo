import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layouts/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PAIRED_WATCH = {
  src: "/images/products/round-sunburst-watch-hero.webp",
  alt: "Round Sunburst Watch with brushed gold-tone dial and three-link bracelet on champagne silk",
  label: "Round Sunburst Watch",
  ref: "AU-016",
  href: "/products/round-sunburst-watch",
};

const PAIRED_JEWELLERY = {
  src: "/images/products/classic-solitaire-ring-hero.webp",
  alt: "Classic Solitaire Ring with four-prong clear stone on champagne satin",
  label: "Classic Solitaire Ring",
  ref: "AU-004",
  href: "/products/classic-solitaire-ring",
};

export function EditorialInterlude() {
  return (
    <section
      className="border-t border-line bg-stone/55 py-14 md:py-20"
      aria-labelledby="campaign-interlude-heading"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pr-4">
          <SectionHeading
            id="campaign-interlude-heading"
            eyebrow="The edit"
            title="Watches & Jewellery, Styled Together"
          />
          <p className="mt-6 max-w-md text-base leading-[1.68] text-muted md:text-[1.0625rem]">
            Matched pairings across bracelet watches and sculpted rings—bringing
            warm champagne finishes and balanced proportions together.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/watches"
              className="inline-flex items-center gap-2 border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-brass hover:text-brass"
            >
              <span>Explore timepieces</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              href="/collections/jewellery"
              className="inline-flex items-center gap-2 border-b border-line pb-1 text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:border-ink hover:text-ink"
            >
              <span>Explore jewellery</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
          {[PAIRED_WATCH, PAIRED_JEWELLERY].map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group block ${idx === 1 ? "mt-6 sm:mt-8" : ""}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-ivory transition-colors duration-300 [@media(hover:hover)]:group-hover:border-brass group-focus-visible:border-brass">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 26vw, 45vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2 transition-colors group-hover:border-brass">
                <span className="font-serif text-lg text-ink transition-colors group-hover:text-brass sm:text-xl">
                  {item.label}
                </span>
                <span className="text-xs tracking-wider text-muted tabular-nums">
                  {item.ref}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
