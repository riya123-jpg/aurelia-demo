import { Container } from "@/components/layouts/Container";

export default function ProductDetailLoading() {
  return (
    <Container className="pt-8 pb-20 md:py-14">
      <div className="h-4 w-56 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="aspect-[4/5] w-full border border-line/70 bg-cream/70 motion-safe:animate-pulse motion-reduce:animate-none lg:col-span-6" />
        <div className="space-y-5 lg:col-span-6">
          <div className="h-3.5 w-32 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="h-12 w-3/4 bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="h-8 w-28 bg-stone/80 motion-safe:animate-pulse motion-reduce:animate-none" />
          <div className="space-y-2 border-y border-line py-5">
            <div className="h-4 w-full bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-5/6 bg-stone/70 motion-safe:animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="h-12 w-full bg-stone/85 motion-safe:animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
    </Container>
  );
}
