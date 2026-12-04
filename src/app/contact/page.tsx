import type { Metadata } from "next";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Container } from "@/components/layouts/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/data/site";
import { getAllProducts } from "@/lib/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Message Aurelia on WhatsApp or write an enquiry about any piece.",
};

export default function ContactPage() {
  const { contact } = siteConfig;
  const pieces = getAllProducts().map((product) => product.name);
  const whatsappHref = buildWhatsAppLink("Hello Aurelia, I have a question.");

  return (
    <Container className="py-12 md:py-20">
      <header className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.2em] text-brass">
          Contact
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl">Ask us anything</h1>
        <p className="mt-6 text-pretty text-muted">
          The quickest way to reach us is WhatsApp. You can also write your
          question below and we will prepare the message for you.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <WhatsAppButton href={whatsappHref}>Message on WhatsApp</WhatsAppButton>

          <h2 className="mt-12 text-xs uppercase tracking-widest text-muted">
            Details
          </h2>
          <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
            <div className="grid grid-cols-3 gap-4 py-3">
              <dt className="text-muted">Address</dt>
              <dd className="col-span-2">{contact.address.join(", ")}</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-3">
              <dt className="text-muted">Hours</dt>
              <dd className="col-span-2">{contact.hours}</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-3">
              <dt className="text-muted">Email</dt>
              <dd className="col-span-2">
                <a href={`mailto:${contact.email}`} className="hover:text-brass">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-3">
              <dt className="text-muted">Phone</dt>
              <dd className="col-span-2">{contact.phone}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted">
            Aurelia is a fictional brand. The address, phone number and email
            on this page are demo details.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-3xl">Send an enquiry</h2>
          <div className="mt-6">
            <EnquiryForm pieces={pieces} />
          </div>
        </div>
      </div>
    </Container>
  );
}