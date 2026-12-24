import { Container } from "@/components/layouts/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Discover a piece.",
    text: "Browse watches, rings and necklaces, and open any design to see its finish and listed specifications.",
  },
  {
    title: "Enquire with us.",
    text: "Tap Enquire on WhatsApp from a product page—the message opens prefilled with the piece name and reference.",
  },
  {
    title: "Get details directly.",
    text: "We answer questions about availability, sizing and finish details one to one on WhatsApp.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-line bg-cream/40 py-16 md:py-22"
      aria-labelledby="how-it-works-heading"
    >
      <Container>
        <SectionHeading id="how-it-works-heading" title="How it works" />

        <ol className="mt-10 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-12">
          {steps.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col border-t border-ink/75 pt-6"
            >
              <span className="font-serif text-[1.75rem] leading-none lining-nums tabular-nums text-brass">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-2xl leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-[1.7] text-muted md:text-base">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
