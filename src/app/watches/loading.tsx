import { Container } from "@/components/layouts/Container";

export default function WatchesLoading() {
  return (
    <>
      <section className="border-b border-line bg-cream/40 py-10 md:py-14">
        <Container>
          <div className="h-4 w-44 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="mt-7 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <div className="h-3.5 w-24 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-14 w-3/4 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-4 w-full max-w-md bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="aspect-[4/3] w-full border border-line/70 bg-cream/70 motion-safe:animate-pulse motion-reduce:animate-none lg:col-span-6" />
          </div>
        </Container>
      </section>

      <Container className="py-10 md:py-14">
        <div className="mt-8 grid grid-cols-1 gap-y-10 min-[380px]:grid-cols-2 min-[380px]:gap-x-4 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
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
