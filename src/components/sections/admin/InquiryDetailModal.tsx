import { X, Phone, Mail, MapPin } from "lucide-react";
import { useDialog } from "../../../utils/useDialog";
import { Inquiry } from "../../../types";

interface InquiryDetailModalProps {
  inquiry: Inquiry;
  onClose: () => void;
  updateInquiryStatus: (id: string, status: Inquiry["status"]) => Promise<void>;
}

export default function InquiryDetailModal({
  inquiry,
  onClose,
  updateInquiryStatus,
}: InquiryDetailModalProps) {
  const dialog = useDialog(true, onClose);
  return (
    <div
      ref={dialog}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Inquiry details"
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/55 backdrop-blur-sm"
    >
      <div className="bg-white border border-[color:var(--border)] rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10 text-left">
          <div>
            <span className="label-eyebrow text-[9px]">Log #{inquiry.id}</span>
            <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">
              Bespoke Design Specifications
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close inquiry details"
            className="text-[color:var(--foreground)]/60 hover:text-black cursor-pointer border-0 bg-transparent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto text-left text-xs md:text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="label-eyebrow text-[9px]">Client Profile</span>
              <div className="font-bold text-sm">{inquiry.name}</div>
              <div className="text-xs text-[color:var(--muted-foreground)] flex items-center gap-1">
                <Phone className="h-3 w-3" /> {inquiry.phone}
              </div>
              <div className="text-xs text-[color:var(--muted-foreground)] flex items-center gap-1">
                <Mail className="h-3 w-3" /> {inquiry.email || "N/A"}
              </div>
            </div>
            <div className="space-y-1">
              <span className="label-eyebrow text-[9px]">Shipping Address</span>
              <div className="text-xs leading-relaxed flex items-start gap-1">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[color:var(--rose-deep)]" />
                <span>{inquiry.shippingAddress || "N/A"}</span>
              </div>
              <div className="font-mono text-xs font-semibold pl-5 text-[color:var(--rose-deep)]">
                PIN code: {inquiry.pincode || "N/A"}
              </div>
            </div>
          </div>

          <div className="border-t border-[color:var(--border)] pt-4 space-y-4">
            <span className="label-eyebrow text-[9px]">Artisanal Selections</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[color:var(--ivory)] p-3 border border-[color:var(--border)] rounded">
                <span className="text-[10px] text-[color:var(--muted-foreground)] uppercase">
                  Silhouette Category
                </span>
                <p className="font-serif text-sm font-semibold">{inquiry.silhouette}</p>
              </div>
              <div className="bg-[color:var(--ivory)] p-3 border border-[color:var(--border)] rounded">
                <span className="text-[10px] text-[color:var(--muted-foreground)] uppercase">
                  Stems Customization Selection
                </span>
                <p className="text-xs font-semibold">
                  {inquiry.flowers.join(", ") || "Artisan Choice"}
                </p>
              </div>
              <div className="bg-[color:var(--ivory)] p-3 border border-[color:var(--border)] rounded">
                <span className="text-[10px] text-[color:var(--muted-foreground)] uppercase">
                  Wrapping choice
                </span>
                <p className="text-xs font-semibold">{inquiry.wrapType}</p>
              </div>
              <div className="bg-[color:var(--ivory)] p-3 border border-[color:var(--border)] rounded">
                <span className="text-[10px] text-[color:var(--muted-foreground)] uppercase">
                  Color Palette description
                </span>
                <p className="text-xs font-semibold italic">"{inquiry.colorTheme}"</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="border border-[color:var(--border)] p-2 rounded text-center">
                <span className="text-[9px] text-[color:var(--muted-foreground)] block">
                  Fairy Lights
                </span>
                <span
                  className={`text-xs font-bold ${inquiry.lights ? "text-[color:var(--olive)]" : "text-gray-400"}`}
                >
                  {inquiry.lights ? "Yes" : "No"}
                </span>
              </div>
              <div className="border border-[color:var(--border)] p-2 rounded text-center">
                <span className="text-[9px] text-[color:var(--muted-foreground)] block">
                  Pearl Accents
                </span>
                <span
                  className={`text-xs font-bold ${inquiry.pearls ? "text-[color:var(--olive)]" : "text-gray-400"}`}
                >
                  {inquiry.pearls ? "Yes" : "No"}
                </span>
              </div>
              <div className="border border-[color:var(--border)] p-2 rounded text-center">
                <span className="text-[9px] text-[color:var(--muted-foreground)] block">
                  Plushie Accent
                </span>
                <span
                  className={`text-xs font-bold ${inquiry.plushie ? "text-[color:var(--olive)]" : "text-gray-400"}`}
                >
                  {inquiry.plushie ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>

          {(inquiry.shippingAddress || inquiry.quantity || inquiry.items) && (
            <div className="space-y-2 border-t border-[color:var(--border)] pt-4 text-xs">
              <p>
                <strong>Reference:</strong> {inquiry.id}
              </p>
              {inquiry.quantity && (
                <p>
                  <strong>Quantity:</strong> {inquiry.quantity}
                </p>
              )}
              {inquiry.shippingAddress && (
                <p>
                  <strong>Delivery address:</strong> {inquiry.shippingAddress}, {inquiry.pincode}
                </p>
              )}
              {inquiry.items?.map((line) => (
                <p key={line.productId}>
                  {line.quantity} × {line.productId}
                </p>
              ))}
            </div>
          )}
          {inquiry.customNote && (
            <div className="border-t border-[color:var(--border)] pt-4">
              <span className="label-eyebrow text-[9px]">Handwritten Personalized Card</span>
              <div className="bg-[color:var(--beige)]/40 p-4 border border-dashed border-[color:var(--olive)]/30 rounded font-serif italic text-sm text-[color:var(--foreground)] mt-2">
                "{inquiry.customNote}"
              </div>
            </div>
          )}

          {inquiry.inspirationUrl && (
            <div className="border-t border-[color:var(--border)] pt-4">
              <span className="label-eyebrow text-[9px]">
                Client Uploaded Inspiration Reference
              </span>
              <div className="mt-2 border border-[color:var(--border)] rounded-lg overflow-hidden max-w-xs bg-[color:var(--stone)]/30">
                <img
                  loading="lazy"
                  decoding="async"
                  src={inquiry.inspirationUrl}
                  alt="Inspiration reference"
                  className="w-full max-h-[220px] object-contain"
                />
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[color:var(--border)] bg-[color:var(--stone)]/10 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="label-eyebrow text-[10px]">Change Status:</span>
            <select
              value={inquiry.status}
              onChange={(e) => {
                void updateInquiryStatus(inquiry.id, e.target.value as Inquiry["status"]).catch(
                  () => {},
                );
              }}
              className={`text-xs font-semibold border rounded-full px-3 py-1 focus:outline-none status-${inquiry.status.toLowerCase().replace(" ", "")}`}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <button
            onClick={onClose}
            className="btn-primary py-1.5 px-6 text-xs cursor-pointer border-0"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
