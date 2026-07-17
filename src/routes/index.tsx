import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Instagram,
  Youtube,
  MessageCircle,
  Mail,
  MapPin,
  Sparkles,
  Heart,
  Package,
  Truck,
  ShieldCheck,
  Gem,
  Flower2,
  PencilRuler,
  Palette,
  Ribbon,
  Lightbulb,
  CircleDot,
  StickyNote,
  Upload,
  HandHeart,
  MessageSquare,
  Wand2,
  Scissors,
  CheckCircle2,
  Box,
  Send,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import heroImg from "@/assets/hero.jpg";
import aboutImg from "@/assets/about.jpg";
import bridalImg from "@/assets/collection-bridal.jpg";
import singleImg from "@/assets/collection-single.jpg";
import basketImg from "@/assets/collection-basket.jpg";
import lampImg from "@/assets/collection-lamp.jpg";

import { useDatabase } from "../lib/store";
import homeCss from "../styles/home.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    title: "Amra's Studio — Handcrafted Forever Flowers from Goa",
    meta: [
      {
        name: "description",
        content:
          "Luxury handmade pipe cleaner flowers, bridal bouquets and floral arrangements from Goa. Bespoke, everlasting, and made with love.",
      },
    ],
    links: [{ rel: "stylesheet", href: homeCss }],
  }),
  component: Home,
});

const NAV = [
  { label: "HOME", to: "/" },
  { label: "STORE", to: "/store" },
  { label: "ABOUT", to: "/about" },
  { label: "FAQ", to: "/faq" },
];

export function GlobalNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[color:var(--ivory)]/90 backdrop-blur-md shadow-[0_1px_0_rgba(94,102,35,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10 md:py-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl tracking-tight text-[color:var(--rose-deep)]">
            Amra's
          </span>
          <span className="label-eyebrow !text-[color:var(--olive-soft)]">Studio</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-10">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[12px] tracking-[0.2em] font-medium text-[color:var(--foreground)]/80 hover:text-[color:var(--rose-deep)] transition-colors pb-1 border-b-2 border-transparent"
              activeProps={{
                className:
                  "border-[color:var(--rose)]! text-[color:var(--rose-deep)]! font-semibold",
              }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link to="/store" search={{ custom: true }} className="btn-primary py-2 px-6">
            Order Now
          </Link>
        </div>
        <button
          className="lg:hidden text-[color:var(--foreground)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-[color:var(--ivory)] border-t border-[color:var(--border)]">
          <div className="flex flex-col px-6 py-6 gap-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-xs tracking-widest py-1 text-[color:var(--foreground)]/80 hover:text-[color:var(--rose-deep)]"
                activeProps={{ className: "text-[color:var(--rose-deep)] font-semibold" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/store"
              search={{ custom: true }}
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full text-center py-2.5"
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function GlobalFooter({
  onOpenPrivacy,
  onOpenTerms,
}: {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}) {
  return (
    <footer className="bg-[color:var(--foreground)] text-[color:var(--ivory)] z-10 relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl text-[color:var(--blush)]">Amra's</span>
              <span className="label-eyebrow !text-[color:var(--lime-soft)]">Studio</span>
            </div>
            <p className="mt-6 text-sm text-[color:var(--ivory)]/70 leading-relaxed max-w-sm">
              Handcrafted premium forever flowers, made slowly and lovingly in Margao, Goa. Bespoke
              commissions shipped all over India.
            </p>
            <div className="mt-8 flex gap-3">
              {[
                { i: Instagram, href: "https://instagram.com/amrasstudio.co" },
                { i: Youtube, href: "https://youtube.com/@amrasstudio" },
                { i: Mail, href: "mailto:amrasstudio.co@gmail.com" },
              ].map((s, k) => (
                <a
                  key={k}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--ivory)]/20 text-[color:var(--ivory)]/80 hover:bg-[color:var(--rose-deep)] hover:border-[color:var(--rose-deep)] hover:text-white transition-all"
                >
                  <s.i className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <h5 className="label-eyebrow !text-[color:var(--lime-soft)]">Explore</h5>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="text-[color:var(--ivory)]/75 hover:text-[color:var(--blush)] transition-colors"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h5 className="label-eyebrow !text-[color:var(--lime-soft)]">Studio</h5>
            <ul className="mt-5 space-y-3 text-sm text-[color:var(--ivory)]/75">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-[color:var(--blush)]" /> Margao, Goa, India,
                403707
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-[color:var(--blush)]" />{" "}
                amrasstudio.co@gmail.com
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="h-4 w-4 mt-0.5 text-[color:var(--blush)]" /> All Over
                India Shipping
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6 border-t border-[color:var(--ivory)]/10 pt-8">
          <p className="text-xs text-[color:var(--ivory)]/50">
            © {new Date().getFullYear()} Amra's Studio. All rights reserved.{" "}
            <Link
              to="/hidden-admin-gateway"
              className="text-[color:var(--ivory)]/40 hover:text-[color:var(--ivory)] transition-colors font-bold"
              aria-hidden="true"
            >
              ·
            </Link>
          </p>
          <div className="flex gap-6 text-xs text-[color:var(--ivory)]/60">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-[color:var(--blush)] cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-[color:var(--blush)] cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Hero() {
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
            <Link to="/store" search={{ custom: true }} className="btn-secondary">
              Bespoke customizer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span className="label-eyebrow">{eyebrow}</span>
      <h2 className="mt-5 font-serif text-4xl leading-[1.05] md:text-5xl lg:text-6xl text-[color:var(--foreground)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-[color:var(--muted-foreground)] text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Highlights() {
  const WHY = [
    { icon: Sparkles, t: "Premium Imported Materials" },
    { icon: HandHeart, t: "100% Handcrafted Stems" },
    { icon: PencilRuler, t: "Custom Reference Recreations" },
    { icon: Flower2, t: "Everlasting Keepsake Varieties" },
    { icon: Truck, t: "Delivery Across India Capabilities" },
    { icon: ShieldCheck, t: "Obsessive Artistic Detailing" },
    { icon: Package, t: "Elegant Custom Wrapping & Boxes" },
    { icon: Heart, t: "Lovingly Twined in Margao, Goa" },
  ];

  return (
    <section className="py-28 md:py-40 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Why Amra's"
          title={
            <>
              Little things, done{" "}
              <em className="italic text-[color:var(--rose-deep)]">beautifully</em>
            </>
          }
          align="center"
        />
        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {WHY.map((w) => (
            <div
              key={w.t}
              className="group flex flex-col items-start gap-4 border border-[color:var(--border)] bg-[color:var(--ivory)] p-7 card-lift rounded-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--beige)] text-[color:var(--rose-deep)] transition-colors duration-500 group-hover:bg-[color:var(--rose-deep)] group-hover:text-white">
                <w.icon className="h-5 w-5" />
              </div>
              <p className="font-serif text-lg leading-snug text-[color:var(--foreground)]">
                {w.t}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeCollections() {
  const collections = [
    {
      title: "Bridal Bouquets",
      desc: "Everlasting bridal arrangements, designed around your day.",
      img: bridalImg,
    },
    { title: "Handmade Bouquets", desc: "Signature bouquets in seasonal palettes.", img: heroImg },
    { title: "Floral Lamps", desc: "Sculptural lamps that glow through petals.", img: lampImg },
  ];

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
              className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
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

function Testimonials() {
  const TESTIMONIALS = [
    { q: "It arrived like a small painting. My mother cried.", n: "Ananya R.", c: "Mumbai" },
    {
      q: "The most thoughtful bridal bouquet I could have imagined — and it will live on our shelf forever.",
      n: "Isha K.",
      c: "Bengaluru",
    },
    {
      q: "Every detail, from the wrapping to the note, felt like couture.",
      n: "Rhea M.",
      c: "Delhi",
    },
  ];

  return (
    <section className="py-28 md:py-40 bg-[color:var(--stone)]/60">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Kind Words"
          title={
            <>
              Held by <em className="italic text-[color:var(--rose-deep)]">those</em> who received
              them
            </>
          }
          align="center"
        />
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.n}
              className="bg-[color:var(--ivory)] p-10 border border-[color:var(--border)] rounded-xl"
            >
              <p className="font-serif text-2xl leading-snug text-[color:var(--foreground)]">
                "{t.q}"
              </p>
              <footer className="mt-8 label-eyebrow">
                {t.n} ·{" "}
                <span className="text-[color:var(--muted-foreground)] normal-case tracking-normal font-normal">
                  {t.c}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramSection() {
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
                @<em className="italic text-[color:var(--rose-deep)]">amrasstudio.co</em>
              </>
            }
            subtitle="A quiet feed of new pieces, behind-the-scenes and studio moments."
          />
          <a
            href="https://instagram.com/amrasstudio.co"
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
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
              href="https://instagram.com/amrasstudio.co"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs text-[color:var(--blush)] hover:text-white transition-colors"
            >
              View post on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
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

function Home() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)]">
      <GlobalNavbar />
      <main className="fade-in-page">
        <Hero />
        <Highlights />
        <HomeCollections />
        <Testimonials />
        <InstagramSection />
      </main>
      <GlobalFooter
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />

      {/* --- PRIVACY POLICY MODAL --- */}
      {privacyOpen && (
        <div className="policy-modal">
          <div className="policy-content">
            <div className="p-6 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10">
              <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">Privacy Policy</h3>
              <button
                onClick={() => setPrivacyOpen(false)}
                className="text-[color:var(--foreground)]/50 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[color:var(--muted-foreground)] leading-relaxed text-left">
              <p>
                <strong>Effective Date:</strong> September 2025
              </p>
              <p>
                At Amra's Studio, we value the trust you place in us. This privacy policy outline
                summarizes the parameters under which customer data is gathered, handled, and
                processed.
              </p>
              <h4 className="font-serif text-lg text-[color:var(--foreground)] font-semibold mt-4">
                1. Information Gathered
              </h4>
              <p>
                To successfully fulfill order submissions and handle direct communications, we
                collect basic transactional parameters: Name, Phone / WhatsApp Number, Email
                Address, Shipping Address, and Pincode.
              </p>
              <h4 className="font-serif text-lg text-[color:var(--foreground)] font-semibold mt-4">
                2. Core Data Utilization
              </h4>
              <p>
                Data is utilized strictly to manage transactional pipelines: validating custom
                specifications, logging custom design files, and processing deliveries Pan-India.
              </p>
              <h4 className="font-serif text-lg text-[color:var(--foreground)] font-semibold mt-4">
                3. Data Sharing Constraints
              </h4>
              <p>
                Customer metrics and addresses are shared strictly with certified shipping and
                delivery carriers. Information is never distributed, leased, or sold to third-party
                institutions outside delivery logistics constraints.
              </p>
            </div>
            <div className="p-4 border-t border-[color:var(--border)] text-right">
              <button
                onClick={() => setPrivacyOpen(false)}
                className="btn-primary py-1.5 px-6 text-xs"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- TERMS & CONDITIONS MODAL --- */}
      {termsOpen && (
        <div className="policy-modal">
          <div className="policy-content">
            <div className="p-6 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10">
              <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">
                Terms & Conditions
              </h3>
              <button
                onClick={() => setTermsOpen(false)}
                className="text-[color:var(--foreground)]/50 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[color:var(--muted-foreground)] leading-relaxed text-left">
              <p>
                Please read the following guidelines that outline operations, design parameters, and
                refund logistics for Amra's Studio artisanal items.
              </p>
              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <strong>Artisanal Variances:</strong> Because our flowers are completely artisanal
                  and hand-shaped individually, minor visual variances relative to reference
                  inspiration imagery or catalogue preview images may naturally manifest.
                </li>
                <li>
                  <strong>Payment Clearing:</strong> Production pipelines commence strictly
                  following validated upfront payment clearings. We do not support Cash on Delivery
                  (COD) services.
                </li>
                <li>
                  <strong>Cancellation Limits:</strong> Cancellations or modification requests
                  cannot be granted or refunded once physical fabrication of the custom arrangement
                  is underway.
                </li>
                <li>
                  <strong>Transit Damage claims:</strong> Transit damage occurrences must be
                  documented via comprehensive unboxing photos and videos within 24 hours of arrival
                  to warrant return claims review. Evidence must show intact package label
                  parameters.
                </li>
              </ul>
            </div>
            <div className="p-4 border-t border-[color:var(--border)] text-right">
              <button
                onClick={() => setTermsOpen(false)}
                className="btn-primary py-1.5 px-6 text-xs"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
