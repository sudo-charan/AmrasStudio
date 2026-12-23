interface FiltersProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}
const CATEGORIES = [
  { id: "all", label: "All collections" },
  { id: "bouquets", label: "Bouquets" },
  { id: "single", label: "Single stems" },
  { id: "basket", label: "Baskets" },
  { id: "lamp", label: "Floral lamps" },
  { id: "custom", label: "Custom arrangements" },
  { id: "plushies", label: "Plushies" },
  { id: "accessories", label: "Accessories" },
  { id: "addon", label: "Other add-ons" },
];
export default function Filters({ selectedCategory, setSelectedCategory }: FiltersProps) {
  return (
    <fieldset className="w-full shrink-0 text-left font-serif space-y-3">
      <legend className="text-xs tracking-widest uppercase text-[color:var(--rose-deep)]">
        Category
      </legend>
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
        {CATEGORIES.map((c) => (
          <label key={c.id} className="flex gap-2 items-center cursor-pointer text-sm">
            <input
              type="radio"
              name="catalog-category"
              checked={selectedCategory === c.id}
              onChange={() => setSelectedCategory(c.id)}
              className="accent-[color:var(--rose-deep)]"
            />
            {c.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
