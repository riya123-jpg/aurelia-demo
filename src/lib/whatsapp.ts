const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const WHATSAPP_NUMBER = rawNumber.replace(/\D/g, "");

const hasWhatsAppNumber =
  WHATSAPP_NUMBER.length >= 8 && WHATSAPP_NUMBER.length <= 15;

if (!hasWhatsAppNumber && process.env.NODE_ENV === "development") {
  console.warn(
    "NEXT_PUBLIC_WHATSAPP_NUMBER is missing or invalid. WhatsApp links will fall back to /contact.",
  );
}

export function buildWhatsAppLink(message: string): string {
  if (!hasWhatsAppNumber) return "/contact";

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductEnquiryLink(productName: string): string {
  return buildWhatsAppLink(
    `Hello Aurelia, I'm interested in the ${productName}. Could you share more details?`,
  );
}

type ContactMessageInput = {
  name: string;
  piece?: string;
  message: string;
};

export function buildContactMessage({
  name,
  piece,
  message,
}: ContactMessageInput): string {
  const lines = [`Hello Aurelia, my name is ${name.trim()}.`];
  if (piece) lines.push(`I'm asking about: ${piece}.`);
  lines.push(message.trim());
  return lines.join("\n");
}