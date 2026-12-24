export type NavLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Aurelia",
  tagline: "Jewellery & Watches",
  announcement:
    "Curated jewellery & timepieces · Personal enquiries via WhatsApp",
};

export const navLinks: NavLink[] = [
  { label: "Collections", href: "/collections" },
  { label: "Jewellery", href: "/collections/jewellery" },
  { label: "Watches", href: "/watches" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];
