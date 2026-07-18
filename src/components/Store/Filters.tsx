interface FiltersProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export default function Filters({
  selectedCategory,
  setSelectedCategory,
}: FiltersProps) {
  const CATEGORIES = [
    { id: "all", label: "All Collections" },
    { id: "bouquets", label: "Bouquets" },
    { id: "single", label: "Single Stems" },
    { id: "custom", label: "Add-ons" },
  ];

  return (
    <div className="w-full shrink-0 flex flex-col gap-6 text-left font-serif">
      <div className="space-y-4">
        <h3 className="text-[10px] uppercase tracking-widest text-[color:var(--rose-deep)] font-semibold border-b border-[color:var(--border)]/50 pb-3">
          CATEGORY
        </h3>
        <div className="space-y-3 pt-2">
          {CATEGORIES.map((c) => {
            const isSelected = selectedCategory === c.id;
            return (
              <label
                key={c.id}
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => setSelectedCategory(c.id)}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center transition-colors ${
                    isSelected
                      ? "bg-[color:var(--rose-deep)] border-[color:var(--rose-deep)] text-white"
                      : "border-[color:var(--border)] bg-transparent group-hover:border-[color:var(--rose-deep)]/50"
                  }`}
                >
                  {isSelected && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-2.5 h-2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span className={`text-[13px] ${isSelected ? "text-[color:var(--foreground)]" : "text-[color:var(--muted-foreground)]"} transition-colors`}>
                  {c.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
