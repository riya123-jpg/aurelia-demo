import Link from "next/link";
import { BrandStory } from "@/components/home/BrandStory";
import { CollectionTiles } from "@/components/home/CollectionTiles";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Container } from "@/components/layouts/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProducts } from "@/lib/products";

export default function Home() {
  const featured = getFeaturedProducts().slice(0, 4);

  return (
    <>
      <Hero />
      <CollectionTiles />

      <section
        className="border-t border-line py-16 md:py-24"
        aria-labelledby="selected-heading"
      >
        <Container>
          <SectionHeading id="selected-heading" title="Selected pieces" />
          <div className="mt-10 md:mt-14">
            <ProductGrid products={featured} />
          </div>
          <Link
            href="/collections"
            className="mt-12 inline-block border-b border-ink pb-1 text-sm transition-colors hover:border-brass hover:text-brass"
          >
            View all pieces
          </Link>
        </Container>
      </section>

      <BrandStory />
      <HowItWorks />
      <EnquiryCta />
    </>
  );
}