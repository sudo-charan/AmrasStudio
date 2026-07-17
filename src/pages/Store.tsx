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
import img_3 from "@/assets/images/collections/20251114_171304.jpg";
import img_4 from "@/assets/images/collections/20251128_092317.jpg";
import img_12 from "@/assets/images/collections/20260424_155841.jpg";
import img_13 from "@/assets/images/collections/20260429_172500.jpg";
import img_29 from "@/assets/images/collections/20260715_160111.jpg";
import img_30 from "@/assets/images/collections/20260715_160112.jpg";
import img_31 from "@/assets/images/collections/20260715_160333.jpg";
import img_32 from "@/assets/images/collections/20260715_160352.jpg";
import img_33 from "@/assets/images/collections/20260715_160436.jpg";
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
const rawImageMap: Record<string, string> = {
  // Legacy named
  "bridal.jpg": bridalImg,
  "single.jpg": singleImg,
  "basket.jpg": basketImg,
  "lamp.jpg": lampImg,
  "hero.jpg": heroImg,
  // Real product photos mapped by file basename
  "20251103_180644.jpg": img_1,
  "20251114_171304.jpg": img_3,
  "20251128_092317.jpg": img_4,
  "20260424_155841.jpg": img_12,
  "20260429_172500.jpg": img_13,
  "20260715_160111.jpg": img_29,
  "20260715_160112.jpg": img_30,
  "20260715_160333.jpg": img_31,
  "20260715_160352.jpg": img_32,
  "20260715_160436.jpg": img_33,
  "20260716_181031.jpg": img_38,
  "20260716_182555.jpg": img_39,
  "20260716_182749.jpg": img_40,
};

// Fallback to heroImg if image is missing from filesystem
const imageMap = new Proxy(rawImageMap, {
  get: (target, prop: string) => {
    return target[prop] || heroImg;
  }
});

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
          <div className="flex bg-white/60 border border-[color:var(--border)] rounded-full p-1.5 max-w-sm mx-auto mb-14 shadow-sm backdrop-blur-sm">
            <button
              onClick={() => handleTabChange("shop")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 border-0 cursor-pointer ${
                activeTab === "shop"
                  ? "bg-[color:var(--rose-deep)] text-white shadow-md scale-[1.02]"
                  : "bg-transparent text-[color:var(--muted-foreground)] hover:bg-white/80 hover:text-[color:var(--foreground)]"
              }`}
            >
              <ShoppingBag className="h-4 w-4" /> Shop Catalog
            </button>
            <button
              onClick={() => handleTabChange("customize")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 border-0 cursor-pointer ${
                activeTab === "customize"
                  ? "bg-[color:var(--olive)] text-white shadow-md scale-[1.02]"
                  : "bg-transparent text-[color:var(--muted-foreground)] hover:bg-white/80 hover:text-[color:var(--foreground)]"
              }`}
            >
              <Sparkles className="h-4 w-4" /> Customize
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
