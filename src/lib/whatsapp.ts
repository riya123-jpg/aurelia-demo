const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const WHATSAPP_NUMBER = rawNumber.replace(/\D/g, "");

export const isWhatsAppConfigured =
  WHATSAPP_NUMBER.length >= 8 && WHATSAPP_NUMBER.length <= 15;

if (!isWhatsAppConfigured && process.env.NODE_ENV === "development") {
  console.warn(
    "NEXT_PUBLIC_WHATSAPP_NUMBER is missing or invalid. WhatsApp links will fall back to /contact.",
  );
}

export function buildWhatsAppLink(message: string): string {
  if (!isWhatsAppConfigured) return "/contact";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryLink(
  productName: string,
  productId?: string,
): string {
  const reference = productId ? ` (AU-${productId.padStart(3, "0")})` : "";
  return buildWhatsAppLink(
    `Hello Aurelia, I am interested in the ${productName}${reference}. Could you share its availability and more details?`,
  );
}

type ContactMessageInput = {
  name: string;
  contact: string;
  productReference?: string;
  category: string;
  message: string;
};

export function buildContactMessage({
  name,
  contact,
  productReference,
  category,
  message,
}: ContactMessageInput): string {
  const lines = [
    `Hello Aurelia, my name is ${name.trim()}.`,
    `Contact: ${contact.trim()}`,
    `Enquiry type: ${category}`,
  ];

  if (productReference?.trim()) {
    lines.push(`Product / reference: ${productReference.trim()}`);
  }

  lines.push("", message.trim());
  return lines.join("\n");
}