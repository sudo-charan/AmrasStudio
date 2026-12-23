import { useEffect, useState } from "react";
import { ArrowUpRight, Instagram, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useDatabase } from "../../../lib/store";
import SectionHeading from "../../ui/SectionHeading";

import heroImg from "@/assets/images/hero/hero.webp";
import aboutImg from "@/assets/images/gallery/about.webp";
import bridalImg from "@/assets/images/collections/bridal.webp";
import singleImg from "@/assets/images/collections/single.webp";
import basketImg from "@/assets/images/collections/basket.webp";
import lampImg from "@/assets/images/collections/lamp.webp";

export default function InstagramSection() {
  const {
    db: { settings },
  } = useDatabase();
  const instagramHandle = settings.instagram.replace(/^@/, "");
  const instagramUrl = `https://instagram.com/${encodeURIComponent(instagramHandle)}`;
  const tiles = [heroImg, bridalImg, singleImg, basketImg, lampImg, aboutImg];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  // Keyboard navigation listeners
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && lightboxIndex > 0) {
        setLightboxIndex(lightboxIndex - 1);
      } else if (e.key === "ArrowRight" && lightboxIndex < tiles.length - 1) {
        setLightboxIndex(lightboxIndex + 1);
      } else if (e.key === "Escape") {
        setLightboxIndex(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, tiles.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex < tiles.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null || lightboxIndex === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    // Swipe left (next)
    if (diff > 50 && lightboxIndex < tiles.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
    // Swipe right (prev)
    if (diff < -50 && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
    setTouchStart(null);
  };

  return (
    <section className="py-28 md:py-40 bg-[color:var(--beige)]/50">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="On Instagram"
            title={
              <>
                @<em className="italic text-[color:var(--rose-deep)]">{instagramHandle}</em>
              </>
            }
            subtitle="A quiet feed of new pieces, behind-the-scenes and studio moments."
          />
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="btn-primary shrink-0">
            Follow the Studio
          </a>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
          {tiles.map((src, i) => (
            <button
              key={i}
              onClick={() => setLightboxIndex(i)}
              className="group relative aspect-square overflow-hidden bg-[color:var(--stone)] rounded-lg cursor-pointer text-left focus:outline-none border-0"
            >
              <img
                src={src}
                alt={`Instagram feed piece ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[color:var(--rose-deep)]/0 group-hover:bg-[color:var(--rose-deep)]/40 transition-colors duration-500">
                <Instagram className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* INTERACTIVE LIGHTBOX CAROUSEL */}
      {lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in"
        >
          {/* Main Display Container */}
          <div className="relative w-full max-w-2xl flex items-center justify-center">
            {/* Left Control Arrow */}
            {lightboxIndex > 0 && (
              <button
                onClick={handlePrev}
                className="absolute left-2 md:-left-16 z-25 bg-white/10 hover:bg-white/20 text-white rounded-full p-2.5 transition-colors border border-white/10 focus:outline-none cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* Active Image */}
            <div className="relative overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-black max-w-[85vw] max-h-[70vh]">
              <img
                loading="lazy"
                decoding="async"
                src={tiles[lightboxIndex]}
                alt={`Studio creation preview`}
                className="object-contain max-h-[70vh] select-none"
              />
            </div>

            {/* Right Control Arrow */}
            {lightboxIndex < tiles.length - 1 && (
              <button
                onClick={handleNext}
                className="absolute right-2 md:-right-16 z-25 bg-white/10 hover:bg-white/20 text-white rounded-full p-2.5 transition-colors border border-white/10 focus:outline-none cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Details & Action Overlay */}
          <div className="mt-6 flex flex-col items-center space-y-3">
            <span className="text-white/60 text-xs tracking-widest uppercase">
              Creation {lightboxIndex + 1} of {tiles.length}
            </span>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs text-[color:var(--blush)] hover:text-white transition-colors"
            >
              Visit our Instagram <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Close back-button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/5 p-2 rounded-full hover:bg-white/10 transition-colors border border-white/5 cursor-pointer"
            aria-label="Close viewer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
