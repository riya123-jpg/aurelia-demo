export type NavLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Aurelia",
  tagline: "Jewellery & Watches",
  contact: {
    email: "hello@aurelia.example",
    phone: "+91 00000 00000",
    address: ["12 Sample Street", "Demo City, 000000"],
    hours: "Mon to Sat, 10:00 to 19:00",
  },
};

export const navLinks: NavLink[] = [
  { label: "Collections", href: "/collections" },
  { label: "Jewellery", href: "/collections/jewellery" },
  { label: "Watches", href: "/collections/watches" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];