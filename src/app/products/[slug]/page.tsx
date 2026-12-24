import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { Container } from "@/components/layouts/Container";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductGrid } from "@/components/products/ProductGrid";
import { StickyMobileEnquiry } from "@/components/products/StickyMobileEnquiry";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { formatPrice } from "@/lib/format";
import {
  getAllCatalogProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import { buildProductEnquiryLink, isWhatsAppConfigured } from "@/lib/whatsapp";
import type { Subcategory } from "@/types/product";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

const enquiryCategoryBySubcategory: Record<Subcategory, string> = {
  rings: "Rings",
  necklaces: "Necklaces",
  earrings: "Sizing & availability",
  bracelets: "Sizing & availability",
  watches: "Watches",
};

export function generateStaticParams() {
  return getAllCatalogProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const primaryImage = product.images[0];

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Aurelia`,
      description: product.shortDescription,
      images: primaryImage
        ? [{ url: primaryImage.src, alt: primaryImage.alt }]
        : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const referenceCode = `AU-${product.id.padStart(3, "0")}`;
  const categoryHref =
    product.category === "watches"
      ? "/watches"
      : `/collections/${product.category}`;
  const categoryLabel =
    product.category === "watches" ? "Watches" : "Jewellery";
  const subcategoryLabel =
    product.subcategory.charAt(0).toUpperCase() + product.subcategory.slice(1);
  const subcategoryHref =
    product.category === "watches"
      ? "/watches"
      : `/collections/jewellery?type=${product.subcategory}`;

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Collections", href: "/collections" },
    { label: categoryLabel, href: categoryHref },
    ...(product.category !== "watches"
      ? [{ label: subcategoryLabel, href: subcategoryHref }]
      : []),
    { label: product.name },
  ];

  const whatsappHref = buildProductEnquiryLink(product.name, product.id);
  const contactParams = new URLSearchParams({
    product: `${product.name} (${referenceCode})`,
    category: enquiryCategoryBySubcategory[product.subcategory],
  });
  const contactFormHref = `/contact?${contactParams.toString()}`;

  const hasSizingSpec = product.specifications.some(
    (spec) => spec.label.toLowerCase() === "sizing",
  );
  const priceLabel = formatPrice(product.price);

  return (
    <>
      <Container className="pt-8 pb-20 md:py-14">
        <Breadcrumb items={breadcrumbItems} />

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs uppercase tracking-[0.2em] text-brass">
                {product.category === "watches"
                  ? "Watches · Timepiece"
                  : `${categoryLabel} · ${product.subcategory}`}
              </p>
              <p className="text-[13px] tracking-wider text-muted tabular-nums">
                {referenceCode}
              </p>
            </div>

            <h1 className="mt-3 font-serif text-4xl leading-[1.06] text-ink md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 font-serif text-2xl tabular-nums text-ink md:text-3xl">
              {formatPrice(product.price)}
            </p>

            <div className="mt-5 border-y border-line py-5">
              <p className="text-base font-medium leading-relaxed text-ink">
                {product.shortDescription}
              </p>

              <p className="mt-2.5 text-base leading-7 text-muted">
                {product.description}
              </p>
            </div>

            <div id="product-primary-cta" className="mt-8 flex flex-col gap-3 sm:flex-row">
              {isWhatsAppConfigured ? (
                <>
                  <WhatsAppButton href={whatsappHref} className="sm:flex-1">
                    Enquire on WhatsApp
                  </WhatsAppButton>
                  <Link
                    href={contactFormHref}
                    className="inline-flex items-center justify-center border border-ink px-6 py-4 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                  >
                    Enquiry form
                  </Link>
                </>
              ) : (
                <Link
                  href={contactFormHref}
                  className="inline-flex items-center justify-center bg-ink px-7 py-4 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-brass sm:flex-1"
                >
                  Enquire about this piece
                </Link>
              )}
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              Personal enquiry only—ask directly on WhatsApp for measurements,
              sizing or product-specific details.
            </p>

            <section
              aria-labelledby="details-heading"
              className="mt-10 border-t border-line pt-6"
            >
              <h2
                id="details-heading"
                className="text-xs uppercase tracking-[0.2em] text-muted"
              >
                Piece details
              </h2>
              <dl className="mt-4 divide-y divide-line border-y border-line text-[0.9375rem]">
                <div className="grid grid-cols-3 gap-4 py-3.5">
                  <dt className="text-muted">Material</dt>
                  <dd className="col-span-2 text-ink">{product.material}</dd>
                </div>
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-3 gap-4 py-3.5"
                  >
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="col-span-2 text-ink">{spec.value}</dd>
                  </div>
                ))}
                {!hasSizingSpec && (
                  <div className="grid grid-cols-3 gap-4 py-3.5">
                    <dt className="text-muted">Measurements</dt>
                    <dd className="col-span-2 text-ink">
                      Please enquire for product-specific details
                    </dd>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-4 py-3.5">
                  <dt className="text-muted">Reference</dt>
                  <dd className="col-span-2 text-ink">{referenceCode}</dd>
                </div>
              </dl>
            </section>

            {product.subcategory === "rings" && (
              <section
                aria-labelledby="sizing-heading"
                className="mt-8 border-t border-line pt-6"
              >
                <h2
                  id="sizing-heading"
                  className="text-xs uppercase tracking-[0.2em] text-brass"
                >
                  Ring sizing guidance
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                  Measure the inside diameter of an existing comfortable ring in
                  millimetres, or wrap a thin paper strip around the base of your
                  finger and measure its flat length in mm. Share that measurement
                  with us on WhatsApp so we can advise on fit.
                </p>
              </section>
            )}

            <section
              aria-labelledby="care-heading"
              className="mt-8 border-t border-line pt-6"
            >
              <h2
                id="care-heading"
                className="text-xs uppercase tracking-[0.2em] text-muted"
              >
                Product care
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                Wipe gently with a soft, dry cloth after wear and store separately
                away from moisture or direct perfume contact. Please enquire for
                additional piece measurements or specifications.
              </p>
            </section>

            <div className="mt-8">
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Back to {categoryLabel.toLowerCase()}</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section
          className="border-t border-line bg-cream/35 py-14 md:py-20"
          aria-labelledby="related-heading"
        >
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                id="related-heading"
                eyebrow="Related pieces"
                title="Continue exploring"
              />
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 self-start border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-brass hover:text-brass md:self-auto"
              >
                <span>Browse all collections</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10">
              <ProductGrid products={related} columns="four" />
            </div>
          </Container>
        </section>
      )}

      <EnquiryCta />

      <StickyMobileEnquiry
        productName={product.name}
        priceLabel={priceLabel}
        whatsappHref={whatsappHref}
        isWhatsAppConfigured={isWhatsAppConfigured}
        contactFormHref={contactFormHref}
        targetId="product-primary-cta"
      />
    </>
  );
}
