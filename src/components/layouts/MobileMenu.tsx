"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavLink } from "@/data/site";
import { isNavActive } from "./HeaderNav";

type MobileMenuProps = {
  links: NavLink[];
  whatsappHref: string;
  isWhatsAppConfigured: boolean;
};

export function MobileMenu({
  links,
  whatsappHref,
  isWhatsAppConfigured,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-brass"
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-x-0 top-full h-screen bg-ink/25"
          />
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-3.5rem)] overflow-y-auto border-b border-line bg-ivory"
          >
            <ul className="px-5 py-4 sm:px-6">
              {links.map((link) => {
                const active = isNavActive(pathname, link.href);

                return (
                  <li
                    key={link.href}
                    className="border-b border-line last:border-0"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between py-4 font-serif text-2xl transition-colors ${
                        active ? "text-brass" : "text-ink hover:text-brass"
                      }`}
                    >
                      <span>{link.label}</span>
                      {active && (
                        <span className="text-xs font-sans uppercase tracking-[0.18em] text-brass">
                          Current
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
              <li className="pb-2 pt-5">
                {isWhatsAppConfigured ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="block bg-ink py-3.5 text-center text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brass"
                  >
                    Enquire on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="block bg-ink py-3.5 text-center text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-brass"
                  >
                    Send an enquiry
                  </Link>
                )}
              </li>
            </ul>
          </nav>
        </>
      )}
    </div>
  );
}
