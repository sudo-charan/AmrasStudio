import { useState } from "react";
import { Eye, Download } from "lucide-react";
import { Inquiry } from "../../../types";
import { csvCell } from "../../../utils/order";
import { formatDate } from "../../../utils";

interface InquiriesLogProps {
  inquiries: Inquiry[];
  updateInquiryStatus: (id: string, status: Inquiry["status"]) => Promise<void>;
  setSelectedInquiry: (inq: Inquiry) => void;
}

export default function InquiriesLog({
  inquiries,
  updateInquiryStatus,
  setSelectedInquiry,
}: InquiriesLogProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = inquiries.filter(
    (i) =>
      (status === "all" || i.status === status) &&
      `${i.id} ${i.name} ${i.phone} ${i.silhouette}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const exportToCSV = () => {
    if (filtered.length === 0) return;
    const headers = [
      "ID",
      "Timestamp",
      "Name",
      "Phone",
      "Email",
      "Silhouette",
      "Flowers",
      "ColorTheme",
      "WrapType",
      "Lights",
      "Pearls",
      "Plushie",
      "Budget",
      "Status",
      "CustomNote",
    ];

    const rows = filtered.map((i) => [
      i.id,
      i.timestamp,
      i.name,
      i.phone,
      i.email,
      i.silhouette,
      i.flowers.join(", "),
      i.colorTheme,
      i.wrapType,
      i.lights ? "YES" : "NO",
      i.pearls ? "YES" : "NO",
      i.plushie ? "YES" : "NO",
      i.budget,
      i.status,
      i.customNote,
      i.quantity,
      i.shippingAddress,
      i.pincode,
      JSON.stringify(i.items || []),
    ]);
    const csvContent = [[...headers, "Quantity", "Shipping Address", "Pincode", "Items"], ...rows]
      .map((r) => r.map(csvCell).join(","))
      .join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `amras_studio_inquiries_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
          Client Inquiries & Custom Orders Log
        </h2>
        <button
          onClick={exportToCSV}
          disabled={filtered.length === 0}
          className="btn-action-add cursor-pointer border-0 disabled:opacity-40 flex items-center gap-1.5"
        >
          <Download className="h-4 w-4" /> Export filtered CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          aria-label="Search inquiries"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer, product or reference"
          className="flex-1 min-w-48 border bg-white rounded-lg px-3 py-2 text-sm"
        />
        <select
          aria-label="Filter inquiry status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border bg-white rounded-lg px-3 py-2 text-sm"
        >
          {["all", "Pending", "In Progress", "Shipped", "Delivered", "Cancelled"].map((value) => (
            <option key={value} value={value}>
              {value === "all" ? "All statuses" : value}
            </option>
          ))}
        </select>
      </div>
      <div className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Client Details</th>
                <th>Bespoke Item</th>
                <th>Estimated Price</th>
                <th>Status</th>
                <th>Inquiry Details</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inq) => (
                <tr key={inq.id}>
                  <td className="text-xs">{formatDate(inq.timestamp)}</td>
                  <td>
                    <div className="font-semibold text-xs text-left">{inq.name}</div>
                    <div className="text-[10px] text-[color:var(--muted-foreground)] text-left">
                      {inq.phone}
                    </div>
                    <div className="text-[10px] text-[color:var(--muted-foreground)] text-left">
                      {inq.email || "No email"}
                    </div>
                  </td>
                  <td>
                    <div className="font-serif text-xs font-semibold text-left">
                      {inq.silhouette}
                    </div>
                    <div className="text-[9px] text-[color:var(--olive-soft)] text-left">
                      Stems: {inq.flowers.length > 0 ? inq.flowers.join(", ") : "Artisan choice"}
                    </div>
                  </td>
                  <td className="font-bold text-xs">₹{inq.budget || "N/A"}</td>
                  <td>
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        void updateInquiryStatus(inq.id, e.target.value as Inquiry["status"]).catch(
                          () => {},
                        )
                      }
                      className={`text-[10px] font-semibold border rounded-full px-2 py-0.5 focus:outline-none status-${inq.status.toLowerCase().replace(" ", "")}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <button
                      onClick={() => setSelectedInquiry(inq)}
                      className="text-xs text-[color:var(--olive)] flex items-center gap-1 hover:underline cursor-pointer border-0 bg-transparent"
                    >
                      <Eye className="h-4 w-4" /> View Full Specs
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-10 text-xs text-[color:var(--muted-foreground)]"
                  >
                    No inquiries match your selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
