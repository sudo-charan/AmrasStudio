import { useState, useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ShoppingBag, Sparkles, ShoppingCart as CartIcon } from "lucide-react";

import { useDatabase } from "../lib/store";
import { CatalogItem, CartItem } from "../types";
import GlobalNavbar from "../components/layout/GlobalNavbar";
import GlobalFooter from "../components/layout/GlobalFooter";
import ShopCollection from "../components/Store/ShopCollection";
import ShoppingCart from "../components/Store/ShoppingCart";
import { reconcileCart, safeQuantity } from "../utils/order";
import CustomizationWizard from "../components/Customization/CustomizationWizard";

// ─── Tab Definition ────────────────────────────────────────────────────
type StoreTab = "shop" | "customize";

export default function Store() {
  const { db, addInquiry, loading, error, refresh, configured } = useDatabase();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab: StoreTab =
    searchParams.get("tab") === "customize" || searchParams.get("custom") === "true"
      ? "customize"
      : "shop";
  const [cartLines, setCartLines] = useState<{ productId: string; quantity: number }[]>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("amras_cart_v2") || "[]");
      if (!Array.isArray(saved)) return [];
      return saved
        .filter(
          (line) => line && typeof line.productId === "string" && Number.isInteger(line.quantity),
        )
        .slice(0, 30);
    } catch {
      return [];
    }
  });
  const cartItems: CartItem[] = reconcileCart(
    cartLines.flatMap((line) => {
      const product = db.catalog.find((item) => item.id === line.productId);
      return product ? [{ product, quantity: line.quantity }] : [];
    }),
    db.catalog,
  );
  useEffect(() => {
    try {
      localStorage.setItem("amras_cart_v2", JSON.stringify(cartLines));
    } catch {
      /* private browsing: cart still works */
    }
  }, [cartLines]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = useCallback((item: CatalogItem, qty: number) => {
    if (!item.inStock) return;
    setCartLines((prev) => {
      const existing = prev.find((line) => line.productId === item.id);
      return existing
        ? prev.map((line) =>
            line.productId === item.id
              ? { ...line, quantity: safeQuantity(line.quantity + qty) }
              : line,
          )
        : [...prev, { productId: item.id, quantity: safeQuantity(qty) }].slice(0, 30);
    });
    setCartOpen(true);
  }, []);
  const handleUpdateQuantity = useCallback((productId: string, qty: number) => {
    setCartLines((prev) =>
      qty <= 0
        ? prev.filter((line) => line.productId !== productId)
        : prev.map((line) =>
            line.productId === productId ? { ...line, quantity: safeQuantity(qty) } : line,
          ),
    );
  }, []);
  const handleRemoveItem = useCallback(
    (productId: string) =>
      setCartLines((prev) => prev.filter((line) => line.productId !== productId)),
    [],
  );
  const handleClearCart = useCallback(() => setCartLines([]), []);
  const handleTabChange = (tab: StoreTab) => {
    setSearchParams(tab === "customize" ? { tab: "customize" } : {}, { replace: true });
    window.scrollTo({ top: 0, behavior: "auto" });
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

          {loading && (
            <p role="status" className="text-center py-4">
              Loading live catalog…
            </p>
          )}
          {error && (
            <div
              role="alert"
              className="text-center border border-red-200 rounded p-3 text-red-700"
            >
              Unable to refresh the studio catalog.{" "}
              <button onClick={() => void refresh()} className="underline">
                Retry
              </button>
            </div>
          )}
          {!configured && (
            <p className="text-xs text-center mb-4 text-[color:var(--muted-foreground)]">
              Orders are coordinated through WhatsApp. The shared ordering system is not yet
              available.
            </p>
          )}
          {cartLines.length !== cartItems.length && !loading && (
            <p role="status" className="text-xs text-center mb-4">
              Some saved items are no longer available and cannot be ordered.
            </p>
          )}
          {/* ──────── Active Section Content ──────── */}
          {activeTab === "shop" ? (
            <ShopCollection db={db} onAddToCart={handleAddToCart} />
          ) : (
            <div className="py-4">
              <CustomizationWizard catalogReady={!loading && !error} />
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
        onAddInquiry={addInquiry}
        catalogReady={!loading && !error}
      />

      <GlobalFooter />
    </div>
  );
}
