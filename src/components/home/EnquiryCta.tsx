import Link from "next/link";
import { Container } from "@/components/layouts/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildWhatsAppLink, isWhatsAppConfigured } from "@/lib/whatsapp";

export function EnquiryCta() {
  const whatsappHref = buildWhatsAppLink("Hello Aurelia, I have a question.");

  return (
    <section
      className="bg-ink py-16 text-ivory md:py-22"
      aria-labelledby="cta-heading"
    >
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-lg">
          <h2 id="cta-heading" className="font-serif text-3xl leading-[1.08] md:text-[2.75rem]">
            Ask about any piece.
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-ivory/80">
            Sizing, availability or a question about a design. Message us on
            WhatsApp, or write it out and we will prepare the message for you.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {isWhatsAppConfigured ? (
            <>
              <WhatsAppButton
                href={whatsappHref}
                variant="inverse"
                className="whitespace-nowrap focus-visible:outline-gold"
              >
                Message on WhatsApp
              </WhatsAppButton>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:bg-ivory/10 focus-visible:outline-gold"
              >
                Write a message
              </Link>
            </>
          ) : (
            <WhatsAppButton
              href="/contact"
              variant="inverse"
              className="whitespace-nowrap focus-visible:outline-gold"
            >
              Write a message
            </WhatsAppButton>
          )}
        </div>
      </Container>
    </section>
  );
}
