import { Check, Plus, Minus, Upload } from "lucide-react";
import { CatalogItem } from "../../types";

interface WizardStepsProps {
  activeStep: number;
  addonPrices: { lights: number | null; pearls: number | null; plushie: number | null };
  catalog: CatalogItem[];
  silhouette: string;
  setSilhouette: (s: string) => void;
  FLOWERS: { name: string; desc: string }[];
  selectedFlowers: string[];
  onFlowerToggle: (name: string) => void;
  quantity: number;
  setQuantity: (q: number) => void;
  customColors: string;
  setCustomColors: (c: string) => void;
  wrapType: string;
  setWrapType: (w: string) => void;
  hasLights: boolean;
  setHasLights: (l: boolean) => void;
  hasPearls: boolean;
  setHasPearls: (p: boolean) => void;
  hasPlushie: boolean;
  setHasPlushie: (p: boolean) => void;
  customNote: string;
  setCustomNote: (n: string) => void;
  customRequest: string;
  setCustomRequest: (r: string) => void;
  inspirationImage: string | null;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function WizardSteps({
  activeStep,
  addonPrices,
  catalog,
  silhouette,
  setSilhouette,
  FLOWERS,
  selectedFlowers,
  onFlowerToggle,
  quantity,
  setQuantity,
  customColors,
  setCustomColors,
  wrapType,
  setWrapType,
  hasLights,
  setHasLights,
  hasPearls,
  setHasPearls,
  hasPlushie,
  setHasPlushie,
  customNote,
  setCustomNote,
  customRequest,
  setCustomRequest,
  inspirationImage,
  onFileUpload,
}: WizardStepsProps) {
  // Step 1: Silhouette Choice
  if (activeStep === 0) {
    return (
      <div className="space-y-4 text-left animate-fade-in">
        <h4 className="font-serif text-xl font-semibold">Choose Silhouette</h4>
        <div className="grid grid-cols-1 gap-3 max-h-[50vh] overflow-y-auto pr-2">
          {catalog
            .filter((c) => c.inStock && !["addon", "accessories", "plushies"].includes(c.category))
            .map((item) => (
              <button
                type="button"
                aria-pressed={silhouette === item.id}
                key={item.id}
                onClick={() => setSilhouette(item.id)}
                className={`selection-card flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${
                  silhouette === item.id
                    ? "border-[color:var(--olive)] bg-[color:var(--olive)]/5 shadow-sm"
                    : "border-[color:var(--border)] bg-white hover:bg-stone-50"
                }`}
              >
                <div className="text-left flex-1 pr-4">
                  <h5 className="font-serif text-lg font-medium">{item.title}</h5>
                  <p className="text-xs text-[color:var(--muted-foreground)] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="font-serif font-bold text-sm text-[color:var(--rose-deep)] shrink-0">
                  From ₹{item.basePrice}
                </span>
              </button>
            ))}
        </div>
      </div>
    );
  }

  // Step 2: Choose Flowers
  if (activeStep === 1) {
    return (
      <div className="space-y-4 text-left animate-fade-in">
        <div>
          <h4 className="font-serif text-xl font-semibold">Select Flowers</h4>
          <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
            Choose as many flowers as you like. We will weave them into your design.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[50vh] overflow-y-auto pr-2">
          {FLOWERS.map((flower) => {
            const selected = selectedFlowers.includes(flower.name);
            return (
              <button
                type="button"
                aria-pressed={selected}
                key={flower.name}
                onClick={() => onFlowerToggle(flower.name)}
                className={`selection-card flex items-center gap-3 p-3.5 border rounded-xl cursor-pointer transition-all ${
                  selected
                    ? "border-[color:var(--olive)] bg-[color:var(--olive)]/5"
                    : "border-[color:var(--border)] bg-white hover:bg-stone-50"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    selected
                      ? "border-[color:var(--olive)] bg-[color:var(--olive)] text-white"
                      : "border-[color:var(--border)] bg-white"
                  }`}
                >
                  {selected && <Check className="h-3 w-3 stroke-[3]" />}
                </div>
                <div className="text-left leading-tight">
                  <h5 className="font-serif text-sm font-semibold">{flower.name}</h5>
                  <p className="text-[10px] text-[color:var(--muted-foreground)] mt-0.5">
                    {flower.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Step 3: Quantity Selector
  if (activeStep === 2) {
    return (
      <div className="space-y-6 text-left animate-fade-in py-6">
        <div className="text-center max-w-sm mx-auto space-y-4">
          <h4 className="font-serif text-2xl font-semibold text-[color:var(--rose-deep)]">
            Bouquet Quantity
          </h4>
          <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
            How many matching custom arrangements would you like to request?
          </p>
          <div className="flex items-center justify-center gap-6 pt-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-12 h-12 rounded-full border border-[color:var(--border)] flex items-center justify-center text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] hover:bg-white shadow-sm transition-colors cursor-pointer bg-transparent"
            >
              <Minus className="h-5 w-5" />
            </button>
            <span className="font-serif text-4xl font-bold w-16 text-center select-none">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(Math.min(99, quantity + 1))}
              className="w-12 h-12 rounded-full border border-[color:var(--border)] flex items-center justify-center text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] hover:bg-white shadow-sm transition-colors cursor-pointer bg-transparent"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 4: Color Palette
  if (activeStep === 3) {
    return (
      <div className="space-y-4 text-left animate-fade-in py-2">
        <div>
          <h4 className="font-serif text-xl font-semibold">Choose Color Theme</h4>
          <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
            Specify the color combinations you wish (e.g., Pastel Pink, Butter Yellow, Lavender).
          </p>
        </div>
        <textarea
          placeholder="E.g., Pastel blue petals with soft cream wrappers and white ribbon..."
          value={customColors}
          onChange={(e) => setCustomColors(e.target.value)}
          className="w-full bg-white border border-[color:var(--border)] rounded-2xl p-4 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none"
          rows={5}
        />
      </div>
    );
  }

  // Step 5: Wrapping Type
  if (activeStep === 4) {
    const WRAPPINGS = [
      { id: "Handmade Paper", desc: "Fine texturized Korean craft sheets." },
      { id: "Soft Mesh Wrap", desc: "Delicate airy mesh overlaying the stems." },
      { id: "Premium Tulle", desc: "Puffy tulle borders in matching tones." },
      { id: "Vintage Newsprint", desc: "Editorial newsprint sheets for vintage charm." },
      { id: "None", desc: "Left raw or inside vases/cups." },
    ];
    return (
      <div className="space-y-4 text-left animate-fade-in">
        <h4 className="font-serif text-xl font-semibold">Select Wrapping Wrap</h4>
        <div className="space-y-2.5">
          {WRAPPINGS.map((wrap) => {
            const selected = wrapType === wrap.id;
            return (
              <div
                key={wrap.id}
                onClick={() => setWrapType(wrap.id)}
                className={`selection-card flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
                  selected
                    ? "border-[color:var(--olive)] bg-[color:var(--olive)]/5"
                    : "border-[color:var(--border)] bg-white hover:bg-stone-50"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    selected
                      ? "border-[color:var(--olive)] text-[color:var(--olive)]"
                      : "border-[color:var(--border)] bg-white"
                  }`}
                >
                  {selected && <div className="w-2 h-2 rounded-full bg-[color:var(--olive)]" />}
                </div>
                <div className="text-left leading-tight">
                  <h5 className="font-serif text-sm font-semibold">{wrap.id}</h5>
                  <p className="text-[10px] text-[color:var(--muted-foreground)] mt-0.5">
                    {wrap.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Step 6: Fairy Lights Add-on
  if (activeStep === 5) {
    return (
      <div className="space-y-4 text-left animate-fade-in py-4">
        <div className="text-center max-w-sm mx-auto space-y-6">
          <h4 className="font-serif text-2xl font-semibold text-[color:var(--rose-deep)]">
            Warm Fairy Lights?
          </h4>
          <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
            Would you like us to weave a delicate string of battery-powered LED fairy lights into
            the bouquet wrap?
          </p>
          <div className="flex justify-center gap-4">
            <button
              disabled={addonPrices.lights === null}
              onClick={() => setHasLights(true)}
              className={`flex-1 py-4 border rounded-xl font-serif text-sm cursor-pointer transition-all ${
                hasLights
                  ? "border-[color:var(--olive)] bg-[color:var(--olive)]/5 font-bold text-[color:var(--olive)]"
                  : "border-[color:var(--border)] bg-white hover:bg-stone-50"
              }`}
            >
              {addonPrices.lights === null ? "Unavailable" : `Yes (+₹${addonPrices.lights})`}
            </button>
            <button
              onClick={() => setHasLights(false)}
              className={`flex-1 py-4 border rounded-xl font-serif text-sm cursor-pointer transition-all ${
                !hasLights
                  ? "border-[color:var(--border)] bg-stone-100 font-bold"
                  : "border-[color:var(--border)] bg-white hover:bg-stone-50"
              }`}
            >
              No, keep raw
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 7: Pearls Embellishment Add-on
  if (activeStep === 6) {
    return (
      <div className="space-y-4 text-left animate-fade-in py-4">
        <div className="text-center max-w-sm mx-auto space-y-6">
          <h4 className="font-serif text-2xl font-semibold text-[color:var(--rose-deep)]">
            Faux Pearl Strings?
          </h4>
          <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
            Would you like us to loop delicate strings of glossy faux pearls around your bouquet
            stems?
          </p>
          <div className="flex justify-center gap-4">
            <button
              disabled={addonPrices.pearls === null}
              onClick={() => setHasPearls(true)}
              className={`flex-1 py-4 border rounded-xl font-serif text-sm cursor-pointer transition-all ${
                hasPearls
                  ? "border-[color:var(--olive)] bg-[color:var(--olive)]/5 font-bold text-[color:var(--olive)]"
                  : "border-[color:var(--border)] bg-white hover:bg-stone-50"
              }`}
            >
              {addonPrices.pearls === null ? "Unavailable" : `Yes (+₹${addonPrices.pearls})`}
            </button>
            <button
              onClick={() => setHasPearls(false)}
              className={`flex-1 py-4 border rounded-xl font-serif text-sm cursor-pointer transition-all ${
                !hasPearls
                  ? "border-[color:var(--border)] bg-stone-100 font-bold"
                  : "border-[color:var(--border)] bg-white hover:bg-stone-50"
              }`}
            >
              No, thank you
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 8: Personalized Note
  if (activeStep === 7) {
    return (
      <div className="space-y-4 text-left animate-fade-in py-2">
        <div>
          <h4 className="font-serif text-xl font-semibold">Personalized Gift Card</h4>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={hasPlushie}
              disabled={addonPrices.plushie === null}
              onChange={(e) => setHasPlushie(e.target.checked)}
            />{" "}
            {addonPrices.plushie === null
              ? "Plushie add-on unavailable"
              : `Add a plushie (+₹${addonPrices.plushie})`}
          </label>
          <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
            Write a handwritten message to be nested with your flowers (optional).
          </p>
        </div>
        <textarea
          placeholder="E.g., Happy Birthday Mom! Wishing you a year as bright and beautiful as these forever flowers. Love, Jack..."
          maxLength={500}
          value={customNote}
          onChange={(e) => setCustomNote(e.target.value)}
          className="w-full bg-white border border-[color:var(--border)] rounded-2xl p-4 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none"
          rows={5}
        />
      </div>
    );
  }

  // Step 9: Upload Reference Image
  if (activeStep === 8) {
    return (
      <div className="space-y-4 text-left animate-fade-in py-2">
        <div>
          <h4 className="font-serif text-xl font-semibold">Upload Inspiration Reference</h4>
          <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
            Have a Pinterest bouquet design or Instagram snapshot you love? Upload a file here.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center border-2 border-dashed border-[color:var(--border)] rounded-2xl p-8 bg-white text-center hover:bg-stone-50 transition-colors relative">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onFileUpload}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          {inspirationImage ? (
            <div className="space-y-3">
              <div className="w-32 h-32 mx-auto rounded-lg overflow-hidden border border-[color:var(--border)] bg-[color:var(--stone)]/30">
                <img
                  loading="lazy"
                  decoding="async"
                  src={inspirationImage}
                  alt="Inspiration Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[color:var(--olive)] font-semibold">
                Reference image uploaded! Click or drag to change.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <Upload className="h-8 w-8 text-[color:var(--muted-foreground)] mx-auto" />
              <div>
                <span className="text-xs text-[color:var(--rose-deep)] font-semibold">
                  Click to select file
                </span>
                <span className="text-[10px] text-[color:var(--muted-foreground)] block mt-0.5">
                  PNG, JPG or WEBP up to 5MB
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-1 pt-2">
          <label className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
            Special Requests / Instructions
          </label>
          <textarea
            placeholder="E.g., Please make sure the single flower is taller, or wrap ribbons into butterfly nodes..."
            maxLength={3000}
            value={customRequest}
            onChange={(e) => setCustomRequest(e.target.value)}
            className="w-full bg-white border border-[color:var(--border)] rounded-xl p-3 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none"
            rows={2}
          />
        </div>
      </div>
    );
  }

  return null;
}
