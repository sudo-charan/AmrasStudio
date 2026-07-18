import { useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { ShoppingBag, Sparkles, ShoppingCart as CartIcon } from "lucide-react";

import { useDatabase } from "../lib/store";
import { CatalogItem, CartItem, Inquiry } from "../types";
import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import ShopCollection from "../components/Store/ShopCollection";
import ShoppingCart from "../components/Store/ShoppingCart";
import CustomizationWizard from "../components/Customization/CustomizationWizard";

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
            <ShopCollection db={db} onAddToCart={handleAddToCart} />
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
      />

      <GlobalFooter onOpenPrivacy={() => {}} onOpenTerms={() => {}} />
    </div>
  );
}
