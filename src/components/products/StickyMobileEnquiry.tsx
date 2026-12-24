"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

type StickyMobileEnquiryProps = {
  productName: string;
  priceLabel: string;
  whatsappHref: string;
  isWhatsAppConfigured: boolean;
  contactFormHref: string;
  targetId: string;
};

export function StickyMobileEnquiry({
  productName,
  priceLabel,
  whatsappHref,
  isWhatsAppConfigured,
  contactFormHref,
  targetId,
}: StickyMobileEnquiryProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show only after the main CTA scrolls above the viewport top edge.
        setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom < 80);
      },
      { threshold: 0 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm transition-all duration-300 md:hidden ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-serif text-lg leading-tight text-ink">
            {productName}
          </p>
          <p className="text-xs tabular-nums text-muted">{priceLabel}</p>
        </div>

        {isWhatsAppConfigured ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={visible ? 0 : -1}
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-ink px-4 py-3 text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-brass"
          >
            <MessageCircle size={14} aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
        ) : (
          <Link
            href={contactFormHref}
            tabIndex={visible ? 0 : -1}
            className="inline-flex shrink-0 items-center justify-center bg-ink px-4 py-3 text-xs uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-brass"
          >
            Enquire
          </Link>
        )}
      </div>
    </div>
  );
}
