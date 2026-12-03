import { Container } from "@/components/layouts/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function EnquiryCta() {
  const whatsappHref = buildWhatsAppLink("Hello Aurelia, I have a question.");

  return (
    <section className="bg-ink py-16 text-ivory md:py-24" aria-labelledby="cta-heading">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h2 id="cta-heading" className="font-serif text-3xl md:text-5xl">
            Ask about any piece.
          </h2>
          <p className="mt-4 text-ivory/70">
            Sizing, availability or a question about a design. Send us a
            message and we will reply on WhatsApp.
          </p>
        </div>
        <WhatsAppButton href={whatsappHref} variant="inverse">
          Message on WhatsApp
        </WhatsAppButton>
      </Container>
    </section>
  );
}