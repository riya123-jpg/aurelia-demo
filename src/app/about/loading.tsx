import { Container } from "@/components/layouts/Container";

export default function AboutLoading() {
  return (
    <section className="border-b border-line py-10 md:py-16">
      <Container>
        <div className="h-4 w-36 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-6">
            <div className="h-3.5 w-28 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="h-14 w-4/5 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-full max-w-md bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="aspect-[4/5] w-full border border-line/70 bg-cream/75 motion-safe:animate-pulse motion-reduce:animate-none lg:col-span-6" />
        </div>
      </Container>
    </section>
  );
}
