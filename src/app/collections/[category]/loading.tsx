import { Container } from "@/components/layouts/Container";

export default function CategoryLoading() {
  return (
    <>
      <section className="border-b border-line bg-cream/35 py-7 md:py-10">
        <Container>
          <div className="h-4 w-44 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="mt-5 max-w-2xl space-y-3">
            <div className="h-3.5 w-24 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="h-12 w-56 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-full max-w-lg bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
          </div>
        </Container>
      </section>

      <Container className="pt-4 pb-10 md:pt-5 md:pb-14">
        <div className="mt-3 border-y border-line py-4">
          <div className="h-5 w-72 bg-cream/80 motion-safe:animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-y-10 min-[380px]:grid-cols-2 min-[380px]:gap-x-4 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="space-y-4">
              <div className="aspect-[4/5] border border-line/70 bg-cream/70 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="space-y-2 border-b border-line pb-3.5">
                <div className="h-3.5 w-24 bg-stone/75 motion-safe:animate-pulse motion-reduce:animate-none" />
                <div className="h-6 w-40 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
                <div className="h-4 w-16 bg-stone/75 motion-safe:animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
