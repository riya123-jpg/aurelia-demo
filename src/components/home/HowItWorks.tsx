import { Container } from "@/components/layouts/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Choose a piece",
    text: "Open any piece to see its finish, stones and sizing.",
  },
  {
    title: "Message us",
    text: "Tap Enquire on WhatsApp. The message opens with the piece's name already in it.",
  },
  {
    title: "Get a reply",
    text: "We answer on WhatsApp with availability and any sizing questions.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="how-heading">
      <Container>
        <SectionHeading id="how-heading" title="How enquiries work" />

        <ol className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-ink pt-5">
              <span className="font-serif text-2xl text-brass">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-2xl">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}