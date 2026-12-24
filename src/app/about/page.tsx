import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { Container } from "@/components/layouts/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the design philosophy behind Aurelia—a curated jewellery and watches showcase built around quiet proportions and direct personal enquiries.",
};

const philosophyPoints = [
  {
    title: "Balanced scale",
    text: "Slim bracelet watches, smooth bands and simple clasps proportioned to sit comfortably alongside daily attire.",
  },
  {
    title: "Clean structure",
    text: "Clear dials, balanced prongs and uncluttered silhouettes shaped around form rather than excess ornament.",
  },
  {
    title: "Versatile tones",
    text: "Warm gold-tone designs complemented by pearl strands and select silver-tone accents that layer easily or stand alone.",
  },
  {
    title: "Curated range",
    text: "A focused selection of rings, necklaces, pearl strands and compact watches rather than an overwhelming catalogue.",
  },
];

const valuesPoints = [
  {
    title: "Clear product information",
    text: "Listings describe metal finish, stone setting and dial or chain style clearly.",
  },
  {
    title: "Transparent presentation",
    text: "Material finishes are described plainly by visual tone and construction.",
  },
  {
    title: "Personal enquiries",
    text: "Questions open directly in WhatsApp rather than an automated checkout.",
  },
  {
    title: "Helpful guidance",
    text: "Ask about sizing, fit or availability before making any decision.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line py-10 md:py-16">
        <Container>
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Our Story" }]}
          />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.2em] text-brass">
                Our story
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-[1.06] text-ink md:text-6xl">
                Designed with quiet proportion.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted">
                Aurelia shapes a concise collection of watches and jewellery
                around restraint, natural light and wearable scale—bringing
                together smooth bands, pearl strands, delicate pendants and
                compact bracelet watches.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/collections/jewellery"
                  className="inline-flex items-center justify-center bg-ink px-6 py-4 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brass"
                >
                  Explore jewellery
                </Link>
                <Link
                  href="/watches"
                  className="inline-flex items-center justify-center border border-ink px-6 py-4 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                >
                  Explore watches
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden border border-line/70 bg-stone lg:col-span-6">
              <Image
                src="/images/about-hero-v3.webp"
                alt="Gold-tone sculptural oval pendant suspended on a flat herringbone chain over sunlit beige travertine stone"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                preload
              />
            </div>
          </div>
        </Container>
      </section>

      <section
        className="border-b border-line bg-cream/45 py-14 md:py-20"
        aria-labelledby="philosophy-heading"
      >
        <Container>
          <SectionHeading
            id="philosophy-heading"
            eyebrow="Design philosophy"
            title="Clarity before ornamentation"
            description="Each piece is chosen to sit comfortably beside what you already wear—whether a single ring on its own or a slim watch paired with delicate links."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {philosophyPoints.map((point, index) => (
              <div key={point.title} className="border-t border-ink pt-5">
                <p className="font-serif text-2xl lining-nums tabular-nums text-brass">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-ink">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted md:text-base">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="border-b border-line py-14 md:py-20"
        aria-labelledby="inspiration-heading"
      >
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[5/4] overflow-hidden border border-line/70 bg-stone lg:col-span-6">
            <Image
              src="/images/about-values-v2.webp"
              alt="Three sculpted gold-tone crystal rings resting across warm champagne satin folds"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              id="inspiration-heading"
              eyebrow="What matters to Aurelia"
              title="Honest details and personal conversations"
            />
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {valuesPoints.map((item) => (
                <div key={item.title} className="border-t border-line pt-4">
                  <dt className="font-serif text-xl text-ink">{item.title}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
                    {item.text}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-6">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-brass hover:text-brass"
              >
                <span>Browse collections</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/watches"
                className="inline-flex items-center gap-2 border-b border-line pb-1 text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:border-ink hover:text-ink"
              >
                <span>View watches</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <EnquiryCta />
    </>
  );
}
