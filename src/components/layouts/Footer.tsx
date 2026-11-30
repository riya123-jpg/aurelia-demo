import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "./Container";

export function Footer() {
  const { contact } = siteConfig;
  const whatsappHref = buildWhatsAppLink(
    "Hello Aurelia, I have a question.",
  );

  return (
    <footer className="mt-24 border-t border-line bg-stone">
      <Container className="grid gap-12 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl uppercase tracking-[0.25em]">
            {siteConfig.name}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Jewellery and watches, made with care. Ask us about any piece and
            we will reply on WhatsApp.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-widest text-muted">Explore</p>
          <ul className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm hover:text-brass">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs uppercase tracking-widest text-muted">Visit</p>
          <address className="mt-4 space-y-1 text-sm not-italic">
            {contact.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="pt-2 text-muted">{contact.hours}</p>
            <p className="pt-2">
              <a href={`mailto:${contact.email}`} className="hover:text-brass">
                {contact.email}
              </a>
            </p>
            <p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brass underline underline-offset-4"
              >
                Message on WhatsApp
              </a>
            </p>
          </address>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-muted md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Aurelia is a fictional brand created for a website demo.</p>
        </Container>
      </div>
    </footer>
  );
}