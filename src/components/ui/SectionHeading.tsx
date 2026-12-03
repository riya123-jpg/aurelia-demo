type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header className="max-w-xl">
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-brass">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-serif text-3xl md:text-5xl ${eyebrow ? "mt-3" : ""}`}
      >
        {title}
      </h2>
      {description && <p className="mt-4 text-muted">{description}</p>}
    </header>
  );
}