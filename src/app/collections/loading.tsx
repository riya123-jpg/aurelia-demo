import { Container } from "@/components/layouts/Container";

export default function CollectionsLoading() {
  return (
    <>
      <section className="border-b border-line bg-cream/35 pt-6 pb-8 md:pt-8 md:pb-10">
        <Container>
          <div className="h-4 w-36 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="h-3.5 w-36 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-12 w-3/4 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="space-y-3 lg:col-span-5">
              <div className="h-4 w-full max-w-sm bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-4 w-40 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 md:py-12">
        <div className="mb-6 flex justify-between">
          <div className="h-3.5 w-36 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="h-3.5 w-24 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="space-y-3.5">
              <div className="aspect-[4/5] border border-line/70 bg-cream/75 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="space-y-2 border-b border-line pb-3">
                <div className="h-6 w-32 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
                <div className="h-4 w-48 bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
