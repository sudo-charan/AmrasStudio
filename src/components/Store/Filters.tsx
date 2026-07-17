import { Search } from "lucide-react";

interface FiltersProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedFlower: string;
  setSelectedFlower: (flower: string) => void;
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  priceRange: string;
  setPriceRange: (range: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

export default function Filters({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedFlower,
  setSelectedFlower,
  selectedColor,
  setSelectedColor,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
}: FiltersProps) {
  const CATEGORIES = [
    { id: "all", label: "All Categories" },
    { id: "bouquets", label: "Bouquets" },
    { id: "single", label: "Stems" },
    { id: "basket", label: "Baskets" },
    { id: "lamp", label: "Lamps" },
    { id: "custom", label: "Gift / Abstraction" },
    { id: "plushies", label: "Plushies" },
    { id: "accessories", label: "Accessories" },
  ];

  const FLOWERS = [
    { id: "all", label: "All Flowers" },
    { id: "Roses", label: "Roses" },
    { id: "Lilies", label: "Lilies" },
    { id: "Tulips", label: "Tulips" },
    { id: "Sunflowers", label: "Sunflowers" },
    { id: "Gerbera Daisies", label: "Gerbera" },
    { id: "Orchids", label: "Orchids" },
    { id: "Lavender", label: "Lavender" },
  ];

  const COLORS = [
    { id: "all", label: "All Colors" },
    { id: "Pink", label: "Pink" },
    { id: "Red", label: "Red" },
    { id: "Yellow", label: "Yellow" },
    { id: "White", label: "White" },
    { id: "Beige", label: "Beige" },
    { id: "Lavender", label: "Lavender" },
  ];

  const PRICES = [
    { id: "all", label: "Any Price" },
    { id: "under-500", label: "Under ₹500" },
    { id: "500-1500", label: "₹500 - ₹1,500" },
    { id: "1500-2500", label: "₹1,500 - ₹2,500" },
    { id: "over-2500", label: "Over ₹2,500" },
  ];

  const SORTS = [
    { id: "newest", label: "Newest Arrivals" },
    { id: "price-asc", label: "Price: Low to High" },
    { id: "price-desc", label: "Price: High to Low" },
    { id: "popularity", label: "Most Popular" },
  ];

  return (
    <div className="bg-white border border-[color:var(--border)] rounded-2xl p-6 space-y-6 shadow-sm text-left">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--muted-foreground)]" />
          <input
            type="text"
            placeholder="Search catalog products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[color:var(--ivory)]/40 border border-[color:var(--border)] rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left placeholder:text-[color:var(--muted-foreground)]/60"
          />
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
            Sort By:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs font-serif text-[color:var(--foreground)] focus:outline-none focus:border-[color:var(--olive)]"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Rows */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 border-t border-[color:var(--border)] pt-6">
        {/* Category */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-[color:var(--ivory)]/30 border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {/* Flower Type */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
            Flower Type
          </label>
          <select
            value={selectedFlower}
            onChange={(e) => setSelectedFlower(e.target.value)}
            className="w-full bg-[color:var(--ivory)]/30 border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
          >
            {FLOWERS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        {/* Color */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
            Color
          </label>
          <select
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            className="w-full bg-[color:var(--ivory)]/30 border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
          >
            {COLORS.map((col) => (
              <option key={col.id} value={col.id}>
                {col.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price range */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
            Price Range
          </label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full bg-[color:var(--ivory)]/30 border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
          >
            {PRICES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
