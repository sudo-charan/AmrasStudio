import heroImg from "@/assets/images/hero/hero.jpg";

export const productImagePlaceholder = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
  <rect width="800" height="1000" fill="#f6ead4"/>
  <circle cx="400" cy="390" r="138" fill="#ddbaae" opacity="0.72"/>
  <path d="M300 650c70-92 136-140 199-140s117 48 162 140" fill="none" stroke="#818263" stroke-width="30" stroke-linecap="round"/>
  <path d="M400 528V310" stroke="#5e6623" stroke-width="24" stroke-linecap="round"/>
  <text x="400" y="755" text-anchor="middle" fill="#893941" font-family="Georgia, serif" font-size="48">Product image</text>
  <text x="400" y="815" text-anchor="middle" fill="#6b5f52" font-family="Arial, sans-serif" font-size="25">Upload from admin dashboard</text>
</svg>
`)}`;

export const catalogImageAssets = [{ value: "hero.jpg", label: "Site Hero Image" }];

const catalogImageMap: Record<string, string> = {
  "hero.jpg": heroImg,
};

function isDirectImageSource(image: string) {
  return /^(data:image\/|https?:\/\/|blob:|\/)/i.test(image);
}

export function resolveCatalogImage(image?: string, fallback = productImagePlaceholder) {
  const trimmed = image?.trim();
  if (!trimmed) return fallback;
  if (isDirectImageSource(trimmed)) return trimmed;
  return catalogImageMap[trimmed] || fallback;
}

export { heroImg };
