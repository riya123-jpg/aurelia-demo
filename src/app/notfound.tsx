import Link from "next/link";
import { Container } from "@/components/layouts/Container";

export default function NotFound() {
  return (
    <Container className="py-24 md:py-40">
      <p className="text-xs uppercase tracking-[0.2em] text-brass">404</p>
      <h1 className="mt-4 font-serif text-4xl md:text-6xl">Page not found</h1>
      <p className="mt-6 max-w-md text-muted">
        The page you are looking for may have moved, or the address may be
        wrong.
      </p>
      <Link
        href="/collections"
        className="mt-10 inline-block border border-ink px-6 py-3 text-xs uppercase tracking-widest transition-colors hover:bg-ink hover:text-ivory"
      >
        Browse collections
      </Link>
    </Container>
  );
}