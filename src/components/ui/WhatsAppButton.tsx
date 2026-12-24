import Link from "next/link";
import { MessageCircle } from "lucide-react";

type Variant = "solid" | "inverse" | "outline";

type WhatsAppButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "default" | "compact";
  className?: string;
};

const styles: Record<Variant, string> = {
  solid: "bg-ink text-ivory hover:bg-brass",
  inverse: "bg-ivory text-ink hover:bg-cream",
  outline: "border border-ink text-ink hover:bg-ink hover:text-ivory",
};

export function WhatsAppButton({
  href,
  children,
  variant = "solid",
  size = "default",
  className = "",
}: WhatsAppButtonProps) {
  const paddingX = size === "compact" ? "px-6" : "px-7";
  const classes = `inline-flex items-center justify-center gap-3 ${paddingX} py-4 text-xs uppercase tracking-[0.18em] transition-colors ${styles[variant]} ${className}`;
  const isExternal = href.startsWith("http://") || href.startsWith("https://");

  if (!isExternal) {
    return (
      <Link href={href} className={classes}>
        <MessageCircle size={17} aria-hidden="true" />
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      <MessageCircle size={17} aria-hidden="true" />
      <span>{children}</span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}