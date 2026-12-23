import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import heroImg from "@/assets/images/hero/hero.webp";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const y = window.scrollY;
      ref.current.style.transform = `translate3d(0, ${y * 0.15}px, 0) scale(${1 + y * 0.00015})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <div ref={ref} className="absolute inset-0 will-change-transform">
        <img
          fetchPriority="high"
          decoding="async"
          src={heroImg}
          alt="Handcrafted pipe cleaner rose bouquet"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--ivory)]/40 via-transparent to-[color:var(--ivory)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--ivory)]/60 to-transparent" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-24 pt-40 md:px-10 md:pb-32">
        <div className="max-w-2xl fade-up">
          <span className="label-eyebrow">Handcrafted in Goa · Est. Amra's Studio</span>
          <h1 className="mt-6 font-serif text-5xl leading-[1.02] text-[color:var(--foreground)] sm:text-6xl md:text-7xl lg:text-[88px]">
            Flowers that <em className="italic text-[color:var(--rose-deep)]">last</em> forever
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-[color:var(--muted-foreground)] md:text-lg">
            Premium handcrafted pipe cleaner flowers, bouquets and floral arrangements. Every piece
            is carefully handmade from start to finish using high-quality imported materials,
            ensuring exceptional detail, durability, and beauty.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/store" className="btn-primary">
              Explore Store
            </Link>
            <Link to="/store?tab=customize" className="btn-secondary">
              Bespoke customizer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
