import { Eye, Download } from "lucide-react";
import { Inquiry } from "../../../types";
import { formatDate } from "../../../utils";

interface InquiriesLogProps {
  inquiries: Inquiry[];
  updateInquiryStatus: (id: string, status: Inquiry["status"]) => void;
  setSelectedInquiry: (inq: Inquiry) => void;
}

export default function InquiriesLog({
  inquiries,
  updateInquiryStatus,
  setSelectedInquiry,
}: InquiriesLogProps) {
  const exportToCSV = () => {
    if (inquiries.length === 0) return;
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

    const rows = inquiries.map((i) => [
      i.id,
      i.timestamp,
      `"${i.name.replace(/"/g, '""')}"`,
      `"${i.phone.replace(/"/g, '""')}"`,
      `"${(i.email || "").replace(/"/g, '""')}"`,
      `"${i.silhouette.replace(/"/g, '""')}"`,
      `"${i.flowers.join(", ").replace(/"/g, '""')}"`,
      `"${(i.colorTheme || "").replace(/"/g, '""')}"`,
      `"${i.wrapType.replace(/"/g, '""')}"`,
      i.lights ? "YES" : "NO",
      i.pearls ? "YES" : "NO",
      i.plushie ? "YES" : "NO",
      i.budget,
      i.status,
      `"${(i.customNote || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `amras_studio_inquiries_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
          Client Inquiries & Custom Orders Log
        </h2>
        <button
          onClick={exportToCSV}
          disabled={inquiries.length === 0}
          className="btn-action-add cursor-pointer border-0 disabled:opacity-40 flex items-center gap-1.5"
        >
          <Download className="h-4 w-4" /> Export CSV Backup
        </button>
      </div>

      <div className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Client Details</th>
                <th>Bespoke Item</th>
                <th>Invoiced Price</th>
                <th>Status</th>
                <th>Inquiry Details</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inq) => (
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
                        updateInquiryStatus(inq.id, e.target.value as Inquiry["status"])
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
              {inquiries.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-10 text-xs text-[color:var(--muted-foreground)]"
                  >
                    No inquiries or custom requests recorded in the system.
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
