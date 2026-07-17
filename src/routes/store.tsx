import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X, Check, Plus, Upload, Send, ArrowUpRight, ArrowLeft } from "lucide-react";
import { z } from "zod";

import heroImg from "@/assets/hero.jpg";
import aboutImg from "@/assets/about.jpg";
import bridalImg from "@/assets/collection-bridal.jpg";
import singleImg from "@/assets/collection-single.jpg";
import basketImg from "@/assets/collection-basket.jpg";
import lampImg from "@/assets/collection-lamp.jpg";

import { useDatabase, CatalogItem, Inquiry } from "../lib/store";
import storeCss from "../styles/store.css?url";
import { GlobalNavbar, GlobalFooter } from "./index";

const storeSearchSchema = z.object({
  custom: z.boolean().optional(),
  item: z.string().optional(),
});

export const Route = createFileRoute("/store")({
  validateSearch: (search) => storeSearchSchema.parse(search),
  head: () => ({
    title: "Store — Amra's Studio Handcrafted Catalog",
    meta: [
      {
        name: "description",
        content:
          "Everlasting handmade bouquets, lamps, baskets, and custom floral designs. Explore pricing and customize your forever flowers.",
      },
    ],
    links: [{ rel: "stylesheet", href: storeCss }],
  }),
  component: StorePage,
});

const imageMap: Record<string, string> = {
  "collection-bridal.jpg": bridalImg,
  "hero.jpg": heroImg,
  "collection-single.jpg": singleImg,
  "collection-basket.jpg": basketImg,
  "collection-lamp.jpg": lampImg,
  "about.jpg": aboutImg,
};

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

function StorePage() {
  const { db, addInquiry } = useDatabase();
  const searchParams = Route.useSearch();

  // Dialog Open States
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Customizer form state
  const [activeStep, setActiveStep] = useState(0);
  const [selectedSilhouette, setSelectedSilhouette] = useState("");
  const [selectedFlowers, setSelectedFlowers] = useState<string[]>([]);
  const [customColors, setCustomColors] = useState("");
  const [wrapType, setWrapType] = useState("Handmade Paper");
  const [hasLights, setHasLights] = useState(false);
  const [hasPearls, setHasPearls] = useState(false);
  const [hasPlushie, setHasPlushie] = useState(false);
  const [customNote, setCustomNote] = useState("");
  const [customRequest, setCustomRequest] = useState("");
  const [inspirationImage, setInspirationImage] = useState<string | null>(null);

  // Contact details state
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [orderSent, setOrderSent] = useState(false);

  // Trigger customizer from URL search params
  useEffect(() => {
    if (searchParams.custom) {
      openCustomizer(searchParams.item);
    }
  }, [searchParams]);

  const openCustomizer = (preselectedItem?: string) => {
    if (preselectedItem) {
      setSelectedSilhouette(preselectedItem);
    }
    setActiveStep(0);
    setOrderSent(false);
    setCustomizerOpen(true);
  };

  const calculateCustomizerTotal = () => {
    let total = 0;
    const item = db.catalog.find((i) => i.title === selectedSilhouette);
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
      silhouette: selectedSilhouette || "Bespoke Custom Bouquet",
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

    // Format WhatsApp text API
    const textMessage = `🌸 *Amra's Studio - Bespoke Bouquet Request* 🌸
----------------------------------------
Hello Ayesha, I would like to place a custom order!

*Design Specifications:*
• Silhouette: ${newInq.silhouette}
• Stems: ${selectedFlowers.length > 0 ? selectedFlowers.join(", ") : "Artisan Choice"}
• Color Palette: ${newInq.colorTheme}
• wrapping wrapping: ${newInq.wrapType}
• Embellishments:
  - Fairy Lights: ${hasLights ? "Yes (+₹100)" : "No"}
  - Pearl Accents: ${hasPearls ? "Yes (+₹80)" : "No"}
  - Plushie Add-on: ${hasPlushie ? "Yes (+₹299)" : "No"}
• Personalized Note: "${customNote || "None"}"
• Special Requests: ${customRequest || "None"}

*Estimated Price:* ₹${totalCost}

*Delivery Details:*
• Name: ${clientName}
• Phone: ${clientPhone}
• Email: ${clientEmail || "N/A"}
• Shipping Address: ${shippingAddress}, Pincode ${pincode}
----------------------------------------
Thank you! Let me know when you review this inquiry.`;

    const cleanPhone = db.settings.whatsappNumber.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(textMessage)}`, "_blank");

    setOrderSent(true);
  };

  const filteredCatalog = db.catalog.filter((item) => {
    if (selectedCategory === "all") return item.category !== "addon";
    return item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)]">
      <GlobalNavbar />

      <main className="pt-28 pb-20 fade-in-page">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="label-eyebrow">Everlasting Stems & Arrangements</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[color:var(--foreground)]">
              The Digital Store
            </h1>
            <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed">
              Browse our handcrafted pipe cleaner catalogue. Every item is twisted from imported
              wire to last forever. Select a design below to request adjustments or submit a custom
              layout.
            </p>
            <div className="pt-4">
              <button onClick={() => openCustomizer()} className="btn-primary">
                Design Custom Bouquet
              </button>
            </div>
          </div>

          {/* Filtering Tab buttons */}
          <div className="mt-14 flex flex-wrap justify-center gap-2 border-b border-[color:var(--border)] pb-2">
            {[
              { id: "all", label: "All Products" },
              { id: "bouquets", label: "Bouquets" },
              { id: "single", label: "Stems" },
              { id: "basket", label: "Baskets" },
              { id: "lamp", label: "Lamps" },
              { id: "custom", label: "Bespoke abstraction" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`category-tab ${selectedCategory === tab.id ? "active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Catalog grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCatalog.map((item) => {
              const imgPath = imageMap[item.image] || heroImg;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--stone)]/30">
                      <img
                        src={imgPath}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                      />
                      {!item.inStock && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="text-xs uppercase tracking-widest text-white bg-red-800 px-3 py-1 font-semibold rounded">
                            Out of Stock
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 space-y-2 text-left">
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-serif text-2xl text-[color:var(--foreground)]">
                          {item.title}
                        </h4>
                        <span className="font-serif font-bold text-sm text-[color:var(--rose-deep)]">
                          From ₹{item.basePrice}
                        </span>
                      </div>
                      <p className="text-xs text-[color:var(--muted-foreground)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div className="p-6 pt-0 border-t border-[color:var(--border)] mt-4 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)]">
                      Craft: {item.turnaroundDays} Days
                    </span>
                    <button
                      onClick={() => openCustomizer(item.title)}
                      disabled={!item.inStock}
                      className="text-xs text-[color:var(--olive)] font-semibold flex items-center gap-1 hover:underline disabled:opacity-40 disabled:no-underline"
                    >
                      Enquire / Customize <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <GlobalFooter
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenTerms={() => setTermsOpen(true)}
      />

      {/* --- CUSTOMIZER DRAWER SYSTEM --- */}
      <div
        className={`customizer-backdrop ${customizerOpen ? "open" : ""}`}
        onClick={() => setCustomizerOpen(false)}
      />
      <div className={`customizer-drawer ${customizerOpen ? "open" : ""}`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-[color:var(--border)] bg-[color:var(--stone)]/20">
          <div>
            <span className="label-eyebrow text-[10px]">Step {activeStep + 1} of 9</span>
            <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">
              Bespoke Bouquet Builder
            </h3>
          </div>
          <button
            onClick={() => setCustomizerOpen(false)}
            className="text-[color:var(--foreground)]/60 hover:text-black"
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
                  <h4 className="font-serif text-xl font-semibold">Choose Silhouette</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {db.catalog
                      .filter((c) => c.category !== "addon")
                      .map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setSelectedSilhouette(item.title)}
                          className={`selection-card flex items-center justify-between ${selectedSilhouette === item.title ? "selected" : ""}`}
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
                <div className="space-y-4">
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
                <div className="space-y-4">
                  <h4 className="font-serif text-xl font-semibold">Choose Color Theme</h4>
                  <textarea
                    value={customColors}
                    onChange={(e) => setCustomColors(e.target.value)}
                    placeholder="E.g. Lavender, white, sage, or specific reference palette."
                    rows={4}
                    className="w-full bg-white border border-[color:var(--border)] rounded-lg p-3 text-sm focus:outline-none focus:border-[color:var(--olive)] resize-none"
                  />
                </div>
              )}

              {/* STEP 4: Wrapping */}
              {activeStep === 3 && (
                <div className="space-y-4">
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
                <div className="space-y-4">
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
                <div className="space-y-4">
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
                <div className="space-y-4">
                  <h4 className="font-serif text-xl font-semibold">Handwritten Note card</h4>
                  <textarea
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="Short note card content..."
                    maxLength={200}
                    rows={4}
                    className="w-full bg-white border border-[color:var(--border)] rounded-lg p-3 text-sm focus:outline-none focus:border-[color:var(--olive)] resize-none"
                  />
                  <div className="text-right text-xs text-[color:var(--muted-foreground)]">
                    {customNote.length}/200 characters
                  </div>
                </div>
              )}

              {/* STEP 8: Upload Reference */}
              {activeStep === 7 && (
                <div className="space-y-4">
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
                      <button onClick={() => setInspirationImage(null)} className="remove-btn">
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
                      className="w-full bg-white border border-[color:var(--border)] rounded-lg p-3 text-sm focus:outline-none focus:border-[color:var(--olive)] resize-none"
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
                      className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                    />
                    <input
                      type="text"
                      placeholder="Phone / WhatsApp"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Address"
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="col-span-2 w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                      />
                      <input
                        type="text"
                        placeholder="Pincode"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="w-full bg-white border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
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
                onClick={() => setActiveStep((prev) => prev - 1)}
                className="btn-secondary flex-1 py-2 text-xs disabled:opacity-40"
              >
                Back
              </button>
              {activeStep < 8 ? (
                <button
                  onClick={() => {
                    if (!selectedSilhouette) {
                      alert("Choose a silhouette style.");
                      return;
                    }
                    setActiveStep((prev) => prev + 1);
                  }}
                  className="btn-primary flex-1 py-2 text-xs"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={submitCustomizerOrder}
                  disabled={!clientName || !clientPhone || !shippingAddress || !pincode}
                  className="btn-primary flex-1 py-2 text-xs disabled:opacity-50"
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
                className="btn-primary w-full text-center block py-2 text-xs"
              >
                Resume WhatsApp Chat
              </a>
              <button
                onClick={() => setCustomizerOpen(false)}
                className="btn-secondary w-full py-2 text-xs"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MODALS */}
      {privacyOpen && (
        <div className="policy-modal">
          <div className="policy-content">
            <div className="p-6 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10">
              <h3 className="font-serif text-xl text-[color:var(--rose-deep)]">Privacy Policy</h3>
              <button onClick={() => setPrivacyOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 text-xs text-[color:var(--muted-foreground)] leading-relaxed space-y-3">
              <p>
                We gather Name, WhatsApp details, and shipping address parameters to fulfill
                artisanal orders. Data is never shared outside courier networks.
              </p>
            </div>
          </div>
        </div>
      )}

      {termsOpen && (
        <div className="policy-modal">
          <div className="policy-content">
            <div className="p-6 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10">
              <h3 className="font-serif text-xl text-[color:var(--rose-deep)]">
                Terms & Conditions
              </h3>
              <button onClick={() => setTermsOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 text-xs text-[color:var(--muted-foreground)] leading-relaxed space-y-3">
              <p>
                Production commences strictly following prepayment clearing. Visual variances
                naturally manifest. Returns require unboxing video within 24h of arrival.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
