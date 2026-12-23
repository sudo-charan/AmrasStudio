import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Check } from "lucide-react";
import { useDatabase } from "../../lib/store";
import { Inquiry } from "../../types";
import { generateWhatsAppMessage } from "../../utils";
import {
  contactError,
  normalizeMobile,
  getAddonPrices,
  compressReference,
  whatsappLink,
} from "../../utils/order";
import WizardSteps from "./WizardSteps";
import ReviewSummary from "./ReviewSummary";

const FLOWERS = [
  { name: "Roses", desc: "Classic, romantic, forever in bloom." },
  { name: "Lilies", desc: "Elegant sculptural stems." },
  { name: "Tulips", desc: "Simple, soft, sweetly poised." },
  { name: "Hydrangeas", desc: "Cloud-like clusters of petals." },
  { name: "Sunflowers", desc: "Warm, generous, golden." },
  { name: "Gerbera Daisies", desc: "Cheerful and open-faced." },
  { name: "Canterbury Bells", desc: "Delicate bell-shaped blooms." },
  { name: "Orchids", desc: "Exotic, poised, quietly luxurious." },
  { name: "Lotus", desc: "Serene, layered, sacred." },
  { name: "Hibiscus", desc: "Vivid tropical statements." },
  { name: "Lily of the Valley", desc: "Tiny bells strung along a stem." },
  { name: "Poppies", desc: "Paper-thin petals with a soul." },
  { name: "Baby's Breath", desc: "Soft, airy, endlessly delicate." },
  { name: "Chrysanthemums", desc: "Layered, plush, romantic." },
  { name: "Lavender", desc: "Slender stems of quiet calm." },
];

const STEP_LABELS = [
  "Style",
  "Flowers",
  "Quantity",
  "Colors",
  "Wrapping",
  "Lights",
  "Pearls",
  "Note",
  "Reference",
  "Review",
];

export default function CustomizationWizard({ catalogReady = true }: { catalogReady?: boolean }) {
  const { db, addInquiry } = useDatabase();

  // Wizard step (0-indexed; step 9 = review, step 10 = contact form, step 11 = sent)
  const [activeStep, setActiveStep] = useState(0);

  // Design choices
  const [silhouette, setSilhouette] = useState("");
  const [selectedFlowers, setSelectedFlowers] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [customColors, setCustomColors] = useState("");
  const [wrapType, setWrapType] = useState("Handmade Paper");
  const [hasLights, setHasLights] = useState(false);
  const [hasPearls, setHasPearls] = useState(false);
  const [hasPlushie, setHasPlushie] = useState(false);
  const [customNote, setCustomNote] = useState("");
  const [customRequest, setCustomRequest] = useState("");
  const [inspirationImage, setInspirationImage] = useState<string | null>(null);

  // Contact details (step 10)
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [pincode, setPincode] = useState("");

  const TOTAL_DESIGN_STEPS = 9; // 0–8 are design steps, step 9 is review
  const REVIEW_STEP = 9;
  const CONTACT_STEP = 10;
  const SUCCESS_STEP = 11;

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const submitting = useRef(false);
  const previousRequest = useRef<{ signature: string; id: string } | null>(null);
  const [handoff, setHandoff] = useState<{ url: string; id: string; saved: boolean } | null>(null);
  const selectedProduct = db.catalog.find((i) => i.id === silhouette && i.inStock);
  const addonPrices = getAddonPrices(db.catalog);
  const getBasePrice = () => selectedProduct?.basePrice ?? 0;
  const calculateTotal = () =>
    Math.round(
      (getBasePrice() +
        (hasLights ? (addonPrices.lights ?? 0) : 0) +
        (hasPearls ? (addonPrices.pearls ?? 0) : 0) +
        (hasPlushie ? (addonPrices.plushie ?? 0) : 0)) *
        quantity *
        100,
    ) / 100;
  const handleFlowerToggle = (name: string) => {
    setSelectedFlowers((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name],
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    setError("");
    try {
      setInspirationImage(await compressReference(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load image.");
      setInspirationImage(null);
    } finally {
      setPhotoBusy(false);
    }
  };
  const handleNext = () => {
    if (activeStep < SUCCESS_STEP) setActiveStep((s) => s + 1);
  };

  const handleBack = () => {
    if (activeStep > 0) setActiveStep((s) => s - 1);
  };

  const canProceed = () => {
    if ((activeStep === 0 && !selectedProduct) || photoBusy) return false;
    return true;
  };

  const submitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current || !catalogReady) return;
    const issue = contactError(clientName, clientPhone, clientEmail, shippingAddress, pincode);
    if (
      issue ||
      !selectedProduct ||
      (hasLights && addonPrices.lights === null) ||
      (hasPearls && addonPrices.pearls === null) ||
      (hasPlushie && addonPrices.plushie === null)
    ) {
      setError(
        issue ||
          "The selected product or add-on is unavailable. Please return to the design steps.",
      );
      return;
    }
    setError("");
    submitting.current = true;
    setBusy(true);

    const totalCost = calculateTotal();
    const newInq: Inquiry = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      name: clientName.trim(),
      phone: normalizeMobile(clientPhone),
      email: clientEmail.trim(),
      productId: selectedProduct.id,
      silhouette: selectedProduct.title,
      quantity,
      shippingAddress: shippingAddress.trim(),
      pincode: pincode.trim(),
      estimatedTotal: totalCost,
      flowers: selectedFlowers,
      colorTheme: customColors || "Default Neutral/Beige",
      wrapType,
      lights: hasLights,
      pearls: hasPearls,
      plushie: hasPlushie,
      customNote,
      message: customRequest,
      inspirationUrl: inspirationImage || undefined,
      budget: String(totalCost),
      status: "Pending",
    };

    const signature = JSON.stringify({ ...newInq, id: "", timestamp: "" });
    if (previousRequest.current?.signature === signature) newInq.id = previousRequest.current.id;
    else previousRequest.current = { signature, id: newInq.id };
    try {
      const result = await addInquiry(newInq);
      setHandoff({
        url: whatsappLink(
          db.settings.whatsappNumber,
          generateWhatsAppMessage(newInq, shippingAddress, pincode, totalCost),
        ),
        id: newInq.id,
        saved: result === "saved",
      });
      setActiveStep(SUCCESS_STEP);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save the request. Retry after refreshing the catalog.",
      );
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  };

  const resetWizard = () => {
    setActiveStep(0);
    setHandoff(null);
    previousRequest.current = null;
    setError("");
    setSilhouette("");
    setSelectedFlowers([]);
    setQuantity(1);
    setCustomColors("");
    setWrapType("Handmade Paper");
    setHasLights(false);
    setHasPearls(false);
    setHasPlushie(false);
    setCustomNote("");
    setCustomRequest("");
    setInspirationImage(null);
    setClientName("");
    setClientPhone("");
    setClientEmail("");
    setShippingAddress("");
    setPincode("");
  };

  // ─── Success Screen ───────────────────────────────────────────────
  if (activeStep === SUCCESS_STEP && handoff) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-[color:var(--olive)]/10 border-2 border-[color:var(--olive)] flex items-center justify-center stamp-animation">
          <Check className="h-9 w-9 text-[color:var(--olive)]" strokeWidth={2.5} />
        </div>
        <div className="space-y-2 max-w-md">
          <h3 className="font-serif text-3xl text-[color:var(--rose-deep)]">
            {handoff.saved ? "Inquiry Saved" : "WhatsApp Request Ready"}
          </h3>
          <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed">
            {handoff.saved
              ? `Your reference is ${handoff.id}.`
              : "Your inquiry has not been saved online."}{" "}
            Continue to WhatsApp and send the prepared message. Your order is not confirmed until
            the studio responds.
          </p>
        </div>
        <a href={handoff.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Continue to WhatsApp
        </a>
        {inspirationImage && !handoff.saved && (
          <p className="text-xs">Please attach your reference image manually in WhatsApp.</p>
        )}
        <button onClick={resetWizard} className="btn-primary border-0 cursor-pointer mt-4">
          Design Another Bouquet
        </button>
      </div>
    );
  }

  // ─── Contact Step ─────────────────────────────────────────────────
  if (activeStep === CONTACT_STEP) {
    return (
      <div className="max-w-xl mx-auto animate-fade-in">
        <div className="text-center mb-8 space-y-2">
          <span className="label-eyebrow">Almost there</span>
          <h3 className="font-serif text-3xl text-[color:var(--rose-deep)]">
            Your Delivery Details
          </h3>
          <p className="text-xs text-[color:var(--muted-foreground)]">
            We need just a few details to coordinate your handcrafted order.
          </p>
        </div>

        <form onSubmit={submitOrder} className="space-y-5">
          <p className="text-xs">
            Your details are used to coordinate delivery. See our{" "}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">
              privacy policy
            </a>
            .
          </p>
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          <div className="bg-white border border-[color:var(--border)] rounded-2xl p-6 space-y-4 shadow-sm">
            {[
              {
                label: "Full Name *",
                type: "text",
                value: clientName,
                setter: setClientName,
                placeholder: "Your full name",
                required: true,
              },
              {
                label: "WhatsApp Number *",
                type: "tel",
                value: clientPhone,
                setter: setClientPhone,
                placeholder: "+91 99999 88888",
                required: true,
              },
              {
                label: "Email Address",
                type: "email",
                value: clientEmail,
                setter: setClientEmail,
                placeholder: "your.email@gmail.com",
                required: false,
              },
              {
                label: "Pincode *",
                type: "text",
                value: pincode,
                setter: setPincode,
                placeholder: "403707",
                required: true,
              },
            ].map((field) => (
              <div key={field.label} className="space-y-1.5 text-left">
                <label className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  required={field.required}
                  placeholder={field.placeholder}
                  value={field.value}
                  onChange={(e) => field.setter(e.target.value)}
                  className="w-full bg-[color:var(--ivory)]/60 border border-[color:var(--border)] rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                />
              </div>
            ))}

            <div className="space-y-1.5 text-left">
              <label className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                Shipping Address *
              </label>
              <textarea
                required
                placeholder="House/Flat No., Street, Area, City..."
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                rows={2}
                className="w-full bg-[color:var(--ivory)]/60 border border-[color:var(--border)] rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 border border-[color:var(--border)] rounded-full py-3 text-xs tracking-widest uppercase hover:bg-white/80 transition-colors cursor-pointer bg-transparent"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={
                busy || !catalogReady || !clientName || !clientPhone || !shippingAddress || !pincode
              }
              className="flex-1 btn-primary border-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed py-3 text-xs"
            >
              {busy ? "Saving…" : "Prepare inquiry"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // ─── Review Step ──────────────────────────────────────────────────
  if (activeStep === REVIEW_STEP) {
    return (
      <div className="max-w-xl mx-auto animate-fade-in space-y-6">
        <ReviewSummary
          silhouette={selectedProduct?.title || "Unavailable"}
          addonPrices={addonPrices}
          selectedFlowers={selectedFlowers}
          quantity={quantity}
          customColors={customColors}
          wrapType={wrapType}
          hasLights={hasLights}
          hasPearls={hasPearls}
          hasPlushie={hasPlushie}
          customNote={customNote}
          customRequest={customRequest}
          inspirationImage={inspirationImage}
          basePrice={getBasePrice()}
        />
        <div className="flex gap-3">
          <button
            onClick={handleBack}
            className="flex-1 border border-[color:var(--border)] rounded-full py-3 text-xs tracking-widest uppercase hover:bg-white/80 transition-colors cursor-pointer bg-transparent"
          >
            Edit Order
          </button>
          <button
            onClick={handleNext}
            className="flex-1 btn-primary border-0 cursor-pointer py-3 text-xs"
          >
            Enter Delivery Details →
          </button>
        </div>
      </div>
    );
  }

  // ─── Design Steps 0–8 ─────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="label-eyebrow text-[10px]">
            Step {activeStep + 1} of {TOTAL_DESIGN_STEPS}
          </span>
          <span className="text-[10px] text-[color:var(--muted-foreground)]">
            {STEP_LABELS[activeStep]}
          </span>
        </div>

        {/* Progress dots */}
        <div className="flex gap-1.5">
          {STEP_LABELS.slice(0, TOTAL_DESIGN_STEPS).map((label, i) => (
            <button
              key={label}
              onClick={() => i < activeStep && setActiveStep(i)}
              title={label}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer border-0 ${
                i === activeStep
                  ? "bg-[color:var(--rose-deep)] flex-[3]"
                  : i < activeStep
                    ? "bg-[color:var(--olive)] flex-1"
                    : "bg-[color:var(--stone)] flex-1"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[380px]">
        {error && (
          <p role="alert" className="text-red-700 text-sm">
            {error}
          </p>
        )}
        {photoBusy && (
          <p role="status" className="text-xs">
            Preparing your reference image…
          </p>
        )}
        <WizardSteps
          activeStep={activeStep}
          addonPrices={addonPrices}
          catalog={db.catalog}
          silhouette={silhouette}
          setSilhouette={setSilhouette}
          FLOWERS={FLOWERS}
          selectedFlowers={selectedFlowers}
          onFlowerToggle={handleFlowerToggle}
          quantity={quantity}
          setQuantity={setQuantity}
          customColors={customColors}
          setCustomColors={setCustomColors}
          wrapType={wrapType}
          setWrapType={setWrapType}
          hasLights={hasLights}
          setHasLights={setHasLights}
          hasPearls={hasPearls}
          setHasPearls={setHasPearls}
          hasPlushie={hasPlushie}
          setHasPlushie={setHasPlushie}
          customNote={customNote}
          setCustomNote={setCustomNote}
          customRequest={customRequest}
          setCustomRequest={setCustomRequest}
          inspirationImage={inspirationImage}
          onFileUpload={handleFileUpload}
        />
      </div>

      {/* Navigation */}
      <div className="mt-8 flex gap-3">
        {activeStep > 0 && (
          <button
            onClick={handleBack}
            className="flex items-center gap-1.5 border border-[color:var(--border)] rounded-full px-5 py-3 text-xs tracking-widest uppercase hover:bg-white/80 transition-colors cursor-pointer bg-transparent"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Back
          </button>
        )}

        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className="flex-1 btn-primary border-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed py-3 text-xs flex items-center justify-center gap-2"
        >
          {activeStep === TOTAL_DESIGN_STEPS - 1 ? (
            <>
              <Sparkles className="h-3.5 w-3.5" /> Review My Order
            </>
          ) : (
            <>
              Continue <ChevronRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
