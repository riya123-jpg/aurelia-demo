import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layouts/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ABOUT_EDITORIAL_IMAGE = {
  src: "/images/philosophy-ivory-v6.webp",
  alt: "Minimalist gold chain necklace with a baroque pearl pendant resting on warm sunlit ivory linen beside a soft pearl dish",
};

export function BrandStory() {
  return (
    <section
      className="border-t border-line bg-warm-white py-14 md:py-20"
      aria-labelledby="story-heading"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-ivory lg:col-span-6">
          <Image
            src={ABOUT_EDITORIAL_IMAGE.src}
            alt={ABOUT_EDITORIAL_IMAGE.alt}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6">
          <SectionHeading
            id="story-heading"
            eyebrow="Aurelia philosophy"
            title="Quiet proportions, built around the details."
          />
          <p className="mt-6 max-w-md text-base leading-[1.68] text-muted md:text-[1.0625rem]">
            Aurelia pairs restrained silhouettes with pieces you already
            wear—uncluttered dials, delicate links and natural pearl accents,
            backed by one-to-one sizing and availability guidance on WhatsApp.
          </p>
          <div className="mt-8">
            <Link
              href="/about"
              className="inline-block border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-brass hover:text-brass"
            >
              Read our story
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
