import { useEffect, useState } from "react";
import { X, Check, Plus, Upload } from "lucide-react";
import { useDatabase } from "../../../lib/store";
import { Inquiry } from "../../../types";
import { generateWhatsAppMessage, cleanPhoneNumber } from "../../../utils";

interface BespokeCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
  silhouette: string;
  setSilhouette: (s: string) => void;
  activeStep: number;
  setActiveStep: (step: number) => void;
  orderSent: boolean;
  setOrderSent: (sent: boolean) => void;
}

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

export default function BespokeCustomizer({
  isOpen,
  onClose,
  silhouette,
  setSilhouette,
  activeStep,
  setActiveStep,
  orderSent,
  setOrderSent,
}: BespokeCustomizerProps) {
  const { db, addInquiry } = useDatabase();

  // Customizer form states
  const [selectedFlowers, setSelectedFlowers] = useState<string[]>([]);
  const [customColors, setCustomColors] = useState("");
  const [wrapType, setWrapType] = useState("Handmade Paper");
  const [hasLights, setHasLights] = useState(false);
  const [hasPearls, setHasPearls] = useState(false);
  const [hasPlushie, setHasPlushie] = useState(false);
  const [customNote, setCustomNote] = useState("");
  const [customRequest, setCustomRequest] = useState("");
  const [inspirationImage, setInspirationImage] = useState<string | null>(null);

  // Client Details
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [pincode, setPincode] = useState("");

  const calculateCustomizerTotal = () => {
    let total = 0;
    const item = db.catalog.find((i) => i.title === silhouette);
    total += item ? item.basePrice : 1499;
    if (hasLights) total += 100;
    if (hasPearls) total += 80;
    if (hasPlushie) total += 299;
    return total;
  };

  const handleFlowerToggle = (name: string) => {
    setSelectedFlowers((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name],
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setInspirationImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const submitCustomizerOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !shippingAddress || !pincode) return;

    const totalCost = calculateCustomizerTotal();
    const newInq: Inquiry = {
      id: "inq-" + Date.now(),
      timestamp: new Date().toISOString(),
      name: clientName,
      phone: clientPhone,
      email: clientEmail,
      silhouette: silhouette || "Bespoke Custom Bouquet",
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

    addInquiry(newInq);

    const textMessage = generateWhatsAppMessage(newInq, shippingAddress, pincode, totalCost);

    const cleanPhone = cleanPhoneNumber(db.settings.whatsappNumber);
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(textMessage)}`, "_blank");

    setOrderSent(true);
  };

  return (
    <>
      <div className={`customizer-backdrop ${isOpen ? "open" : ""}`} onClick={onClose} />
      <div className={`customizer-drawer ${isOpen ? "open" : ""}`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-[color:var(--border)] bg-[color:var(--stone)]/20 text-left">
          <div>
            <span className="label-eyebrow text-[10px]">Step {activeStep + 1} of 9</span>
            <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">
              Bespoke Bouquet Builder
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[color:var(--foreground)]/60 hover:text-black cursor-pointer border-0 bg-transparent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!orderSent ? (
          <div className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center px-2 py-1 bg-white border border-[color:var(--border)] rounded-full">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className={`step-dot ${activeStep === i ? "active" : ""} ${activeStep > i ? "completed" : ""}`}
                  />
                ))}
              </div>

              {/* STEP 1: Silhouette Choice */}
              {activeStep === 0 && (
                <div className="space-y-4">
                  <h4 className="font-serif text-xl font-semibold text-left">Choose Silhouette</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {db.catalog
                      .filter((c) => c.category !== "addon")
                      .map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setSilhouette(item.title)}
                          className={`selection-card flex items-center justify-between ${silhouette === item.title ? "selected" : ""}`}
                        >
                          <div className="text-left">
                            <h5 className="font-serif text-lg">{item.title}</h5>
                            <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
                              {item.desc}
                            </p>
                          </div>
                          <span className="font-serif font-bold text-[color:var(--rose-deep)]">
                            ₹{item.basePrice}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Stems */}
              {activeStep === 1 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Select Everlasting Stems</h4>
                  <p className="text-xs text-[color:var(--muted-foreground)]">
                    Select one or more flower types you want combined in the bouquet.
                  </p>
                  <div className="grid grid-cols-2 gap-2 max-h-[350px] overflow-y-auto pr-1">
                    {FLOWERS.map((f) => {
                      const selected = selectedFlowers.includes(f.name);
                      return (
                        <div
                          key={f.name}
                          onClick={() => handleFlowerToggle(f.name)}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors text-left flex items-center justify-between ${
                            selected
                              ? "border-[color:var(--rose-deep)] bg-[color:var(--blush)]/10"
                              : "border-[color:var(--border)] bg-white hover:border-[color:var(--olive-soft)]"
                          }`}
                        >
                          <span className="text-xs font-medium">{f.name}</span>
                          {selected ? (
                            <Check className="h-4.5 w-4.5 text-[color:var(--rose-deep)]" />
                          ) : (
                            <Plus className="h-3.5 w-3.5 text-[color:var(--muted-foreground)]" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: Colors */}
              {activeStep === 2 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Choose Color Theme</h4>
                  <textarea
                    value={customColors}
                    onChange={(e) => setCustomColors(e.target.value)}
                    placeholder="E.g. Lavender, white, sage, or specific reference palette."
                    rows={4}
                    className="w-full bg-white border border-[color:var(--border)] rounded-lg p-3 text-sm focus:outline-none focus:border-[color:var(--olive)] resize-none text-left"
                  />
                </div>
              )}

              {/* STEP 4: Wrapping */}
              {activeStep === 3 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Choose Wrapping Style</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      "Handmade Paper",
                      "Textured Linen Kraft",
                      "Korean Matte Net",
                      "Woven Basket Frame",
                      "No Wrapping (Stems Only)",
                    ].map((type) => (
                      <div
                        key={type}
                        onClick={() => setWrapType(type)}
                        className={`selection-card text-center p-4 ${wrapType === type ? "selected" : ""}`}
                      >
                        <span className="text-xs font-semibold">{type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: Lights */}
              {activeStep === 4 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Fairy Lights Embellishment</h4>
                  <div
                    onClick={() => setHasLights(!hasLights)}
                    className={`addon-card ${hasLights ? "selected" : ""}`}
                  >
                    <div>
                      <h5 className="font-serif text-lg">Fairy Lights (+₹100)</h5>
                      <p className="text-xs text-[color:var(--muted-foreground)]">
                        Micro LED copper lights woven between flower bundles.
                      </p>
                    </div>
                    <div
                      className={`h-6 w-6 rounded-full border flex items-center justify-center ${hasLights ? "bg-[color:var(--olive)] text-white" : "bg-white border-[color:var(--border)]"}`}
                    >
                      {hasLights && <Check className="h-4 w-4" />}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6: Pearls */}
              {activeStep === 5 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Pearls & Plushies Accents</h4>
                  <div
                    onClick={() => setHasPearls(!hasPearls)}
                    className={`addon-card ${hasPearls ? "selected" : ""}`}
                  >
                    <div>
                      <h5 className="font-serif text-lg">Delicate Pearls (+₹80)</h5>
                      <p className="text-xs text-[color:var(--muted-foreground)]">
                        Hand-positioned pearls embedded into petals.
                      </p>
                    </div>
                    <div
                      className={`h-6 w-6 rounded-full border flex items-center justify-center ${hasPearls ? "bg-[color:var(--olive)] text-white" : "bg-white border-[color:var(--border)]"}`}
                    >
                      {hasPearls && <Check className="h-4 w-4" />}
                    </div>
                  </div>

                  <div
                    onClick={() => setHasPlushie(!hasPlushie)}
                    className={`addon-card mt-3 ${hasPlushie ? "selected" : ""}`}
                  >
                    <div>
                      <h5 className="font-serif text-lg">Add Plushie Accent (+₹299)</h5>
                      <p className="text-xs text-[color:var(--muted-foreground)]">
                        Add a cute custom soft plushie accent to the bundle.
                      </p>
                    </div>
                    <div
                      className={`h-6 w-6 rounded-full border flex items-center justify-center ${hasPlushie ? "bg-[color:var(--olive)] text-white" : "bg-white border-[color:var(--border)]"}`}
                    >
                      {hasPlushie && <Check className="h-4 w-4" />}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 7: Personalized Note */}
              {activeStep === 6 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Handwritten Note card</h4>
                  <textarea
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="Short note card content..."
                    maxLength={200}
                    rows={4}
                    className="w-full bg-white border border-[color:var(--border)] rounded-lg p-3 text-sm focus:outline-none focus:border-[color:var(--olive)] resize-none text-left"
                  />
                  <div className="text-right text-xs text-[color:var(--muted-foreground)]">
                    {customNote.length}/200 characters
                  </div>
                </div>
              )}

              {/* STEP 8: Upload Reference */}
              {activeStep === 7 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Reference Image Upload</h4>
                  {!inspirationImage ? (
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-[color:var(--border)] rounded-lg py-10 cursor-pointer hover:border-[color:var(--olive)] bg-white">
                      <Upload className="h-8 w-8 text-[color:var(--muted-foreground)] mb-2" />
                      <span className="text-xs">Click to upload inspiration reference photo</span>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileUpload}
                      />
                    </label>
                  ) : (
                    <div className="image-preview-box">
                      <img src={inspirationImage} alt="Reference Preview" />
                      <button
                        onClick={() => setInspirationImage(null)}
                        className="remove-btn cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  <div>
                    <label className="label-eyebrow block text-xs mb-1">Special instructions</label>
                    <textarea
                      value={customRequest}
                      onChange={(e) => setCustomRequest(e.target.value)}
                      rows={3}
                      placeholder="Special requests..."
                      className="w-full bg-white border border-[color:var(--border)] rounded-lg p-3 text-sm focus:outline-none focus:border-[color:var(--olive)] resize-none text-left"
                    />
                  </div>
                </div>
              )}

              {/* STEP 9: Details */}
              {activeStep === 8 && (
                <div className="space-y-4 text-left">
                  <h4 className="font-serif text-xl font-semibold">Contact & Shipping Details</h4>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Name"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
                    />
                    <input
                      type="text"
                      placeholder="Phone / WhatsApp"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Address"
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="col-span-2 w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
                      />
                      <input
                        type="text"
                        placeholder="Pincode"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
                      />
                    </div>
                  </div>
                  <div className="bg-[color:var(--stone)]/30 border border-[color:var(--border)] p-4 rounded-lg mt-4 font-serif font-bold text-sm text-[color:var(--rose-deep)] flex justify-between">
                    <span>Estimated Cost</span>
                    <span>₹{calculateCustomizerTotal()}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-[color:var(--border)] bg-[color:var(--stone)]/10 flex justify-between gap-4">
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep(activeStep - 1)}
                className="btn-secondary flex-1 py-2 text-xs disabled:opacity-40 cursor-pointer border-[color:var(--olive)] bg-transparent"
              >
                Back
              </button>
              {activeStep < 8 ? (
                <button
                  onClick={() => {
                    if (!silhouette) {
                      alert("Choose a silhouette style.");
                      return;
                    }
                    setActiveStep(activeStep + 1);
                  }}
                  className="btn-primary flex-1 py-2 text-xs cursor-pointer border-0"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={submitCustomizerOrder}
                  disabled={!clientName || !clientPhone || !shippingAddress || !pincode}
                  className="btn-primary flex-1 py-2 text-xs disabled:opacity-50 cursor-pointer border-0"
                >
                  Submit Quote via WhatsApp
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center p-8 space-y-6 text-center">
            <div className="stamp-animation h-16 w-16 rounded-full bg-[color:var(--rose-deep)] flex items-center justify-center text-white">
              <Check className="h-8 w-8" />
            </div>
            <h4 className="font-serif text-2xl text-[color:var(--foreground)]">
              Bespoke Inquiry Transmitted
            </h4>
            <p className="text-xs text-[color:var(--muted-foreground)] max-w-sm">
              Specifications logged. WhatsApp window opened to coordinate payment.
            </p>
            <div className="w-full pt-4 space-y-2">
              <a
                href={`https://wa.me/${db.settings.whatsappNumber.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary w-full text-center block py-2 text-xs border-0"
              >
                Resume WhatsApp Chat
              </a>
              <button
                onClick={onClose}
                className="btn-secondary w-full py-2 text-xs cursor-pointer border-[color:var(--olive)] bg-transparent"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
