import { Container } from "@/components/layouts/Container";

export function BrandIntro() {
  return (
    <section
      className="border-b border-line bg-warm-white py-12 md:py-16"
      aria-label="Brand introduction"
    >
      <Container className="grid gap-4 md:grid-cols-12 md:items-baseline md:gap-10">
        <p className="text-xs uppercase tracking-[0.2em] text-brass md:col-span-4">
          Quiet elegance · Daily wear
        </p>
        <p className="font-serif text-[1.4375rem] leading-[1.36] text-ink md:col-span-8 md:text-[1.8125rem]">
          Bracelet watches, sculptural rings, pearl strands and slim-profile
          chains—shaped primarily in warm gold tones alongside pearl and
          silver-tone accents to wear from morning to evening.
        </p>
      </Container>
    </section>
  );
}
