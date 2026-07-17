import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Flower2, Heart, Award, ArrowUpRight, ArrowLeft, ChevronRight } from "lucide-react";

import aboutImg from "@/assets/about.jpg";
import bridalImg from "@/assets/collection-bridal.jpg";
import heroImg from "@/assets/hero.jpg";
import singleImg from "@/assets/collection-single.jpg";
import lampImg from "@/assets/collection-lamp.jpg";

import aboutCss from "../styles/about.css?url";
import { GlobalNavbar, GlobalFooter } from "./index";

export const Route = createFileRoute("/about")({
  head: () => ({
    title: "About Us — Amra's Studio Crafting Story",
    meta: [
      {
        name: "description",
        content:
          "Learn the founding journey of Ayesha Amra and the story behind our everlasting pipe cleaner arrangements in Goa.",
      },
    ],
    links: [{ rel: "stylesheet", href: aboutCss }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [sliderIndex, setSliderIndex] = useState(0);

  const slides = [
    {
      ref: "Reference Inspiration Photo",
      recreation: "Amra's Pipe Cleaner Interpretation",
      desc: "Client provided a photo of live red garden roses. We interpreted this with custom crimped burgundy pipe cleaner petals, deep green sepals, and integrated fairy lights.",
      refImg: bridalImg,
      recImg: heroImg,
    },
    {
      ref: "Reference Inspiration Photo",
      recreation: "Amra's Pipe Cleaner Interpretation",
      desc: "Client requested a spring tulip arrangement in yellow and pastel pink. Recreated with soft velvet-textured imported wire, matching pink wrapping, and hand-tied silk ribbon.",
      refImg: singleImg,
      recImg: lampImg,
    },
  ];

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)]">
      <GlobalNavbar />

      <main className="pt-28 pb-20 fade-in-page">
        <div className="mx-auto max-w-7xl px-6 md:px-10 space-y-24">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="label-eyebrow">Our Roots & Journey</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl">About Amra's Studio</h1>
            <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed">
              Every petal twisting from our studio in Margao carries a story. We believe flowers
              shouldn't fade with time, which is why we build everlasting wire creations.
            </p>
          </div>

          {/* Story & Image Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="label-eyebrow text-xs">Est. September 2025</span>
              <h2 className="font-serif text-3xl md:text-4xl text-[color:var(--rose-deep)]">
                Slow craft. Timeless beauty.
              </h2>

              <div className="space-y-4 text-sm text-[color:var(--muted-foreground)] leading-relaxed">
                <p>
                  Amra's Studio is an artisanal handcrafted floral brand founded by Ayesha Amra in
                  Margao, Goa. We specialize in designing bespoke everlasting floral bouquets,
                  flower baskets, and illuminated floral lamps that serve as permanent keepsakes.
                </p>
                <p>
                  Every arrangement is shaped by hand using premium imported pipe cleaners, wires,
                  and customized wrapping sheets. Standard arrangements wilt within days, but our
                  creations are designed to look vibrant and stay beautiful for years.
                </p>
                <p>
                  Whether you have an exact vision in mind or wish for us to recreate an inspiration
                  reference photo in our signature wire style, we are here to twist your dreams into
                  reality.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[color:var(--olive)]">
                  <Flower2 className="h-4 w-4 text-[color:var(--rose)]" /> Handmade in Goa
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[color:var(--olive)]">
                  <Heart className="h-4 w-4 text-[color:var(--rose)]" /> Shipped Pan-India
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <img
                src={aboutImg}
                alt="Crafting wire flowers in Goa studio"
                className="w-full aspect-[4/5] object-cover rounded-2xl border border-[color:var(--border)] shadow-sm"
              />
              <div className="absolute -bottom-6 -left-6 bg-[color:var(--beige)] p-5 rounded-lg max-w-[200px] border border-[color:var(--border)] hidden md:block text-left">
                <p className="font-serif italic text-sm text-[color:var(--rose-deep)]">
                  "Each wire loop is bent with love."
                </p>
                <span className="label-eyebrow text-[9px] block mt-2">— Ayesha Amra</span>
              </div>
            </div>
          </div>

          {/* Core Craft Cards */}
          <div className="space-y-10">
            <div className="text-center max-w-xl mx-auto">
              <span className="label-eyebrow">The Principles</span>
              <h3 className="font-serif text-3xl mt-2">Bespoke Custom Detailing</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="craft-card text-left space-y-4">
                <div className="h-10 w-10 rounded-full bg-[color:var(--beige)] flex items-center justify-center text-[color:var(--rose-deep)]">
                  <Flower2 className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-xl font-bold">Premium Materials</h4>
                <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
                  We use custom-crimped imported wire stems and velvet-matte fibers. This yields
                  thicker, softer petals that hold shapes cleanly and resist dust.
                </p>
              </div>

              <div className="craft-card text-left space-y-4">
                <div className="h-10 w-10 rounded-full bg-[color:var(--beige)] flex items-center justify-center text-[color:var(--rose-deep)]">
                  <Award className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-xl font-bold">Artisanal Twining</h4>
                <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
                  Every bloom requires meticulous wrapping, leaf folding, and hand-tying. No machine
                  molds are used, creating variations that replicate nature.
                </p>
              </div>

              <div className="craft-card text-left space-y-4">
                <div className="h-10 w-10 rounded-full bg-[color:var(--beige)] flex items-center justify-center text-[color:var(--rose-deep)]">
                  <Heart className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-xl font-bold">Personalized Ribboning</h4>
                <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
                  From Korean waterproof mesh layers to handwritten cards and ambient lights, each
                  gift bouquet is packaged specifically for the recipient.
                </p>
              </div>
            </div>
          </div>

          {/* Inspiration Recreation Showcase */}
          <div className="py-10 border-t border-[color:var(--border)] space-y-12">
            <div className="text-center max-w-xl mx-auto">
              <span className="label-eyebrow">Reference Interpretations</span>
              <h3 className="font-serif text-3xl mt-2">Recreating Reference Photos</h3>
              <p className="text-xs text-[color:var(--muted-foreground)] mt-2">
                Provide us with a photo of a fresh arrangement, and we will build a wire duplicate
                with our signature artistic flair.
              </p>
            </div>

            <div className="bg-white border border-[color:var(--border)] p-6 md:p-10 rounded-2xl shadow-sm text-left">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-8 compare-container">
                  <div className="compare-photo-wrapper">
                    <span className="compare-badge reference">{slides[sliderIndex].ref}</span>
                    <img src={slides[sliderIndex].refImg} alt="Reference photo template" />
                  </div>
                  <div className="compare-photo-wrapper">
                    <span className="compare-badge recreation">
                      {slides[sliderIndex].recreation}
                    </span>
                    <img src={slides[sliderIndex].recImg} alt="Handcrafted wire creation" />
                  </div>
                </div>
                <div className="md:col-span-4 space-y-4">
                  <span className="label-eyebrow text-[10px]">Recreation Showcase</span>
                  <h4 className="font-serif text-2xl text-[color:var(--foreground)] font-semibold">
                    Everlasting design copy
                  </h4>
                  <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
                    {slides[sliderIndex].desc}
                  </p>
                  <div className="flex gap-2 pt-2">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSliderIndex(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${sliderIndex === i ? "w-6 bg-[color:var(--rose-deep)]" : "w-1.5 bg-[color:var(--stone)]"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <GlobalFooter
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />
    </div>
  );
}
