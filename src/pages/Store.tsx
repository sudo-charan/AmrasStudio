import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import heroImg from "@/assets/images/hero/hero.jpg";
import aboutImg from "@/assets/images/gallery/about.jpg";
import bridalImg from "@/assets/images/collections/bridal.jpg";
import singleImg from "@/assets/images/collections/single.jpg";
import basketImg from "@/assets/images/collections/basket.jpg";
import lampImg from "@/assets/images/collections/lamp.jpg";

import { useDatabase } from "../lib/store";
import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import BespokeCustomizer from "../components/sections/store/BespokeCustomizer";

const imageMap: Record<string, string> = {
  "bridal.jpg": bridalImg,
  "hero.jpg": heroImg,
  "single.jpg": singleImg,
  "basket.jpg": basketImg,
  "lamp.jpg": lampImg,
  "about.jpg": aboutImg,
};

export default function Store() {
  const { db } = useDatabase();
  const [searchParams, setSearchParams] = useSearchParams();

  const custom = searchParams.get("custom") === "true";
  const item = searchParams.get("item") || undefined;

  // Drawer & Tab States
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [selectedSilhouette, setSelectedSilhouette] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const [orderSent, setOrderSent] = useState(false);

  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Trigger customizer from URL search params
  useEffect(() => {
    if (custom) {
      openCustomizer(item);
      setSearchParams({}, { replace: true });
    }
  }, [custom, item, setSearchParams]);

  const openCustomizer = (preselectedItem?: string) => {
    if (preselectedItem) {
      setSelectedSilhouette(preselectedItem);
    } else {
      setSelectedSilhouette("");
    }
    setActiveStep(0);
    setOrderSent(false);
    setCustomizerOpen(true);
  };

  const filteredCatalog = db.catalog.filter((item) => {
    if (selectedCategory === "all") return item.category !== "addon";
    return item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)]">
      <GlobalNavbar />

      <main className="pt-28 pb-20 fade-in-page">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="label-eyebrow">Everlasting Stems & Arrangements</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[color:var(--foreground)]">
              The Digital Store
            </h1>
            <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed">
              Browse our handcrafted pipe cleaner catalogue. Every item is twisted from imported
              wire to last forever. Select a design below to request adjustments or submit a custom
              layout.
            </p>
            <div className="pt-4">
              <button
                onClick={() => openCustomizer()}
                className="btn-primary border-0 cursor-pointer"
              >
                Design Custom Bouquet
              </button>
            </div>
          </div>

          {/* Filtering Tab buttons */}
          <div className="mt-14 flex flex-wrap justify-center gap-2 border-b border-[color:var(--border)] pb-2">
            {[
              { id: "all", label: "All Products" },
              { id: "bouquets", label: "Bouquets" },
              { id: "single", label: "Stems" },
              { id: "basket", label: "Baskets" },
              { id: "lamp", label: "Lamps" },
              { id: "custom", label: "Bespoke abstraction" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`category-tab cursor-pointer ${selectedCategory === tab.id ? "active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Catalog grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCatalog.map((item) => {
              const imgPath = imageMap[item.image] || heroImg;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--stone)]/30">
                      <img
                        src={imgPath}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                      />
                      {!item.inStock && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="text-xs uppercase tracking-widest text-white bg-red-800 px-3 py-1 font-semibold rounded">
                            Out of Stock
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 space-y-2 text-left">
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-serif text-2xl text-[color:var(--foreground)]">
                          {item.title}
                        </h4>
                        <span className="font-serif font-bold text-sm text-[color:var(--rose-deep)]">
                          From ₹{item.basePrice}
                        </span>
                      </div>
                      <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-0 border-t border-[color:var(--border)] mt-4 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)]">
                      Craft: {item.turnaroundDays} Days
                    </span>
                    <button
                      onClick={() => openCustomizer(item.title)}
                      disabled={!item.inStock}
                      className="text-xs text-[color:var(--olive)] font-semibold flex items-center gap-1 hover:underline disabled:opacity-40 disabled:no-underline cursor-pointer border-0 bg-transparent"
                    >
                      Enquire / Customize <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <GlobalFooter
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />

      {/* --- CUSTOMIZER DRAWER SYSTEM --- */}
      <BespokeCustomizer
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        silhouette={selectedSilhouette}
        setSilhouette={setSelectedSilhouette}
        activeStep={activeStep}
        setActiveStep={setActiveStep}
        orderSent={orderSent}
        setOrderSent={setOrderSent}
      />
    </div>
  );
}
