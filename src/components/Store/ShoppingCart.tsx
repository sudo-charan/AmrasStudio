import { useState, useRef } from "react";
import { X, Trash2, Plus, Minus, Send, ShoppingBag } from "lucide-react";
import { CartItem, Inquiry } from "../../types";
import { formatCurrency } from "../../utils";
import { useDialog } from "../../utils/useDialog";
import { contactError, cartSubtotal, normalizeMobile, whatsappLink } from "../../utils/order";
import { resolveCatalogImage } from "../../lib/catalogImages";

interface ShoppingCartProps {
  cartItems: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  whatsappNumber: string;
  onAddInquiry: (inquiry: Inquiry) => Promise<"saved" | "whatsapp-only">;
  catalogReady: boolean;
}

export default function ShoppingCart({
  cartItems,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  whatsappNumber,
  onAddInquiry,
  catalogReady,
}: ShoppingCartProps) {
  const drawerRef = useDialog(isOpen, onClose);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Checkout Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  const subtotal = cartSubtotal(cartItems);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const previousRequest = useRef<{ signature: string; id: string } | null>(null);
  const [handoff, setHandoff] = useState<{ url: string; saved: boolean; id: string } | null>(null);
  const formId = "cart-checkout";

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current || !catalogReady || !cartItems.length) return;
    const issue = contactError(name, phone, email, address, pincode);
    setError(issue);
    if (issue) return;
    submitting.current = true;
    setBusy(true);

    // Build items string for WhatsApp & database inquiry
    const itemsDescription = cartItems
      .map(
        (item) =>
          `• ${item.quantity}x ${item.product.title} (From ${formatCurrency(item.product.basePrice)})`,
      )
      .join("\n");

    const orderSummaryList = cartItems
      .map(
        (item) =>
          `• ${item.quantity}x ${item.product.title} (${formatCurrency(item.product.basePrice)} each) - ${formatCurrency(item.product.basePrice * item.quantity)}`,
      )
      .join("\n");

    // Create inquiry record for Admin dashboard
    const newInquiry: Inquiry = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      name: name.trim(),
      phone: normalizeMobile(phone),
      email: email.trim(),
      shippingAddress: address.trim(),
      pincode: pincode.trim(),
      estimatedTotal: subtotal,
      items: cartItems.map((line) => ({ productId: line.product.id, quantity: line.quantity })),
      silhouette: "Store Collection Order",
      flowers: [], // empty for catalog purchases
      colorTheme: "Standard Selection",
      wrapType: "As per product specification",
      lights: false,
      pearls: false,
      plushie: false,
      customNote: "Catalog Store Purchase",
      message: `Order Details:\n${itemsDescription}\n\nShipping Address:\n${address}, Pincode: ${pincode}`,
      budget: String(subtotal),
      status: "Pending",
    };

    // Format WhatsApp Message
    const signature = JSON.stringify({ ...newInquiry, id: "", timestamp: "" });
    if (previousRequest.current?.signature === signature)
      newInquiry.id = previousRequest.current.id;
    else previousRequest.current = { signature, id: newInquiry.id };
    const textMessage = `🌸 *Amra's Studio - Store Catalog Order* 🌸
----------------------------------------
Hello, I would like to place an order from your collection!
*Inquiry reference:* ${newInquiry.id}

*Order Items:*
${orderSummaryList}

*Subtotal:* ${formatCurrency(subtotal)}
*Estimated Total:* ${formatCurrency(subtotal)}

*Delivery Details:*
• Name: ${name}
• Phone: ${phone}
• Email: ${email || "N/A"}
• Shipping Address: ${address}, Pincode: ${pincode}
----------------------------------------
Thank you! Please confirm my order.`;

    try {
      const result = await onAddInquiry(newInquiry);
      setHandoff({
        url: whatsappLink(whatsappNumber, textMessage),
        saved: result === "saved",
        id: newInquiry.id,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save your inquiry. Please retry.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  };
  const complete = () => {
    onClearCart();
    setHandoff(null);
    previousRequest.current = null;
    setIsCheckingOut(false);
    setName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setPincode("");
    onClose();
  };
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        tabIndex={-1}
        className={`fixed top-0 right-0 h-full w-full sm:max-w-md bg-[color:var(--ivory)] border-l border-[color:var(--border)] z-50 shadow-2xl transition-transform duration-300 flex flex-col justify-between ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[color:var(--border)] flex items-center justify-between bg-white/40">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[color:var(--rose-deep)]" />
            <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">Shopping Bag</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close shopping bag"
            className="text-[color:var(--foreground)]/60 hover:text-black cursor-pointer border-0 bg-transparent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 text-left">
          {handoff ? (
            <div className="space-y-4" role="status">
              <h4 className="font-serif text-xl">
                {handoff.saved ? "Inquiry saved" : "WhatsApp request ready"}
              </h4>
              <p className="text-sm">
                {handoff.saved ? `Reference: ${handoff.id}.` : "No online inquiry was saved."} Open
                WhatsApp and send the prepared message. The studio must confirm availability, final
                cost and delivery.
              </p>
              <a
                className="btn-primary"
                href={handoff.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue to WhatsApp
              </a>
              <button className="block underline text-xs" onClick={complete}>
                Done — clear my bag
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 text-center">
              <div className="p-4 bg-white/60 rounded-full border border-[color:var(--border)]">
                <ShoppingBag className="h-8 w-8 text-[color:var(--muted-foreground)]" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-medium">Your Bag is Empty</h4>
                <p className="text-xs text-[color:var(--muted-foreground)] max-w-[200px] mt-1">
                  Add handcrafted items from our catalog to get started.
                </p>
              </div>
              <button onClick={onClose} className="btn-primary border-0 py-2.5 px-6 mt-2 text-xs">
                Browse Collection
              </button>
            </div>
          ) : !isCheckingOut ? (
            /* Items List */
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 bg-white border border-[color:var(--border)] rounded-xl relative group shadow-sm"
                >
                  <div className="w-20 h-20 bg-[color:var(--stone)]/30 rounded-lg overflow-hidden shrink-0">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={resolveCatalogImage(item.product.image)}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between space-y-1">
                    <div>
                      <h4 className="font-serif text-base font-semibold leading-tight pr-6">
                        {item.product.title}
                      </h4>
                      <p className="text-[10px] uppercase tracking-wider text-[color:var(--muted-foreground)]">
                        {item.product.category}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-[color:var(--border)] rounded-md overflow-hidden bg-[color:var(--ivory)]/30">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] transition-colors border-0 cursor-pointer bg-transparent"
                        >
                          <Minus className="h-2.5 w-2.5" />
                        </button>
                        <span className="px-2 text-xs font-semibold w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-[color:var(--muted-foreground)] hover:text-[color:var(--rose-deep)] transition-colors border-0 cursor-pointer bg-transparent"
                        >
                          <Plus className="h-2.5 w-2.5" />
                        </button>
                      </div>

                      <span className="font-serif font-bold text-xs text-[color:var(--rose-deep)]">
                        {formatCurrency(item.product.basePrice * item.quantity)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="absolute top-3 right-3 text-[color:var(--muted-foreground)] hover:text-red-700 cursor-pointer border-0 bg-transparent"
                    title="Remove item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            /* Checkout Form */
            <form id={formId} onSubmit={handleCheckoutSubmit} className="space-y-4">
              <p className="text-xs">
                Your details are used to coordinate delivery. See our{" "}
                <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">
                  privacy policy
                </a>
                .
              </p>
              {error && (
                <p role="alert" className="text-red-700 text-xs">
                  {error}
                </p>
              )}
              <h4 className="font-serif text-xl text-[color:var(--rose-deep)] font-medium mb-2 border-b border-[color:var(--border)] pb-2">
                Coordination Details
              </h4>
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                  Phone Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 99999 88888"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="your.email@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                  Shipping Address *
                </label>
                <textarea
                  required
                  placeholder="Complete door address..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full bg-white border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-[color:var(--muted-foreground)] font-semibold">
                  Pincode *
                </label>
                <input
                  type="text"
                  required
                  placeholder="403707"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full bg-white border border-[color:var(--border)] rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && !handoff && (
          <div className="p-6 border-t border-[color:var(--border)] bg-white/60 space-y-4">
            <div className="space-y-1.5 text-left">
              <div className="flex justify-between items-baseline text-xs text-[color:var(--muted-foreground)]">
                <span>Items Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between items-baseline border-t border-[color:var(--border)] pt-2.5">
                <span className="font-serif text-lg font-semibold text-[color:var(--foreground)]">
                  Estimated Order Total
                </span>
                <span className="font-serif text-xl font-bold text-[color:var(--rose-deep)]">
                  {formatCurrency(subtotal)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {!isCheckingOut ? (
                <button
                  onClick={() => setIsCheckingOut(true)}
                  className="w-full btn-primary border-0 cursor-pointer flex items-center justify-center gap-2 py-3 text-xs tracking-wider font-semibold"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsCheckingOut(false)}
                    className="flex-1 border border-[color:var(--border)] rounded-xl py-3 text-xs tracking-wider hover:bg-stone-50 cursor-pointer bg-transparent"
                  >
                    Back to Bag
                  </button>
                  <button
                    type="submit"
                    form={formId}
                    disabled={busy || !catalogReady || !name || !phone || !address || !pincode}
                    className="flex-1 btn-primary border-0 cursor-pointer flex items-center justify-center gap-2 py-3 text-xs tracking-wider disabled:opacity-40 disabled:cursor-not-allowed font-semibold"
                  >
                    <Send className="h-3.5 w-3.5" /> {busy ? "Saving…" : "Prepare inquiry"}
                  </button>
                </div>
              )}

              {!isCheckingOut && (
                <button
                  onClick={onClose}
                  className="w-full border border-[color:var(--border)] rounded-xl py-2.5 text-xs tracking-wider hover:bg-stone-50 transition-colors cursor-pointer bg-transparent"
                >
                  Continue Shopping
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
