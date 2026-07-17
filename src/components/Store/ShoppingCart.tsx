import { useState } from "react";
import { X, Trash2, Plus, Minus, Send, ShoppingBag } from "lucide-react";
import { CartItem, Inquiry } from "../../types";
import { formatCurrency, cleanPhoneNumber } from "../../utils";

interface ShoppingCartProps {
  cartItems: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  whatsappNumber: string;
  onAddInquiry: (inquiry: Inquiry) => void;
  imageMap?: Record<string, string>;
  heroImg?: string;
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
  imageMap = {},
  heroImg = "",
}: ShoppingCartProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Checkout Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.basePrice * item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address || !pincode) return;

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
      id: "ord-" + Date.now(),
      timestamp: new Date().toISOString(),
      name,
      phone,
      email,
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

    onAddInquiry(newInquiry);

    // Format WhatsApp Message
    const textMessage = `🌸 *Amra's Studio - Store Catalog Order* 🌸
----------------------------------------
Hello Ayesha, I would like to place an order from your collection!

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

    const cleanNumber = cleanPhoneNumber(whatsappNumber);
    window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(textMessage)}`, "_blank");

    // Clean up
    onClearCart();
    setIsCheckingOut(false);
    onClose();
  };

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
            className="text-[color:var(--foreground)]/60 hover:text-black cursor-pointer border-0 bg-transparent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 text-left">
          {cartItems.length === 0 ? (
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
                      src={imageMap[item.product.image] || heroImg}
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
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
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
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-[color:var(--border)] bg-white/60 space-y-4">
            <div className="space-y-1.5 text-left">
              <div className="flex justify-between items-baseline text-xs text-[color:var(--muted-foreground)]">
                <span>Items Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between items-baseline border-t border-[color:var(--border)] pt-2.5">
                <span className="font-serif text-lg font-semibold text-[color:var(--foreground)]">
                  Total Order Price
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
                    onClick={handleCheckoutSubmit}
                    disabled={!name || !phone || !address || !pincode}
                    className="flex-1 btn-primary border-0 cursor-pointer flex items-center justify-center gap-2 py-3 text-xs tracking-wider disabled:opacity-40 disabled:cursor-not-allowed font-semibold"
                  >
                    <Send className="h-3.5 w-3.5" /> Order via WA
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
