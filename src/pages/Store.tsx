import { useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { ShoppingBag, Sparkles, ShoppingCart as CartIcon } from "lucide-react";

// Hero / gallery images
import heroImg from "@/assets/images/hero/hero.jpg";

// Legacy named images still used in DB entries
import bridalImg from "@/assets/images/collections/bridal.jpg";
import singleImg from "@/assets/images/collections/single.jpg";
import basketImg from "@/assets/images/collections/basket.jpg";
import lampImg from "@/assets/images/collections/lamp.jpg";

// Real product photography
import img_1 from "@/assets/images/collections/20251103_180644.jpg";
import img_2 from "@/assets/images/collections/20251103_180705(0)(1).jpg";
import img_3 from "@/assets/images/collections/20251114_171304.jpg";
import img_4 from "@/assets/images/collections/20251128_092317.jpg";
import img_5 from "@/assets/images/collections/20251201_165332.jpg";
import img_6 from "@/assets/images/collections/20251219_113819.jpg";
import img_7 from "@/assets/images/collections/20260103_112701.jpg";
import img_8 from "@/assets/images/collections/20260326_191457.jpg";
import img_9 from "@/assets/images/collections/20260327_101000.jpg";
import img_10 from "@/assets/images/collections/20260330_093113.jpg";
import img_11 from "@/assets/images/collections/20260330_093128.jpg";
import img_12 from "@/assets/images/collections/20260424_155841.jpg";
import img_13 from "@/assets/images/collections/20260429_172500.jpg";
import img_14 from "@/assets/images/collections/20260429_180635(0)(1).jpg";
import img_15 from "@/assets/images/collections/20260503_185611.jpg";
import img_16 from "@/assets/images/collections/20260505_171127(2).jpg";
import img_17 from "@/assets/images/collections/20260507_170750(0)(1).jpg";
import img_18 from "@/assets/images/collections/20260507_170750(0)(2).jpg";
import img_19 from "@/assets/images/collections/20260606_164004.jpg";
import img_20 from "@/assets/images/collections/20260621_095221(0)(1).jpg";
import img_21 from "@/assets/images/collections/20260621_104812.jpg";
import img_22 from "@/assets/images/collections/20260703_184254.jpg";
import img_23 from "@/assets/images/collections/20260708_184537.jpg";
import img_24 from "@/assets/images/collections/20260708_184549.jpg";
import img_25 from "@/assets/images/collections/20260710_111755(0).jpg";
import img_26 from "@/assets/images/collections/20260714_104550.jpg";
import img_27 from "@/assets/images/collections/20260715_155908.jpg";
import img_28 from "@/assets/images/collections/20260715_155950.jpg";
import img_29 from "@/assets/images/collections/20260715_160111.jpg";
import img_30 from "@/assets/images/collections/20260715_160112.jpg";
import img_31 from "@/assets/images/collections/20260715_160333.jpg";
import img_32 from "@/assets/images/collections/20260715_160352.jpg";
import img_33 from "@/assets/images/collections/20260715_160436.jpg";
import img_34 from "@/assets/images/collections/20260715_164938.jpg";
import img_35 from "@/assets/images/collections/20260715_181606.jpg";
import img_36 from "@/assets/images/collections/20260715_182002.jpg";
import img_37 from "@/assets/images/collections/20260716_180715.jpg";
import img_38 from "@/assets/images/collections/20260716_181031.jpg";
import img_39 from "@/assets/images/collections/20260716_182555.jpg";
import img_40 from "@/assets/images/collections/20260716_182749.jpg";

import { useDatabase } from "../lib/store";
import { CatalogItem, CartItem, Inquiry } from "../types";
import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import ShopCollection from "../components/Store/ShopCollection";
import ShoppingCart from "../components/Store/ShoppingCart";
import CustomizationWizard from "../components/Customization/CustomizationWizard";

// ─── Image Mapping ─────────────────────────────────────────────────────
// Maps both the legacy filenames (in DB) and the new real-photo filenames
const imageMap: Record<string, string> = {
  // Legacy named
  "bridal.jpg": bridalImg,
  "single.jpg": singleImg,
  "basket.jpg": basketImg,
  "lamp.jpg": lampImg,
  "hero.jpg": heroImg,
  // Real product photos mapped by file basename
  "20251103_180644.jpg": img_1,
  "20251103_180705(0)(1).jpg": img_2,
  "20251114_171304.jpg": img_3,
  "20251128_092317.jpg": img_4,
  "20251201_165332.jpg": img_5,
  "20251219_113819.jpg": img_6,
  "20260103_112701.jpg": img_7,
  "20260326_191457.jpg": img_8,
  "20260327_101000.jpg": img_9,
  "20260330_093113.jpg": img_10,
  "20260330_093128.jpg": img_11,
  "20260424_155841.jpg": img_12,
  "20260429_172500.jpg": img_13,
  "20260429_180635(0)(1).jpg": img_14,
  "20260503_185611.jpg": img_15,
  "20260505_171127(2).jpg": img_16,
  "20260507_170750(0)(1).jpg": img_17,
  "20260507_170750(0)(2).jpg": img_18,
  "20260606_164004.jpg": img_19,
  "20260621_095221(0)(1).jpg": img_20,
  "20260621_104812.jpg": img_21,
  "20260703_184254.jpg": img_22,
  "20260708_184537.jpg": img_23,
  "20260708_184549.jpg": img_24,
  "20260710_111755(0).jpg": img_25,
  "20260714_104550.jpg": img_26,
  "20260715_155908.jpg": img_27,
  "20260715_155950.jpg": img_28,
  "20260715_160111.jpg": img_29,
  "20260715_160112.jpg": img_30,
  "20260715_160333.jpg": img_31,
  "20260715_160352.jpg": img_32,
  "20260715_160436.jpg": img_33,
  "20260715_164938.jpg": img_34,
  "20260715_181606.jpg": img_35,
  "20260715_182002.jpg": img_36,
  "20260716_180715.jpg": img_37,
  "20260716_181031.jpg": img_38,
  "20260716_182555.jpg": img_39,
  "20260716_182749.jpg": img_40,
};

// ─── Tab Definition ────────────────────────────────────────────────────
type StoreTab = "shop" | "customize";

export default function Store() {
  const { db, addInquiry } = useDatabase();
  const [searchParams, setSearchParams] = useSearchParams();

  // Restore tab from URL parameter for deep-linking
  const initialTab = searchParams.get("tab") === "customize" ? "customize" : "shop";
  const [activeTab, setActiveTab] = useState<StoreTab>(initialTab);

  // Shopping Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("amras_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  const persistCart = (items: CartItem[]) => {
    localStorage.setItem("amras_cart", JSON.stringify(items));
  };

  const handleAddToCart = useCallback((item: CatalogItem, qty: number) => {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.product.id === item.id);
      let next: CartItem[];
      if (existing) {
        next = prev.map((c) =>
          c.product.id === item.id ? { ...c, quantity: Math.min(c.quantity + qty, 99) } : c,
        );
      } else {
        next = [...prev, { product: item, quantity: qty }];
      }
      persistCart(next);
      return next;
    });
    setCartOpen(true);
  }, []);

  const handleUpdateQuantity = useCallback((productId: string, qty: number) => {
    setCartItems((prev) => {
      const next =
        qty <= 0
          ? prev.filter((c) => c.product.id !== productId)
          : prev.map((c) =>
              c.product.id === productId ? { ...c, quantity: Math.min(qty, 99) } : c,
            );
      persistCart(next);
      return next;
    });
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setCartItems((prev) => {
      const next = prev.filter((c) => c.product.id !== productId);
      persistCart(next);
      return next;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    localStorage.removeItem("amras_cart");
    setCartItems([]);
  }, []);

  const handleAddInquiry = (inquiry: Inquiry) => {
    addInquiry(inquiry);
  };

  const handleTabChange = (tab: StoreTab) => {
    setActiveTab(tab);
    setSearchParams(tab === "customize" ? { tab: "customize" } : {}, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cartCount = cartItems.reduce((acc, c) => acc + c.quantity, 0);

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)]">
      <GlobalNavbar />

      <main className="pt-28 pb-20 fade-in-page">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* ──────── Page Header ──────── */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="label-eyebrow">Everlasting Pipe Cleaner Creations</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[color:var(--foreground)]">
              The Atelier
            </h1>
            <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed max-w-xl mx-auto">
              Shop handcrafted creations from our curated catalog, or design your dream bouquet with
              a guided bespoke experience — delivered to your door.
            </p>
          </div>

          {/* ──────── Premium Section Selector ──────── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-14">
            {/* Shop Collection Card */}
            <button
              onClick={() => handleTabChange("shop")}
              className={`store-section-card group text-left cursor-pointer ${
                activeTab === "shop" ? "store-section-card--active" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`store-section-icon ${activeTab === "shop" ? "bg-[color:var(--rose-deep)] text-white" : "bg-[color:var(--stone)] text-[color:var(--rose-deep)]"}`}
                >
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)] font-semibold">
                    Option 1
                  </span>
                  <h3 className="font-serif text-xl mt-0.5 group-hover:text-[color:var(--rose-deep)] transition-colors">
                    🌸 Shop Collection
                  </h3>
                  <p className="text-[11px] text-[color:var(--muted-foreground)] mt-1.5 leading-relaxed">
                    Browse our ready-made catalog, filter by style, and add items straight to your
                    shopping bag.
                  </p>
                </div>
              </div>
            </button>

            {/* Customize Bouquet Card */}
            <button
              onClick={() => handleTabChange("customize")}
              className={`store-section-card group text-left cursor-pointer ${
                activeTab === "customize" ? "store-section-card--active" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`store-section-icon ${activeTab === "customize" ? "bg-[color:var(--olive)] text-white" : "bg-[color:var(--stone)] text-[color:var(--olive)]"}`}
                >
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)] font-semibold">
                    Option 2
                  </span>
                  <h3 className="font-serif text-xl mt-0.5 group-hover:text-[color:var(--olive)] transition-colors">
                    ✨ Customize Your Bouquet
                  </h3>
                  <p className="text-[11px] text-[color:var(--muted-foreground)] mt-1.5 leading-relaxed">
                    Design a bespoke arrangement step by step — flowers, colors, wrapping, lights,
                    and more.
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* ──────── Tab Divider & Active Indicator ──────── */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-[color:var(--border)]" />
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold text-[color:var(--muted-foreground)]">
              {activeTab === "shop" ? (
                <>
                  <ShoppingBag className="h-3.5 w-3.5 text-[color:var(--rose-deep)]" /> Shop
                  Collection
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-[color:var(--olive)]" /> Customize Your
                  Bouquet
                </>
              )}
            </div>
            <div className="h-px flex-1 bg-[color:var(--border)]" />
          </div>

          {/* ──────── Active Section Content ──────── */}
          {activeTab === "shop" ? (
            <ShopCollection
              db={db}
              imageMap={imageMap}
              heroImg={heroImg}
              onAddToCart={handleAddToCart}
            />
          ) : (
            <div className="py-4">
              <CustomizationWizard />
            </div>
          )}
        </div>
      </main>

      {/* ──────── Floating Cart Button (visible when cart has items) ──────── */}
      {cartCount > 0 && activeTab === "shop" && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-8 right-8 z-40 flex items-center gap-2 bg-[color:var(--rose-deep)] text-white rounded-full px-5 py-3 shadow-2xl shadow-[color:var(--rose-deep)]/30 hover:bg-[color:var(--rose)] transition-all border-0 cursor-pointer animate-fade-in"
        >
          <CartIcon className="h-4.5 w-4.5" />
          <span className="text-xs font-semibold tracking-wide">Bag</span>
          <span className="bg-white text-[color:var(--rose-deep)] text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cartCount}
          </span>
        </button>
      )}

      {/* ──────── Shopping Cart Drawer ──────── */}
      <ShoppingCart
        cartItems={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        whatsappNumber={db.settings.whatsappNumber}
        onAddInquiry={handleAddInquiry}
        imageMap={imageMap}
        heroImg={heroImg}
      />

      <GlobalFooter onOpenPrivacy={() => {}} onOpenTerms={() => {}} />
    </div>
  );
}
