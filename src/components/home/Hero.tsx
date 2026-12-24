import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layouts/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const HERO_CAMPAIGN_IMAGE = {
  src: "/images/hero-campaign-v7.webp",
  alt: "Sculptural gold-tone pendant necklace draped across sunlit champagne satin in warm directional light",
};

const HERO_TIMEPIECE_INSET = {
  src: "/images/products/octagon-watch-detail.webp",
  alt: "Close-up of the Octagon Bracelet Watch champagne dial and five-row gold-tone link bracelet",
};

const heroPillars = [
  { code: "01", label: "Watches", href: "/watches" },
  { code: "02", label: "Rings", href: "/collections/jewellery?type=rings" },
  { code: "03", label: "Necklaces", href: "/collections/jewellery?type=necklaces" },
];

export function Hero() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Aurelia, I would like to ask about sizing or availability.",
  );

  return (
    <section className="border-b border-line">
      <Container className="grid items-center gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-12 xl:py-16">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.2em] text-brass">
            Jewellery &amp; Watches
          </p>
          <h1 className="mt-4 text-balance font-serif text-[2.625rem] leading-[1.03] tracking-[-0.015em] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]">
            Small pieces, worn every day.
          </h1>
          <div className="mt-6 h-px w-12 bg-brass/75" aria-hidden="true" />
          <p className="mt-6 max-w-[430px] text-pretty text-base leading-[1.68] text-muted md:text-[1.0625rem]">
            Watches and jewellery predominantly in warm gold tones, paired with
            natural pearls and a silver-tone solitaire option—presented with
            material details for personal enquiry.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <Link
              href="/collections"
              className="inline-flex items-center justify-center whitespace-nowrap bg-ink px-6 py-4 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brass"
            >
              Explore the collection
            </Link>
            <WhatsAppButton
              href={whatsappHref}
              variant="outline"
              size="compact"
              className="whitespace-nowrap"
            >
              Enquire on WhatsApp
            </WhatsAppButton>
          </div>

          <ul
            aria-label="Core categories"
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-[13px] text-muted"
          >
            {heroPillars.map((pillar) => (
              <li key={pillar.href}>
                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                >
                  <span className="font-serif text-sm lining-nums tabular-nums text-brass">
                    {pillar.code}
                  </span>
                  <span className="uppercase tracking-[0.14em]">
                    {pillar.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-12 items-end gap-3.5 sm:gap-5">
            <div className="col-span-8">
              <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-stone">
                <Image
                  src={HERO_CAMPAIGN_IMAGE.src}
                  alt={HERO_CAMPAIGN_IMAGE.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 66vw"
                  className="object-cover object-center"
                  preload
                />
              </div>
            </div>

            <div className="col-span-4 pb-3 sm:pb-6">
              <Link href="/products/octagon-bracelet-watch" className="group block">
                <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-stone">
                  <Image
                    src={HERO_TIMEPIECE_INSET.src}
                    alt={HERO_TIMEPIECE_INSET.alt}
                    fill
                    sizes="(min-width: 1024px) 18vw, 32vw"
                    className="object-cover object-center"
                    preload
                  />
                </div>
                <div className="mt-3 border-b border-line pb-2 transition-colors duration-300 [@media(hover:hover)]:group-hover:border-brass">
                  <p className="text-xs uppercase tracking-[0.16em] text-brass">
                    Timepieces
                  </p>
                  <p className="mt-0.5 font-serif text-base leading-snug text-ink transition-colors duration-300 [@media(hover:hover)]:group-hover:text-brass sm:text-lg">
                    Octagon Bracelet Watch
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
