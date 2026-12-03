import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layouts/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BrandStory() {
  return (
    <section className="bg-stone py-16 md:py-24" aria-labelledby="story-heading">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[4/5] bg-ivory">
          <Image
            src="/image/brand/brand-story-coin-pendants-01.jpg"
            alt="Baroque pearl necklace and a gold-tone coin pendant on cream satin"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <SectionHeading
            id="story-heading"
            eyebrow="About Aurelia"
            title="Details first"
          />
          <p className="mt-6 max-w-md leading-relaxed text-muted">
            Every piece is listed with its finish, stones and sizing, so you
            know exactly what you are asking about before you message us.
            Questions about availability or sizing are answered one to one on
            WhatsApp.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block border-b border-ink pb-1 text-sm transition-colors hover:border-brass hover:text-brass"
          >
            Read more about Aurelia
          </Link>
        </div>
      </Container>
    </section>
  );
}