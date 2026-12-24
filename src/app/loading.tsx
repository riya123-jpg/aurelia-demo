import { Container } from "@/components/layouts/Container";

export default function RootLoading() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="grid items-center gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-12 xl:py-16">
          <div className="space-y-5 lg:col-span-5">
            <div className="h-3.5 w-32 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="h-14 w-4/5 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="h-px w-12 bg-line" />
            <div className="space-y-2">
              <div className="h-4 w-full max-w-sm bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-4 w-4/5 max-w-xs bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="flex gap-3 pt-2">
              <div className="h-12 w-44 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-12 w-40 border border-line bg-cream/60 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 items-end gap-4">
              <div className="col-span-8 aspect-[4/5] border border-line/70 bg-cream/75 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="col-span-4 aspect-[4/5] border border-line/70 bg-cream/65 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="space-y-4">
              <div className="aspect-[4/5] border border-line/70 bg-cream/70 motion-safe:animate-pulse motion-reduce:animate-none" />
              <div className="h-5 w-32 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
