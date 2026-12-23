import heroImg from "@/assets/images/hero/hero.webp";

import bridalImg from "@/assets/images/collections/bridal.webp";
import singleImg from "@/assets/images/collections/single.webp";
import basketImg from "@/assets/images/collections/basket.webp";
import lampImg from "@/assets/images/collections/lamp.webp";

import img_1 from "@/assets/images/collections/20251103_180644.webp";
import img_3 from "@/assets/images/collections/20251114_171304.webp";
import img_4 from "@/assets/images/collections/20251128_092317.webp";
import img_12 from "@/assets/images/collections/20260424_155841.webp";
import img_13 from "@/assets/images/collections/20260429_172500.webp";
import img_29 from "@/assets/images/collections/20260715_160111.webp";
import img_30 from "@/assets/images/collections/20260715_160112.webp";
import img_31 from "@/assets/images/collections/20260715_160333.webp";
import img_32 from "@/assets/images/collections/20260715_160352.webp";
import img_33 from "@/assets/images/collections/20260715_160436.webp";
import img_38 from "@/assets/images/collections/20260716_181031.webp";
import img_39 from "@/assets/images/collections/20260716_182555.webp";
import img_40 from "@/assets/images/collections/20260716_182749.webp";

export const defaultCatalogImage = "20260715_160112.jpg";

export const catalogImageAssets = [
  { value: "bridal.jpg", label: "Luxury Bridal Bouquet" },
  { value: "single.jpg", label: "Single Stem" },
  { value: "basket.jpg", label: "Spring Woven Basket" },
  { value: "lamp.jpg", label: "Floral Ambient Lamp" },
  { value: "20260715_160111.jpg", label: "Bridal Arrangement Photo" },
  { value: "20260715_160112.jpg", label: "Handmade Bouquet Photo" },
  { value: "20260715_160333.jpg", label: "Single Flower Photo" },
  { value: "20260715_160352.jpg", label: "Flower Basket Photo" },
  { value: "20260715_160436.jpg", label: "Floral Lamp Photo" },
  { value: "20260424_155841.jpg", label: "Custom Arrangement Photo" },
  { value: "20260429_172500.jpg", label: "Gift Set Photo" },
  { value: "20251103_180644.jpg", label: "Plushie Add-on Photo" },
  { value: "20251114_171304.jpg", label: "Fairy Lights Photo" },
  { value: "20251128_092317.jpg", label: "Pearl Accent Photo" },
  { value: "20260716_181031.jpg", label: "Gallery Product Photo 1" },
  { value: "20260716_182555.jpg", label: "Gallery Product Photo 2" },
  { value: "20260716_182749.jpg", label: "Gallery Product Photo 3" },
  { value: "hero.jpg", label: "Site Hero Image" },
];

export const catalogImageMap: Record<string, string> = {
  "bridal.jpg": bridalImg,
  "single.jpg": singleImg,
  "basket.jpg": basketImg,
  "lamp.jpg": lampImg,
  "hero.jpg": heroImg,
  "20251103_180644.jpg": img_1,
  "20251114_171304.jpg": img_3,
  "20251128_092317.jpg": img_4,
  "20260424_155841.jpg": img_12,
  "20260429_172500.jpg": img_13,
  "20260715_160111.jpg": img_29,
  "20260715_160112.jpg": img_30,
  "20260715_160333.jpg": img_31,
  "20260715_160352.jpg": img_32,
  "20260715_160436.jpg": img_33,
  "20260716_181031.jpg": img_38,
  "20260716_182555.jpg": img_39,
  "20260716_182749.jpg": img_40,
};

function isDirectImageSource(image: string) {
  return /^(data:image\/|https?:\/\/|blob:|\/)/i.test(image);
}

export function resolveCatalogImage(
  image?: string,
  fallback = catalogImageMap[defaultCatalogImage] || heroImg,
) {
  const trimmed = image?.trim();
  if (!trimmed) return fallback;
  if (isDirectImageSource(trimmed)) return trimmed;
  return catalogImageMap[trimmed] || fallback;
}

export { heroImg };
