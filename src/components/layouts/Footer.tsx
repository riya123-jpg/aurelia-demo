import Link from "next/link";
import { siteConfig } from "@/data/site";
import { buildWhatsAppLink, isWhatsAppConfigured } from "@/lib/whatsapp";
import { Container } from "./Container";

const exploreLinks = [
  { label: "Collections", href: "/collections" },
  { label: "Jewellery", href: "/collections/jewellery" },
  { label: "Watches", href: "/watches" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const collectionLinks = [
  { label: "Rings", href: "/collections/jewellery?type=rings" },
  { label: "Necklaces", href: "/collections/jewellery?type=necklaces" },
  { label: "Gold-Tone Edit", href: "/collections/jewellery?tone=gold" },
  { label: "Silver-Tone Edit", href: "/collections/jewellery?tone=silver" },
  { label: "Bracelet Watches", href: "/watches" },
];

export function Footer() {
  const whatsappHref = buildWhatsAppLink("Hello Aurelia, I have a question.");

  return (
    <footer className="border-t border-line bg-stone">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-14">
        <div className="lg:col-span-4">
          <Link
            href="/"
            className="inline-block font-serif text-2xl uppercase tracking-[0.26em] text-ink transition-colors hover:text-brass"
          >
            {siteConfig.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Bracelet watches, rings and necklaces finished primarily in warm
            gold tones, alongside organic pearl and select silver-tone accents.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-brass">
            Personal enquiries via WhatsApp
          </p>
        </div>

        <nav aria-label="Explore" className="lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-ink/90 transition-colors hover:text-brass"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Collections" className="lg:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            Collections
          </p>
          <ul className="mt-4 space-y-2.5">
            {collectionLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-ink/90 transition-colors hover:text-brass"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            Contact &amp; Enquiries
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {isWhatsAppConfigured ? (
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brass underline underline-offset-4 transition-colors hover:text-ink"
                >
                  Message on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ) : null}
            <li>
              <Link
                href="/contact"
                className="text-ink/90 transition-colors hover:text-brass"
              >
                Enquiry form
              </Link>
            </li>
            <li>
              <Link
                href="/#how-it-works"
                className="text-ink/90 transition-colors hover:text-brass"
              >
                How enquiries work
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-5 text-[13px] leading-relaxed text-muted md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <p>
            Aurelia is a fictional brand demonstration; physical store address,
            direct email and social links are omitted.
          </p>
        </Container>
      </div>
    </footer>
  );
}
