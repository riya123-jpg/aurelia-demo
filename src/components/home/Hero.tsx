import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layouts/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Aurelia, I'd like to know more about your collections.",
  );

  return (
    <section className="border-b border-line">
      <Container className="grid items-center gap-10 py-10 md:py-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brass">
            Jewellery &amp; Watches
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-7xl">
            Small pieces, worn every day.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Rings, necklaces and watches in gold and silver tones. Open a piece
            to see its details, then ask us about it on WhatsApp.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <WhatsAppButton href={whatsappHref}>
              Enquire on WhatsApp
            </WhatsAppButton>
            <Link
              href="/collections"
              className="inline-flex items-center justify-center border border-ink px-7 py-4 text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory"
            >
              Browse collections
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/5] bg-stone">
          <Image
            src="/image/brand/hero-home-01.jpg"
            alt="Two gold bangles with a flower pattern on soft pink fabric"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            preload
          />
        </div>
      </Container>
    </section>
  );
}