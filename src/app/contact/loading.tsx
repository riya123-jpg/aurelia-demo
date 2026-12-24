import { Container } from "@/components/layouts/Container";

export default function ContactLoading() {
  return (
    <Container className="py-10 md:py-16">
      <div className="h-4 w-32 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
      <div className="mt-6 max-w-2xl space-y-4">
        <div className="h-3.5 w-28 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
        <div className="h-14 w-2/3 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
      </div>
      <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="aspect-[5/4] w-full border border-line/70 bg-cream/75 motion-safe:animate-pulse motion-reduce:animate-none" />
        <div className="space-y-5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-2">
              <div className="h-4 w-28 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-12 w-full border border-line bg-cream/60 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
