import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../../ui/SectionHeading";

import heroImg from "@/assets/images/hero/hero.webp";
import bridalImg from "@/assets/images/collections/bridal.webp";
import lampImg from "@/assets/images/collections/lamp.webp";

const collections = [
  {
    title: "Bridal Bouquets",
    desc: "Everlasting bridal arrangements, designed around your day.",
    img: bridalImg,
  },
  { title: "Handmade Bouquets", desc: "Signature bouquets in seasonal palettes.", img: heroImg },
  { title: "Floral Lamps", desc: "Sculptural lamps that glow through petals.", img: lampImg },
];

export default function HomeCollections() {
  return (
    <section className="py-28 md:py-40 bg-[color:var(--beige)]/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Showcase"
            title={
              <>
                Handcrafted <em className="italic text-[color:var(--rose-deep)]">arrangements</em>
              </>
            }
            subtitle="Check out our signature everlasting layouts, designed to stay forever."
          />
          <Link to="/store" className="btn-secondary shrink-0">
            View Full Catalog
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm group text-left"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h4 className="font-serif text-2xl text-[color:var(--foreground)]">{item.title}</h4>
                <p className="mt-2 text-xs text-[color:var(--muted-foreground)] leading-relaxed">
                  {item.desc}
                </p>
                <Link
                  to="/store"
                  className="mt-4 inline-flex items-center gap-1 text-[color:var(--rose-deep)] text-xs font-semibold tracking-wider hover:underline"
                >
                  ORDER NOW <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
