type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <header className={`max-w-xl ${alignment}`}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-brass">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-serif text-3xl leading-[1.08] tracking-[-0.01em] md:text-5xl ${
          eyebrow ? "mt-3" : ""
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted md:text-base">
          {description}
        </p>
      )}
    </header>
  );
}