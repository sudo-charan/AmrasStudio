import { useState } from "react";
import { Plus, Minus, ShoppingBag, Eye, X } from "lucide-react";
import { useDialog } from "../../utils/useDialog";
import { CatalogItem } from "../../types";
import { formatCurrency } from "../../utils";
import { resolveCatalogImage } from "../../lib/catalogImages";

interface ProductCardProps {
  item: CatalogItem;
  onAddToCart: (item: CatalogItem, qty: number) => void;
}

export default function ProductCard({ item, onAddToCart }: ProductCardProps) {
  const [qty, setQty] = useState(1);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const dialogRef = useDialog(quickViewOpen, () => setQuickViewOpen(false));
  const imgPath = resolveCatalogImage(item.image);

  const handleIncrement = () => setQty((prev) => Math.min(99, prev + 1));
  const handleDecrement = () => setQty((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAdd = () => {
    if (!item.inStock) return;
    setQuickViewOpen(false);
    onAddToCart(item, qty);
    setQty(1);
  };

  return (
    <>
      <div className="bg-transparent group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--stone)]/30 rounded-xl">
            <img
              loading="lazy"
              decoding="async"
              src={imgPath}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-3 right-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100 transition-opacity">
              <button
                onClick={() => setQuickViewOpen(true)}
                className="bg-white/95 text-[color:var(--foreground)] p-2 rounded-full shadow hover:bg-[color:var(--rose-deep)] hover:text-white transition-colors cursor-pointer"
                title="Quick View"
                aria-label={`View ${item.title}`}
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
            {!item.inStock && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-xs uppercase tracking-widest text-white bg-red-800 px-3 py-1 font-semibold rounded">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
          <div className="pt-3 space-y-1 text-left">
            <div className="flex flex-col gap-0.5">
              <h4 className="font-serif text-[15px] font-medium text-[color:var(--foreground)] truncate">
                {item.title}
              </h4>
              <span className="font-serif font-bold text-sm text-[color:var(--rose-deep)]">
                {formatCurrency(item.basePrice)}
              </span>
            </div>
            <p className="text-[10px] text-[color:var(--muted-foreground)] leading-relaxed line-clamp-2 min-h-[2rem]">
              {item.desc}
            </p>
          </div>
        </div>

        <div className="pt-2 mt-2 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-medium">
              {item.inStock ? "In Stock" : "Sold Out"}
            </span>

            {item.inStock && (
              <div className="flex items-center border border-[color:var(--border)] rounded-md overflow-hidden bg-[color:var(--ivory)]/50">
                <button
                  aria-label="Decrease quantity"
                  onClick={handleDecrement}
                  className="px-1.5 sm:px-2 py-1 text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] hover:bg-white/80 transition-colors border-0 cursor-pointer bg-transparent"
                >
                  <Minus className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </button>
                <span className="px-1 sm:px-2 text-[10px] sm:text-xs font-semibold select-none w-5 sm:w-6 text-center">
                  {qty}
                </span>
                <button
                  aria-label="Increase quantity"
                  onClick={handleIncrement}
                  className="px-1.5 sm:px-2 py-1 text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] hover:bg-white/80 transition-colors border-0 cursor-pointer bg-transparent"
                >
                  <Plus className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleAdd}
            disabled={!item.inStock}
            className="w-full btn-primary border-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 text-[10px] sm:text-xs tracking-wider whitespace-nowrap px-1"
          >
            <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span className="truncate">Add to Cart</span>
          </button>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in"
        >
          <div className="bg-[color:var(--ivory)] border border-[color:var(--border)] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] md:max-h-none">
            <button
              aria-label="Close product details"
              onClick={() => setQuickViewOpen(false)}
              className="absolute top-4 right-4 z-10 text-[color:var(--foreground)]/60 hover:text-black cursor-pointer border-0 bg-transparent"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="w-full md:w-1/2 aspect-[4/3] md:aspect-square bg-white relative">
              <img
                loading="lazy"
                decoding="async"
                src={imgPath}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              {!item.inStock && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-xs uppercase tracking-widest text-white bg-red-800 px-3 py-1 font-semibold rounded">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            <div className="w-full md:w-1/2 p-8 flex flex-col justify-between text-left overflow-y-auto">
              <div className="space-y-4">
                <div>
                  <span className="label-eyebrow text-[10px]">{item.category}</span>
                  <h3 className="font-serif text-3xl text-[color:var(--rose-deep)] mt-1">
                    {item.title}
                  </h3>
                  <div className="text-xl font-serif font-bold text-[color:var(--foreground)] mt-2">
                    {formatCurrency(item.basePrice)}
                  </div>
                </div>

                <div className="border-t border-[color:var(--border)] pt-4 space-y-2">
                  <h5 className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                    Description
                  </h5>
                  <p className="text-xs leading-relaxed text-[color:var(--foreground)]/80">
                    {item.desc}
                  </p>
                </div>

                <div className="border-t border-[color:var(--border)] pt-4 grid grid-cols-2 gap-4 text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                  <div>
                    Turnaround:{" "}
                    <span className="text-[color:var(--foreground)] font-bold">
                      {item.turnaroundDays} Days
                    </span>
                  </div>
                  <div>
                    Category:{" "}
                    <span className="text-[color:var(--foreground)] font-bold">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-[color:var(--border)] pt-6 mt-6 space-y-4">
                {item.inStock && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[color:var(--foreground)]">
                      Quantity:
                    </span>
                    <div className="flex items-center border border-[color:var(--border)] rounded-lg overflow-hidden bg-white">
                      <button
                        aria-label="Decrease quantity"
                        onClick={handleDecrement}
                        className="px-3 py-1.5 text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] hover:bg-stone-100 transition-colors border-0 cursor-pointer bg-transparent"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-4 text-sm font-semibold select-none w-8 text-center">
                        {qty}
                      </span>
                      <button
                        aria-label="Increase quantity"
                        onClick={handleIncrement}
                        className="px-3 py-1.5 text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] hover:bg-stone-100 transition-colors border-0 cursor-pointer bg-transparent"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleAdd}
                  disabled={!item.inStock}
                  className="w-full btn-primary border-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 py-3 text-xs tracking-wider"
                >
                  <ShoppingBag className="h-4 w-4" /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
