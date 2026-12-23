import { Inquiry } from "../types";

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function cleanPhoneNumber(phoneStr: string): string {
  return phoneStr.replace(/[^0-9]/g, "");
}

export function generateWhatsAppMessage(
  inquiry: Inquiry,
  shippingAddress: string,
  pincode: string,
  totalCost: number,
): string {
  return `🌸 *Amra's Studio - Bespoke Bouquet Request* 🌸
----------------------------------------
Hello, I would like to place a custom order!

*Inquiry reference:* ${inquiry.id}
*Design Specifications:*
• Silhouette: ${inquiry.silhouette}
• Quantity: ${inquiry.quantity || 1}
• Stems: ${inquiry.flowers.length > 0 ? inquiry.flowers.join(", ") : "Artisan Choice"}
• Color Palette: ${inquiry.colorTheme}
• Wrapping: ${inquiry.wrapType}
• Embellishments:
  - Fairy Lights: ${inquiry.lights ? "Yes" : "No"}
  - Pearl Accents: ${inquiry.pearls ? "Yes" : "No"}
  - Plushie Add-on: ${inquiry.plushie ? "Yes" : "No"}
• Personalized Note: "${inquiry.customNote || "None"}"
• Special Requests: ${inquiry.message || "None"}
${inquiry.inspirationUrl ? "• Reference image selected. Please attach it in WhatsApp if requested." : ""}

*Estimated Price:* ₹${totalCost}

*Delivery Details:*
• Name: ${inquiry.name}
• Phone: ${inquiry.phone}
• Email: ${inquiry.email || "N/A"}
• Shipping Address: ${shippingAddress}, Pincode ${pincode}
----------------------------------------
Thank you! Let me know when you review this inquiry.`;
}
