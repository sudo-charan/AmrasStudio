import { CatalogItem } from "../../types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: CatalogItem[];
  imageMap: Record<string, string>;
  heroImg: string;
  onAddToCart: (item: CatalogItem, qty: number) => void;
}

export default function ProductGrid({
  products,
  imageMap,
  heroImg,
  onAddToCart,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 border border-dashed border-[color:var(--border)] rounded-2xl bg-white/10 mt-6">
        <p className="text-sm text-[color:var(--muted-foreground)]">
          No products found matching your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 mt-6">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          item={item}
          imageMap={imageMap}
          heroImg={heroImg}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
