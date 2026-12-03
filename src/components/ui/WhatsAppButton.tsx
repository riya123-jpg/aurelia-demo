import { MessageCircle } from "lucide-react";

type Variant = "solid" | "inverse";

type WhatsAppButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
};

const styles: Record<Variant, string> = {
  solid: "bg-ink text-ivory hover:bg-brass",
  inverse: "bg-ivory text-ink hover:bg-stone",
};

export function WhatsAppButton({
  href,
  children,
  variant = "solid",
}: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 px-7 py-4 text-xs uppercase tracking-widest transition-colors ${styles[variant]}`}
    >
      <MessageCircle size={18} aria-hidden="true" />
      {children}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}