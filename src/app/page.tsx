import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandIntro } from "@/components/home/BrandIntro";
import { BrandStory } from "@/components/home/BrandStory";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { EditorialInterlude } from "@/components/home/EditorialInterlude";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Container } from "@/components/layouts/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductBySlug } from "@/lib/products";
import type { Product } from "@/types/product";

const selectedSlugs = [
  "silver-solitaire-ring",
  "sunburst-pendant-necklace",
  "pearl-strand-necklace",
  "octagon-bracelet-watch",
];

export default function Home() {
  const featured = selectedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));

  return (
    <>
      <Hero />
      <BrandIntro />
      <CategoryShowcase />

      <section
        className="border-t border-line bg-cream/35 py-14 md:py-20"
        aria-labelledby="selected-heading"
      >
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="selected-heading"
              title="A few pieces to begin with"
              description="Selected rings, necklaces and a bracelet watch suited to wear individually or paired."
            />
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 self-start border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-brass hover:text-brass md:self-auto"
            >
              <span>View all pieces</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 md:mt-14">
            <ProductGrid products={featured} columns="four" />
          </div>
        </Container>
      </section>

      <EditorialInterlude />
      <BrandStory />
      <HowItWorks />
      <EnquiryCta />
    </>
  );
}
