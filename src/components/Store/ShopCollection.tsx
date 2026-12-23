import { useState } from "react";
import { CatalogItem, LocalDatabase } from "../../types";
import Filters from "./Filters";
import ProductGrid from "./ProductGrid";

interface ShopCollectionProps {
  db: LocalDatabase;
  onAddToCart: (item: CatalogItem, qty: number) => void;
}

export default function ShopCollection({ db, onAddToCart }: ShopCollectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  const SORTS = [
    { id: "newest", label: "NEWEST" },
    { id: "price-asc", label: "PRICE: LOW TO HIGH" },
    { id: "price-desc", label: "PRICE: HIGH TO LOW" },
  ];

  // Filtering Logic
  const filteredProducts = db.catalog
    .filter(
      (item) =>
        (selectedCategory === "all" || item.category === selectedCategory) &&
        (!onlyAvailable || item.inStock) &&
        `${item.title} ${item.desc} ${item.flowers?.join(" ") || ""} ${item.colors?.join(" ") || ""}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.basePrice - b.basePrice;
      if (sortBy === "price-desc") return b.basePrice - a.basePrice;
      const dateA = a.created ? new Date(a.created).getTime() : 0;
      const dateB = b.created ? new Date(b.created).getTime() : 0;
      return dateB - dateA;
    });

  return (
    <div className="flex flex-col lg:flex-row gap-10 items-start animate-fade-in py-4">
      {/* Sidebar Filters */}
      <div className="w-full lg:w-48 xl:w-56 shrink-0 lg:sticky lg:top-24 pt-1">
        <Filters selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      </div>

      {/* Main Content */}
      <div className="flex-1 w-full">
        <div className="flex flex-wrap gap-3 mb-4 items-center">
          <label className="flex-1 min-w-40">
            <span className="sr-only">Search collection</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search flowers, colors, bouquets…"
              className="w-full px-3 py-2 rounded-xl border border-[color:var(--border)] bg-white text-sm"
            />
          </label>
          <label className="text-sm flex items-center gap-2">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
            />{" "}
            In stock only
          </label>
        </div>
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-3 border-b border-[color:var(--border)]/50 gap-4">
          <span className="italic text-[color:var(--muted-foreground)] font-serif text-[15px]">
            Showing {filteredProducts.length} exquisite blooms
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
              SORT BY:
            </span>
            <select
              aria-label="Sort catalog"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none text-[10px] uppercase tracking-wider font-semibold text-[color:var(--foreground)] focus:outline-none cursor-pointer hover:text-[color:var(--rose-deep)] transition-colors p-0"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} onAddToCart={onAddToCart} />
      </div>
    </div>
  );
}
