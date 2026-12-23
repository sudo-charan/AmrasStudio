import { formatCurrency } from "../../utils";

interface ReviewSummaryProps {
  silhouette: string;
  selectedFlowers: string[];
  quantity: number;
  customColors: string;
  wrapType: string;
  hasLights: boolean;
  hasPearls: boolean;
  hasPlushie: boolean;
  customNote: string;
  customRequest: string;
  inspirationImage: string | null;
  basePrice: number;
  addonPrices: { lights: number | null; pearls: number | null; plushie: number | null };
}

export default function ReviewSummary({
  silhouette,
  selectedFlowers,
  quantity,
  customColors,
  wrapType,
  hasLights,
  hasPearls,
  hasPlushie,
  customNote,
  customRequest,
  inspirationImage,
  basePrice,
  addonPrices,
}: ReviewSummaryProps) {
  const addons: { label: string; price: number }[] = [];
  if (hasLights) addons.push({ label: "LED Fairy Lights", price: addonPrices.lights ?? 0 });
  if (hasPearls) addons.push({ label: "Pearl Embellishments", price: addonPrices.pearls ?? 0 });
  if (hasPlushie) addons.push({ label: "Plushie Add-on", price: addonPrices.plushie ?? 0 });

  const addonTotal = addons.reduce((a, b) => a + b.price, 0);
  const total = (basePrice + addonTotal) * quantity;

  const Row = ({ label, value, accent }: { label: string; value: string; accent?: boolean }) => (
    <div className="flex justify-between items-start gap-4 py-2.5 border-b border-[color:var(--border)] last:border-0">
      <span className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold shrink-0">
        {label}
      </span>
      <span
        className={`text-xs text-right leading-relaxed ${accent ? "text-[color:var(--rose-deep)] font-bold font-serif text-sm" : "text-[color:var(--foreground)]"}`}
      >
        {value}
      </span>
    </div>
  );

  return (
    <div className="space-y-5 text-left animate-fade-in">
      <div>
        <h4 className="font-serif text-xl font-semibold">Review Your Order</h4>
        <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
          Confirm your bespoke specifications below before submitting.
        </p>
      </div>

      {/* Inspiration preview */}
      {inspirationImage && (
        <div className="rounded-xl overflow-hidden border border-[color:var(--border)] aspect-[4/2] bg-[color:var(--stone)]/30">
          <img
            loading="lazy"
            decoding="async"
            src={inspirationImage}
            alt="Your inspiration reference"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="bg-white border border-[color:var(--border)] rounded-2xl p-5 shadow-sm">
        <Row label="Silhouette" value={silhouette || "Bespoke Custom Bouquet"} />
        <Row
          label="Flowers"
          value={selectedFlowers.length > 0 ? selectedFlowers.join(", ") : "Artisan Choice"}
        />
        <Row label="Quantity" value={`${quantity} unit${quantity > 1 ? "s" : ""}`} />
        <Row label="Color Theme" value={customColors || "Default Neutral / Beige"} />
        <Row label="Wrapping" value={wrapType} />
        <Row label="Fairy Lights" value={hasLights ? "Yes — LED Warm Lights" : "No"} />
        <Row label="Pearl Embellishments" value={hasPearls ? "Yes — Faux Pearls" : "No"} />
        <Row label="Plushie" value={hasPlushie ? "Yes — Soft Plushie" : "No"} />
        {customNote && <Row label="Gift Card Message" value={`"${customNote}"`} />}
        {customRequest && <Row label="Special Instructions" value={customRequest} />}
      </div>

      {/* Pricing Breakdown */}
      <div className="bg-[color:var(--beige)]/40 border border-[color:var(--border)] rounded-2xl p-5 space-y-2">
        <div className="flex justify-between text-xs text-[color:var(--muted-foreground)]">
          <span>Base Price × {quantity}</span>
          <span>{formatCurrency(basePrice * quantity)}</span>
        </div>
        {addons.map((a) => (
          <div
            key={a.label}
            className="flex justify-between text-xs text-[color:var(--muted-foreground)]"
          >
            <span>
              {a.label} × {quantity}
            </span>
            <span>+{formatCurrency(a.price * quantity)}</span>
          </div>
        ))}
        <div className="flex justify-between items-baseline pt-3 border-t border-[color:var(--border)]">
          <span className="font-serif text-lg font-semibold">Estimated Total</span>
          <span className="font-serif text-2xl font-bold text-[color:var(--rose-deep)]">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      <p className="text-[10px] text-[color:var(--muted-foreground)] leading-relaxed text-center">
        This is an estimated cost. Final confirmation will be sent by Amra's Studio via WhatsApp.
      </p>
    </div>
  );
}
