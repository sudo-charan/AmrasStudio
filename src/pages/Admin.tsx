import { Link } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard,
  Database,
  ClipboardList,
  Settings,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import { useDatabase } from "../lib/store";
import { Inquiry } from "../types";
import LoginPortal from "../components/sections/admin/LoginPortal";
import DashboardStats from "../components/sections/admin/DashboardStats";
import ProductCatalog from "../components/sections/admin/ProductCatalog";
import InquiriesLog from "../components/sections/admin/InquiriesLog";
import StoreSettings from "../components/sections/admin/StoreSettings";
import InquiryDetailModal from "../components/sections/admin/InquiryDetailModal";

export default function Admin() {
  const {
    db,
    updateCatalogItem,
    addCatalogItem,
    deleteCatalogItem,
    updateInquiryStatus,
    updateSettings,
  } = useDatabase();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Tab State
  const [activeTab, setActiveTab] = useState<"dash" | "catalog" | "inquiries" | "settings">("dash");

  // Selected Inquiry Detail Modal
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      emailInput.toLowerCase().trim() === "amrasstudio.co@gmail.com" &&
      passwordInput === "admin123"
    ) {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError(
        "Invalid credentials. Enter owner email amrasstudio.co@gmail.com and password admin123",
      );
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmailInput("");
    setPasswordInput("");
  };

  if (!isAuthenticated) {
    return (
      <LoginPortal
        emailInput={emailInput}
        setEmailInput={setEmailInput}
        passwordInput={passwordInput}
        setPasswordInput={setPasswordInput}
        authError={authError}
        handleLogin={handleLogin}
      />
    );
  }

  const pendingInquiriesCount = db.inquiries.filter((i) => i.status === "Pending").length;

  // Sync modal view state on status changes
  const activeDetailInquiry = selectedInquiry
    ? db.inquiries.find((i) => i.id === selectedInquiry.id) || null
    : null;

  return (
    <div className="min-h-screen bg-[color:var(--ivory)] text-[color:var(--foreground)] flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-white border-b border-[color:var(--border)] px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-serif text-xl tracking-tight text-[color:var(--rose-deep)]">
              Amra's
            </span>
            <span className="label-eyebrow !text-[color:var(--olive-soft)]">Studio</span>
          </Link>
          <span className="h-4 w-px bg-[color:var(--border)]" />
          <div className="flex items-center gap-1.5 text-xs text-[color:var(--olive)] font-medium">
            <ShieldCheck className="h-4.5 w-4.5" />
            <span>Authorized Operations Panel</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-[color:var(--muted-foreground)]">Ayesha Amra · Owner</span>
          <button
            onClick={handleLogout}
            className="text-xs text-red-700 font-semibold flex items-center gap-1 hover:underline cursor-pointer border-0 bg-transparent"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <aside className="md:col-span-3 space-y-2">
          <div className="font-sans text-[10px] uppercase font-bold text-[color:var(--muted-foreground)] tracking-widest px-3 mb-2 text-left">
            Controls
          </div>
          <button
            onClick={() => setActiveTab("dash")}
            className={`w-full admin-tab ${activeTab === "dash" ? "active" : ""} cursor-pointer border-0 bg-transparent text-left`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard Stats</span>
          </button>
          <button
            onClick={() => setActiveTab("catalog")}
            className={`w-full admin-tab ${activeTab === "catalog" ? "active" : ""} cursor-pointer border-0 bg-transparent text-left`}
          >
            <Database className="h-4 w-4" />
            <span>Product Catalog</span>
          </button>
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`w-full admin-tab ${activeTab === "inquiries" ? "active" : ""} cursor-pointer border-0 bg-transparent text-left`}
          >
            <ClipboardList className="h-4 w-4" />
            <span>Inquiries Logs ({pendingInquiriesCount} new)</span>
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full admin-tab ${activeTab === "settings" ? "active" : ""} cursor-pointer border-0 bg-transparent text-left`}
          >
            <Settings className="h-4 w-4" />
            <span>Store Settings</span>
          </button>

          <div className="pt-8 border-t border-[color:var(--border)] text-left">
            <div className="bg-[color:var(--stone)]/40 p-4 rounded-lg space-y-2 text-xs">
              <p className="font-semibold text-xs text-[color:var(--rose-deep)] flex items-center gap-1">
                <ShieldCheck className="h-4 w-4" /> Operations Mode
              </p>
              <p className="text-[10px] text-[color:var(--muted-foreground)] leading-relaxed">
                Changes persist automatically in the local session database and reflect immediately
                on the storefront view.
              </p>
            </div>
          </div>
        </aside>

        {/* Dashboard Main Area */}
        <main className="md:col-span-9 bg-transparent space-y-6">
          {activeTab === "dash" && (
            <DashboardStats
              inquiries={db.inquiries}
              catalog={db.catalog}
              whatsappNumber={db.settings.whatsappNumber}
              setSelectedInquiry={setSelectedInquiry}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === "catalog" && (
            <ProductCatalog
              catalog={db.catalog}
              updateCatalogItem={updateCatalogItem}
              addCatalogItem={addCatalogItem}
              deleteCatalogItem={deleteCatalogItem}
            />
          )}

          {activeTab === "inquiries" && (
            <InquiriesLog
              inquiries={db.inquiries}
              updateInquiryStatus={updateInquiryStatus}
              setSelectedInquiry={setSelectedInquiry}
            />
          )}

          {activeTab === "settings" && (
            <StoreSettings settings={db.settings} updateSettings={updateSettings} />
          )}
        </main>
      </div>

      {/* --- INQUIRY SPECS DETAIL MODAL --- */}
      {activeDetailInquiry && (
        <InquiryDetailModal
          inquiry={activeDetailInquiry}
          onClose={() => setSelectedInquiry(null)}
          updateInquiryStatus={updateInquiryStatus}
        />
      )}
    </div>
  );
}
