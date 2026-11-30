import { getAllProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { buildProductEnquiryLink } from "@/lib/whatsapp";

export default function Home() {
  const products = getAllProducts();

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-brass">
        Jewellery & Watches
      </p>
      <h1 className="mt-4 font-serif text-5xl text-ink md:text-7xl">Aurelia</h1>
      <p className="mt-6 max-w-md text-muted">
        Design test page. We will replace this with the real home page.
      </p>

      <ul className="mt-16 divide-y divide-line border-y border-line">
        {products.map((product) => (
          <li
            key={product.id}
            className="flex items-baseline justify-between py-5"
          >
            <span className="font-serif text-2xl">{product.name}</span>
            <span className="text-muted">{formatPrice(product.price)}</span>
            <a
              href={buildProductEnquiryLink(product.name)}
              className="text-sm text-brass underline underline-offset-4"
            >
              Enquire
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}