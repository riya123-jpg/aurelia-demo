import { getAllProducts } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { buildProductEnquiryLink } from "@/lib/whatsapp";

export default function Home() {
  const products = getAllProducts();

  return (
    <main style={{ padding: 24 }}>
      <h1>Aurelia (test page)</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} — {formatPrice(product.price)} —{" "}
            <a href={buildProductEnquiryLink(product.name)}>Enquire</a>
          </li>
        ))}
      </ul>
    </main>
  );
}