import type { CartItem, CatalogItem } from "../types";

export const ADDON_IDS = {
  lights: "fairy-lights",
  pearls: "pearl-accents",
  plushie: "plushies",
} as const;
export function normalizeMobile(value: string) {
  const digits = value.replace(/[^0-9]/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}
export function contactError(
  name: string,
  phone: string,
  email: string,
  address: string,
  pincode: string,
) {
  if (name.trim().length < 2 || name.trim().length > 100)
    return "Enter a name between 2 and 100 characters.";
  if (!/^91[6-9]\d{9}$/.test(normalizeMobile(phone))) return "Enter a valid Indian mobile number.";
  if (email && (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim()) || email.length > 254))
    return "Enter a valid email address.";
  if (address.trim().length < 8 || address.trim().length > 500)
    return "Enter a complete delivery address (8–500 characters).";
  if (!/^[1-9]\d{5}$/.test(pincode.trim())) return "Enter a valid 6-digit PIN code.";
  return "";
}
export function safeQuantity(value: number) {
  return Number.isInteger(value) ? Math.max(1, Math.min(value, 99)) : 1;
}
export function getAddonPrices(catalog: CatalogItem[]) {
  return Object.fromEntries(
    Object.entries(ADDON_IDS).map(([key, id]) => [
      key,
      catalog.find((p) => p.id === id && p.inStock)?.basePrice ?? null,
    ]),
  ) as Record<keyof typeof ADDON_IDS, number | null>;
}
export function reconcileCart(cart: CartItem[], catalog: CatalogItem[]) {
  return cart.flatMap((line) => {
    const product = catalog.find((p) => p.id === line.product.id);
    return product?.inStock ? [{ product, quantity: safeQuantity(line.quantity) }] : [];
  });
}
export function cartSubtotal(cart: CartItem[]) {
  return (
    Math.round(
      cart.reduce((sum, line) => sum + Math.round(line.product.basePrice * 100) * line.quantity, 0),
    ) / 100
  );
}
export function whatsappLink(phone: string, message: string) {
  return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;
}
// Avoid spreadsheet formula execution in downloaded customer-provided fields.
export function csvCell(value: unknown) {
  let text = String(value ?? "");
  if (/^[\s\uFEFF]*[=+\-@\t\r\n]/.test(text)) text = "'" + text;
  return `"${text.replaceAll('"', '""')}"`;
}
export async function compressReference(
  file: File,
  maxSide = 800,
  maxBytes = 450000,
): Promise<string> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10_000_000)
    throw new Error("Choose a JPEG, PNG or WebP under 10 MB.");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image compression unavailable.");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    let quality = 0.82;
    let data = canvas.toDataURL("image/jpeg", quality);
    while (data.length > maxBytes && quality > 0.25) {
      quality -= 0.1;
      data = canvas.toDataURL("image/jpeg", quality);
    }
    if (data.length > maxBytes) throw new Error("This image is too large. Choose a smaller image.");
    return data;
  } finally {
    URL.revokeObjectURL(url);
  }
}
