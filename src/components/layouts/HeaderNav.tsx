"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/data/site";

type HeaderNavProps = {
  links: NavLink[];
};

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/collections") return pathname === "/collections";
  if (href === "/watches") {
    return pathname === "/watches" || pathname.startsWith("/collections/watches");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderNav({ links }: HeaderNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-8 xl:gap-10">
        {links.map((link) => {
          const active = isNavActive(pathname, link.href);

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`border-b py-2 text-sm tracking-[0.04em] transition-colors ${
                  active
                    ? "border-brass text-ink"
                    : "border-transparent text-muted hover:border-line hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
