import { Phone, Eye } from "lucide-react";
import { Inquiry, CatalogItem } from "../../../types";

interface DashboardStatsProps {
  inquiries: Inquiry[];
  catalog: CatalogItem[];
  whatsappNumber: string;
  setSelectedInquiry: (inq: Inquiry) => void;
  setActiveTab: (tab: "dash" | "catalog" | "inquiries" | "settings") => void;
}

export default function DashboardStats({
  inquiries,
  catalog,
  whatsappNumber,
  setSelectedInquiry,
  setActiveTab,
}: DashboardStatsProps) {
  const totalInquiriesCount = inquiries.length;
  const pendingInquiriesCount = inquiries.filter((i) => i.status === "Pending").length;
  const activeCatalogCount = catalog.length;
  const outOfStockCount = catalog.filter((i) => !i.inStock).length;

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl text-[color:var(--foreground)] text-left">
        Studio Performance Overview
      </h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
        <div className="stat-card">
          <span className="label-eyebrow text-[9px]">Total Inquiries</span>
          <div className="mt-2 font-serif text-4xl font-semibold text-[color:var(--rose-deep)]">
            {totalInquiriesCount}
          </div>
          <span className="text-[10px] text-[color:var(--muted-foreground)]">
            {pendingInquiriesCount} pending action
          </span>
        </div>
        <div className="stat-card">
          <span className="label-eyebrow text-[9px]">Catalog Products</span>
          <div className="mt-2 font-serif text-4xl font-semibold text-[color:var(--olive)]">
            {activeCatalogCount}
          </div>
          <span className="text-[10px] text-[color:var(--muted-foreground)]">Standard items</span>
        </div>
        <div className="stat-card">
          <span className="label-eyebrow text-[9px]">Out of Stock</span>
          <div className="mt-2 font-serif text-4xl font-semibold text-[color:var(--rose-deep)]">
            {outOfStockCount}
          </div>
          <span className="text-[10px] text-[color:var(--muted-foreground)]">
            Require replenishment
          </span>
        </div>
        <div className="stat-card">
          <span className="label-eyebrow text-[9px]">Contact Destination</span>
          <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-[color:var(--olive)]">
            <Phone className="h-3 w-3" />
            <span>WhatsApp Route</span>
          </div>
          <span className="text-[10px] text-[color:var(--muted-foreground)] block mt-1 overflow-hidden text-ellipsis">
            {whatsappNumber}
          </span>
        </div>
      </div>

      <div className="bg-white border border-[color:var(--border)] rounded-xl p-4 space-y-3">
        <h3 className="font-serif text-xl">Inquiry status breakdown</h3>
        {(["Pending", "In Progress", "Shipped", "Delivered", "Cancelled"] as const).map(
          (status) => {
            const count = inquiries.filter((i) => i.status === status).length;
            return (
              <div key={status} className="flex items-center gap-3 text-sm">
                <span className="w-24 shrink-0">{status}</span>
                <div className="flex-1 h-2 rounded-full bg-[color:var(--stone)]">
                  <div
                    className="h-2 rounded-full bg-[color:var(--olive)]"
                    style={{
                      width: `${totalInquiriesCount ? (count / totalInquiriesCount) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span>{count}</span>
              </div>
            );
          },
        )}
      </div>
      {/* Latest Submissions Table */}
      <div className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-[color:var(--border)] bg-[color:var(--stone)]/10 flex justify-between items-center">
          <h3 className="font-serif text-xl font-semibold">Latest Client Submissions</h3>
          <button
            onClick={() => setActiveTab("inquiries")}
            className="text-xs text-[color:var(--olive)] font-medium hover:underline cursor-pointer border-0 bg-transparent"
          >
            View All Logs
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Client</th>
                <th>Bespoke Item</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.slice(0, 5).map((inq) => (
                <tr key={inq.id}>
                  <td>
                    {new Date(inq.timestamp).toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td>
                    <div className="font-semibold text-xs text-left">{inq.name}</div>
                    <div className="text-[10px] text-[color:var(--muted-foreground)] text-left">
                      {inq.phone}
                    </div>
                  </td>
                  <td className="font-serif text-xs text-left">{inq.silhouette}</td>
                  <td>
                    <span
                      className={`status-pill status-${inq.status.toLowerCase().replace(" ", "")}`}
                    >
                      {inq.status}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => setSelectedInquiry(inq)}
                      className="text-xs text-[color:var(--olive)] flex items-center gap-1 hover:underline cursor-pointer border-0 bg-transparent"
                    >
                      <Eye className="h-3.5 w-3.5" /> View
                    </button>
                  </td>
                </tr>
              ))}
              {inquiries.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-8 text-xs text-[color:var(--muted-foreground)]"
                  >
                    No client submissions logged yet.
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
