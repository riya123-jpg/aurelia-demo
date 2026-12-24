import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";
import { buildWhatsAppLink, isWhatsAppConfigured } from "@/lib/whatsapp";
import { Container } from "./Container";
import { HeaderNav } from "./HeaderNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Aurelia, I would like to know more about your collections.",
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur-sm">
      <Container className="flex h-14 items-center justify-between gap-4 md:h-16">
        <Link
          href="/"
          className="font-serif text-xl uppercase tracking-[0.28em] text-ink transition-colors hover:text-brass md:text-[1.375rem]"
        >
          {siteConfig.name}
        </Link>

        <HeaderNav links={navLinks} />

        <div className="flex items-center gap-3">
          {isWhatsAppConfigured ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden border border-ink px-5 py-2.5 text-[13px] uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-ivory lg:inline-block"
            >
              Enquire
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="hidden border border-ink px-5 py-2.5 text-[13px] uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-ivory lg:inline-block"
            >
              Enquire
            </Link>
          )}

          <MobileMenu
            links={navLinks}
            whatsappHref={whatsappHref}
            isWhatsAppConfigured={isWhatsAppConfigured}
          />
        </div>
      </Container>
    </header>
  );
}
