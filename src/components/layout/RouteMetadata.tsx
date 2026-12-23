import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const PAGES: Record<string, [string, string]> = {
  "/": ["Everlasting Handcrafted Flowers", "Handcrafted pipe cleaner florals made in Margao, Goa."],
  "/store": [
    "Shop & Customize",
    "Browse everlasting handcrafted bouquets, baskets, lamps and custom arrangements.",
  ],
  "/about": [
    "About the Studio",
    "Discover the craft behind Amra's Studio's handcrafted floral creations in Goa.",
  ],
  "/faq": [
    "Frequently Asked Questions",
    "Find information about customization, flower care, delivery and studio inquiries.",
  ],
  "/privacy": ["Privacy Policy", "How Amra's Studio handles inquiry information."],
  "/terms": ["Terms & Conditions", "Read Amra's Studio's ordering guidelines."],
  "/track": ["Track Inquiry", "Check your studio inquiry status."],
  "/admin": ["Studio Administration", "Owner access."],
};
export default function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = PAGES[pathname] ?? [
      "Page not found",
      "This page could not be found.",
    ];
    document.title = `Amra's Studio — ${title}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    const robots = document.querySelector('meta[name="robots"]');
    robots?.setAttribute(
      "content",
      pathname === "/admin" || pathname === "/track" || !PAGES[pathname]
        ? "noindex,nofollow"
        : "index,follow",
    );
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
