import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Container } from "@/components/layouts/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildWhatsAppLink, isWhatsAppConfigured } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aurelia on WhatsApp or prepare a personal enquiry about watches, jewellery, sizing or availability.",
};

const contactImage = {
  src: "/images/contact-editorial-v3.webp",
  alt: "Two fluted gold-tone band rings presented inside a cream velvet and leather jewellery box",
};

const faqs = [
  {
    question: "How do I enquire about a product?",
    answer:
      "Open any piece to view its details and tap Enquire on WhatsApp—your message opens with the piece name and reference code already filled in. You can also use the form on this page to prepare a message for WhatsApp.",
  },
  {
    question: "Can I ask about sizing?",
    answer:
      "Yes. Ring sizes and bracelet watch fit can be discussed directly on WhatsApp or noted in your message on the enquiry form before making a decision.",
  },
  {
    question: "How can I check availability?",
    answer:
      "Because Aurelia is an enquiry-led storefront rather than an automated cart, questions about current availability, details or Price on enquiry pieces are answered one to one via WhatsApp.",
  },
];

type ContactPageProps = {
  searchParams: Promise<{
    category?: string | string[];
    product?: string | string[];
  }>;
};

function firstString(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function EnquiriesUnavailable() {
  return (
    <div className="border border-line bg-cream/30 p-6 md:p-8">
      <h3 className="font-serif text-2xl">
        Enquiries are temporarily unavailable
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Our enquiry channel is being set up. Please check back soon.
      </p>
      {process.env.NODE_ENV === "development" && (
        <p className="mt-4 text-xs text-muted">
          Developer note: configure NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local.
        </p>
      )}
    </div>
  );
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialCategory = firstString(params.category);
  const initialProduct = firstString(params.product);

  const whatsappHref = buildWhatsAppLink(
    initialProduct
      ? `Hello Aurelia, I would like to know more about the ${initialProduct}.`
      : "Hello Aurelia, I would like to know more about your collection.",
  );

  return (
    <Container className="py-10 md:py-16">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <header className="mt-6 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-brass">
          Get in touch
        </p>

        <h1 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
          We&apos;re here to help.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-muted">
          Questions about a ring size, dial finish or piece availability? Reach
          out directly below.
        </p>
      </header>

      <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Contact options */}
        <div>
          {isWhatsAppConfigured && (
            <div>
              <WhatsAppButton href={whatsappHref}>
                Message on WhatsApp
              </WhatsAppButton>

              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                Opens WhatsApp in a new tab. Your message is sent only when you
                send it in WhatsApp.
              </p>
            </div>
          )}

          <section
            aria-labelledby="contact-details-heading"
            className={`${isWhatsAppConfigured ? "mt-10 border-t border-line pt-6" : ""}`}
          >
            <h2
              id="contact-details-heading"
              className="text-xs uppercase tracking-[0.16em] text-muted"
            >
              How enquiries work
            </h2>

            <p className="mt-4 max-w-md text-[0.9375rem] leading-7 text-muted">
              For product questions, availability and sizing enquiries, WhatsApp
              is our direct enquiry channel. Submitting the form prepares your
              enquiry text and opens WhatsApp—your message is sent only when you
              send it in WhatsApp.
            </p>
          </section>

          <div className="relative mt-10 aspect-[5/4] overflow-hidden border border-line/70 bg-stone">
            <Image
              src={contactImage.src}
              alt={contactImage.alt}
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Enquiry form */}
        <div id="enquiry-form" className="scroll-mt-24">
          <div className="border-b border-line pb-5">
            <h2 className="font-serif text-3xl md:text-4xl">
              Enquiry form
            </h2>

            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              Tell us which piece you are asking about and continue directly on
              WhatsApp.
            </p>
          </div>

          <div className="mt-7">
            {isWhatsAppConfigured ? (
              <EnquiryForm
                initialCategory={initialCategory}
                initialProduct={initialProduct}
              />
            ) : (
              <EnquiriesUnavailable />
            )}
          </div>
        </div>
      </div>

      {/* FAQ section */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="mt-16 scroll-mt-24 border-t border-line pt-14 md:mt-20 md:pt-16"
      >
        <SectionHeading
          id="faq-heading"
          eyebrow="Questions"
          title="Frequently asked"
        />

        <dl className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {faqs.map((item) => (
            <div key={item.question} className="border-t border-ink pt-5">
              <dt className="font-serif text-2xl text-ink">{item.question}</dt>
              <dd className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </Container>
  );
}
