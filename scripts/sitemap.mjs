import { writeFile, readFile } from "node:fs/promises";
import { loadEnv } from "vite";
const env = loadEnv("production", process.cwd(), "VITE_");
const origin = process.env.VITE_SITE_URL || env.VITE_SITE_URL;
if (!origin) {
  console.log("Sitemap skipped: configure VITE_SITE_URL for the production domain.");
  process.exit(0);
}
const url = new URL(origin);
if (
  url.protocol !== "https:" ||
  url.pathname !== "/" ||
  url.username ||
  url.password ||
  url.search ||
  url.hash
)
  throw new Error("VITE_SITE_URL must be an HTTPS origin.");
const paths = ["/", "/store", "/about", "/faq", "/privacy", "/terms"];
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${url.origin}${p}</loc></url>`).join("")}</urlset>\n`,
);
const robots = await readFile("dist/robots.txt", "utf8");
await writeFile("dist/robots.txt", `${robots.trim()}\nSitemap: ${url.origin}/sitemap.xml\n`);
