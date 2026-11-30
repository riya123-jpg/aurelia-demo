const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

export function buildWhatsAppLink(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildProductEnquiryLink(productName: string): string {
  return buildWhatsAppLink(
    `Hello Aurelia, I'm interested in the ${productName}. Could you share more details?`,
  );
}