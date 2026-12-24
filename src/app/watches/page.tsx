import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { Container } from "@/components/layouts/Container";
import { CollectionFilters } from "@/components/products/CollectionFilters";
import { PaginatedWatchGrid } from "@/components/products/PaginatedWatchGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  matchesTone,
  parseSort,
  parseTone,
  sortProducts,
  type ToneKey,
} from "@/lib/collections";
import { getProductsByCategory } from "@/lib/products";
import { buildWhatsAppLink, isWhatsAppConfigured } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Watches",
  description:
    "Explore Aurelia gold-tone bracelet watches featuring square, octagonal and round dials on articulated link straps.",
};

type WatchesPageProps = {
  searchParams: Promise<{
    sort?: string | string[];
    tone?: string | string[];
  }>;
};

const silhouetteHighlights = [
  {
    title: "Square Roman dial",
    detail:
      "Bevelled square case framing a textured cream Roman-numeral dial with articulated domed links and a fold-over clasp.",
  },
  {
    title: "Octagonal facet case",
    detail:
      "Clean corner geometry framing a champagne dial with raised numerals and a five-row gold-tone link bracelet.",
  },
  {
    title: "Round sunburst dial",
    detail:
      "Circular proportion with a brushed radial face, slim baton indices, quartz movement and three-link bracelet.",
  },
];

export default async function WatchesPage({ searchParams }: WatchesPageProps) {
  const { sort: sortParam, tone: toneParam } = await searchParams;
  const sort = parseSort(sortParam);
  const rawTone = parseTone(toneParam);

  const allWatches = getProductsByCategory("watches");
  const availableTones: ToneKey[] = [
    ...(allWatches.some((p) => matchesTone(p, "gold")) ? (["gold"] as const) : []),
    ...(allWatches.some((p) => matchesTone(p, "silver")) ? (["silver"] as const) : []),
  ];
  const tone: ToneKey =
    rawTone === "all" || availableTones.includes(rawTone) ? rawTone : "all";

  const filtered = allWatches.filter((product) => matchesTone(product, tone));
  const watches = sortProducts(filtered, sort);

  const whatsappHref = buildWhatsAppLink(
    "Hello Aurelia, I would like to ask about your bracelet watches.",
  );

  return (
    <>
      <section className="border-b border-line bg-cream/40 py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Collections", href: "/collections" },
              { label: "Watches" },
            ]}
          />

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.2em] text-brass">
                Timepieces
              </p>
              <h1 className="mt-4 font-serif text-4xl leading-[1.06] md:text-6xl">
                Time, in its most considered form.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                Compact square, octagonal and round silhouettes finished in warm
                gold tones. Uncluttered dials paired with articulated link
                bracelets sized to sit lightly alongside rings and chains.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {isWhatsAppConfigured ? (
                  <WhatsAppButton href={whatsappHref} size="compact">
                    Ask about watches
                  </WhatsAppButton>
                ) : (
                  <Link
                    href="/contact?category=Watches"
                    className="inline-flex items-center justify-center bg-ink px-6 py-4 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brass"
                  >
                    Enquire about watches
                  </Link>
                )}
                <a
                  href="#watch-collection"
                  className="inline-flex items-center justify-center border border-ink px-6 py-4 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                >
                  Browse all watches
                </a>
              </div>
            </div>

            <Link
              href="/products/square-bracelet-watch"
              className="group relative block aspect-[4/3] w-full overflow-hidden border border-line/70 bg-stone transition-colors duration-300 [@media(hover:hover)]:hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass lg:col-span-6"
              aria-label="Inspect Square Bracelet Watch (AU-012)"
            >
              <Image
                src="/images/watches-hero-v1.webp"
                alt="Square Bracelet Watch featuring radial Roman-numeral cream dial and articulated gold-tone bracelet links"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-center"
                preload
              />
            </Link>
          </div>
        </Container>
      </section>

      <section
        id="watch-collection"
        className="scroll-mt-20 py-10 md:py-14"
        aria-labelledby="watch-collection-heading"
      >
        <Container>
          <SectionHeading
            id="watch-collection-heading"
            eyebrow="Current edit"
            title="All watches"
            description="Compare case shapes and link bracelets side by side. Open any timepiece to inspect its listed dial finish and reference."
          />

          <CollectionFilters
            category="watches"
            type={null}
            tone={tone}
            sort={sort}
            count={watches.length}
            basePath="/watches"
            hideCategoryNav
            availableTones={availableTones}
          />

          <PaginatedWatchGrid
            key={`${tone}-${sort}`}
            products={watches}
            resetHref="/watches"
          />
        </Container>
      </section>

      <section
        className="border-t border-line bg-stone py-14 md:py-20"
        aria-labelledby="watches-editorial-heading"
      >
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Link
            href="/products/round-sunburst-watch"
            className="group relative block aspect-[4/5] w-full overflow-hidden border border-line/70 bg-ivory transition-colors duration-300 [@media(hover:hover)]:hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass lg:col-span-5"
            aria-label="Inspect Round Sunburst Watch (AU-016)"
          >
            <Image
              src="/images/watches-design-notes-v2.webp"
              alt="Macro detail of the Round Sunburst Watch showing its brushed radial dial, slim baton indices, quartz signature and three-link bracelet"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-center"
            />
          </Link>

          <div className="min-w-0 lg:col-span-7">
            <SectionHeading
              id="watches-editorial-heading"
              eyebrow="Design notes"
              title="Compact cases made to pair with jewellery"
              description="Each watch pairs clear dial markers with an articulated link bracelet so it wears neatly alone or alongside rings and necklines."
            />

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {silhouetteHighlights.map((item) => (
                <div key={item.title} className="border-t border-ink/80 pt-4">
                  <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted md:text-[0.9375rem]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              <Link
                href="/collections/jewellery"
                className="inline-flex items-center gap-2 border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-brass hover:text-brass"
              >
                <span>Pair with jewellery</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-line pb-1 text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:border-ink hover:text-ink"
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
