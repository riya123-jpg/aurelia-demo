"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavLink } from "@/data/site";

type MobileMenuProps = {
  links: NavLink[];
  whatsappHref: string;
};

export function MobileMenu({ links, whatsappHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 p-2"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-line bg-ivory"
        >
          <ul className="px-6 py-4">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line last:border-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-serif text-2xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-4 pb-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-ink py-3 text-center text-sm uppercase tracking-widest text-ivory"
              >
                Enquire on WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}