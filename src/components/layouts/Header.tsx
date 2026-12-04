import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Aurelia, I'd like to know more about your collections.",
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory">
      <Container className="flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="font-serif text-2xl uppercase tracking-[0.25em]"
        >
          {siteConfig.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm tracking-wide text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden border border-ink px-5 py-2 text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory md:inline-block"
        >
          Enquire
        </a>

        <MobileMenu links={navLinks} whatsappHref={whatsappHref} />
      </Container>
    </header>
  );
}