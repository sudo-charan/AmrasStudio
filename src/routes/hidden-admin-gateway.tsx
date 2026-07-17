import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Database,
  ClipboardList,
  Settings,
  LogOut,
  Check,
  Plus,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Eye,
  Trash2,
  ShieldCheck,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

import { useDatabase, CatalogItem, Inquiry } from "../lib/store";
import adminCss from "../styles/admin.css?url";

export const Route = createFileRoute("/hidden-admin-gateway")({
  head: () => ({
    title: "Merchant Admin Control Panel — Amra's Studio",
    meta: [{ name: "robots", content: "noindex,nofollow" }],
    links: [{ rel: "stylesheet", href: adminCss }],
  }),
  component: AdminGateway,
});

function AdminGateway() {
  const { db, updateCatalogItem, addCatalogItem, updateInquiryStatus, updateSettings } =
    useDatabase();
  const navigate = useNavigate();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Tab State
  const [activeTab, setActiveTab] = useState<"dash" | "catalog" | "inquiries" | "settings">("dash");

  // Local Catalog / Adding Form State
  const [addingProduct, setAddingProduct] = useState(false);
  const [newProd, setNewProd] = useState({
    title: "",
    desc: "",
    category: "bouquets",
    price: "",
    image: "hero.jpg",
    inStock: true,
  });

  // Detail Modal State
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  // Settings State
  const [settingsForm, setSettingsForm] = useState({
    whatsappNumber: "",
    email: "",
    address: "",
    targetAudience: "",
    instagram: "",
    youtube: "",
  });

  useEffect(() => {
    if (db.settings) {
      setSettingsForm({
        whatsappNumber: db.settings.whatsappNumber,
        email: db.settings.email,
        address: db.settings.address,
        targetAudience: db.settings.targetAudience || "Men & Women",
        instagram: db.settings.instagram || "",
        youtube: db.settings.youtube || "",
      });
    }
  }, [db.settings]);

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

  const handlePriceUpdate = (item: CatalogItem, priceStr: string) => {
    const priceVal = parseFloat(priceStr);
    if (!isNaN(priceVal) && priceVal >= 0) {
      updateCatalogItem({
        ...item,
        basePrice: priceVal,
      });
    }
  };

  const handleStockToggle = (item: CatalogItem) => {
    updateCatalogItem({
      ...item,
      inStock: !item.inStock,
    });
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceVal = parseFloat(newProd.price);
    if (!newProd.title || isNaN(priceVal)) return;

    const added: CatalogItem = {
      id: "prod-" + Date.now(),
      title: newProd.title,
      desc: newProd.desc,
      category: newProd.category,
      basePrice: priceVal,
      image: newProd.image,
      inStock: newProd.inStock,
      turnaroundDays: 5,
    };

    addCatalogItem(added);
    setNewProd({
      title: "",
      desc: "",
      category: "bouquets",
      price: "",
      image: "hero.jpg",
      inStock: true,
    });
    setAddingProduct(false);
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
    alert("Store settings updated successfully!");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[color:var(--ivory)] px-6">
        <div className="max-w-sm w-full text-center bg-white border border-[color:var(--border)] p-8 rounded-2xl shadow-sm">
          <span className="label-eyebrow">Amra's Studio</span>
          <h1 className="mt-4 font-serif text-4xl text-[color:var(--foreground)]">Admin Portal</h1>
          <p className="mt-3 text-xs text-[color:var(--muted-foreground)] leading-relaxed">
            Enter registered studio credentials to access catalog variables and client submissions.
          </p>

          {authError && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-left text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
            <div>
              <label className="label-eyebrow block mb-1 text-[10px]">Owner Email Address *</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="amrasstudio.co@gmail.com"
                className="w-full bg-transparent border-b border-[color:var(--olive)]/30 focus:border-[color:var(--olive)] py-2 text-xs outline-none"
              />
            </div>
            <div>
              <label className="label-eyebrow block mb-1 text-[10px]">Access Password *</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent border-b border-[color:var(--olive)]/30 focus:border-[color:var(--olive)] py-2 text-xs outline-none"
              />
            </div>
            <button type="submit" className="btn-primary w-full mt-6 text-xs py-2.5">
              Secure Sign in
            </button>
          </form>

          <div className="mt-6 border-t border-[color:var(--border)] pt-4">
            <Link
              to="/"
              className="text-xs tracking-widest uppercase text-[color:var(--olive)] hover:text-[color:var(--rose-deep)] transition-colors flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="h-3 w-3" /> Back to studio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Stats Calculations
  const totalInquiriesCount = db.inquiries.length;
  const pendingInquiriesCount = db.inquiries.filter((i) => i.status === "Pending").length;
  const activeCatalogCount = db.catalog.length;
  const outOfStockCount = db.catalog.filter((i) => !itemInStock(i)).length;

  function itemInStock(item: CatalogItem) {
    return item.inStock;
  }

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
            className="text-xs text-red-700 font-semibold flex items-center gap-1 hover:underline"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <aside className="md:col-span-3 space-y-2">
          <div className="font-sans text-[10px] uppercase font-bold text-[color:var(--muted-foreground)] tracking-widest px-3 mb-2">
            Controls
          </div>
          <button
            onClick={() => setActiveTab("dash")}
            className={`w-full admin-tab ${activeTab === "dash" ? "active" : ""}`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard Stats</span>
          </button>
          <button
            onClick={() => setActiveTab("catalog")}
            className={`w-full admin-tab ${activeTab === "catalog" ? "active" : ""}`}
          >
            <Database className="h-4 w-4" />
            <span>Product Catalog</span>
          </button>
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`w-full admin-tab ${activeTab === "inquiries" ? "active" : ""}`}
          >
            <ClipboardList className="h-4 w-4" />
            <span>Inquiries Logs ({pendingInquiriesCount} new)</span>
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full admin-tab ${activeTab === "settings" ? "active" : ""}`}
          >
            <Settings className="h-4 w-4" />
            <span>Store Settings</span>
          </button>

          <div className="pt-8 border-t border-[color:var(--border)]">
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
          {/* TAB 1: DASHBOARD STATS */}
          {activeTab === "dash" && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
                Studio Performance Overview
              </h2>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
                  <span className="text-[10px] text-[color:var(--muted-foreground)]">
                    Standard items
                  </span>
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
                    {db.settings.whatsappNumber}
                  </span>
                </div>
              </div>

              {/* Latest Submissions Table */}
              <div className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-[color:var(--border)] bg-[color:var(--stone)]/10 flex justify-between items-center">
                  <h3 className="font-serif text-xl font-semibold">Latest Client Submissions</h3>
                  <button
                    onClick={() => setActiveTab("inquiries")}
                    className="text-xs text-[color:var(--olive)] font-medium hover:underline"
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
                      {db.inquiries.slice(0, 5).map((inq) => (
                        <tr key={inq.id}>
                          <td>
                            {new Date(inq.timestamp).toLocaleDateString("en-IN", {
                              month: "short",
                              day: "numeric",
                            })}
                          </td>
                          <td>
                            <div className="font-semibold text-xs">{inq.name}</div>
                            <div className="text-[10px] text-[color:var(--muted-foreground)]">
                              {inq.phone}
                            </div>
                          </td>
                          <td className="font-serif text-xs">{inq.silhouette}</td>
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
                              className="text-xs text-[color:var(--olive)] flex items-center gap-1 hover:underline"
                            >
                              <Eye className="h-3.5 w-3.5" /> View
                            </button>
                          </td>
                        </tr>
                      ))}
                      {db.inquiries.length === 0 && (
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
          )}

          {/* TAB 2: PRODUCT CATALOG */}
          {activeTab === "catalog" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
                  Product Catalog Showcase Variables
                </h2>
                <button onClick={() => setAddingProduct(!addingProduct)} className="btn-action-add">
                  <Plus className="h-4 w-4" /> Add Catalog Product
                </button>
              </div>

              {/* Adding Form Block */}
              {addingProduct && (
                <form
                  onSubmit={handleAddProductSubmit}
                  className="bg-white border border-[color:var(--border)] p-6 rounded-xl space-y-4"
                >
                  <h4 className="font-serif text-lg font-semibold">
                    New Catalog Product Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label-eyebrow text-[9px] block mb-1">Product Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="E.g. Canterbury Bells Pot"
                        value={newProd.title}
                        onChange={(e) => setNewProd({ ...newProd, title: e.target.value })}
                        className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                      />
                    </div>
                    <div>
                      <label className="label-eyebrow text-[9px] block mb-1">
                        Base Price (INR) *
                      </label>
                      <input
                        type="number"
                        required
                        placeholder="₹"
                        value={newProd.price}
                        onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                        className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                      />
                    </div>
                    <div>
                      <label className="label-eyebrow text-[9px] block mb-1">Category *</label>
                      <select
                        value={newProd.category}
                        onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                        className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                      >
                        <option value="bouquets">Bouquets</option>
                        <option value="single">Single Stems</option>
                        <option value="basket">Baskets</option>
                        <option value="lamp">Lamps</option>
                        <option value="custom">Bespoke Abstraction</option>
                        <option value="addon">Add-on Item</option>
                      </select>
                    </div>
                    <div>
                      <label className="label-eyebrow text-[9px] block mb-1">
                        Select Image Asset *
                      </label>
                      <select
                        value={newProd.image}
                        onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
                        className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                      >
                        <option value="hero.jpg">Signature Rose Bouquet (hero)</option>
                        <option value="collection-bridal.jpg">Luxury Bridal Bouquet</option>
                        <option value="collection-single.jpg">Single Stem (tulip)</option>
                        <option value="collection-basket.jpg">Spring Woven Basket</option>
                        <option value="collection-lamp.jpg">Floral Ambient Lamp</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="label-eyebrow text-[9px] block mb-1">
                      Product Description
                    </label>
                    <textarea
                      placeholder="Short catalog detail description..."
                      value={newProd.desc}
                      onChange={(e) => setNewProd({ ...newProd, desc: e.target.value })}
                      className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none"
                      rows={2}
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setAddingProduct(false)}
                      className="btn-secondary py-1.5 px-4 text-xs"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary py-1.5 px-4 text-xs">
                      Save Product
                    </button>
                  </div>
                </form>
              )}

              {/* Product Listing Table */}
              <div className="bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Product Details</th>
                        <th>Category</th>
                        <th>Base Price (INR)</th>
                        <th>Stock Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {db.catalog.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div className="font-serif text-sm font-semibold text-[color:var(--foreground)]">
                              {item.title}
                            </div>
                            <div className="text-[10px] text-[color:var(--muted-foreground)] max-w-xs">
                              {item.desc}
                            </div>
                          </td>
                          <td className="capitalize text-xs font-semibold">{item.category}</td>
                          <td>
                            <div className="flex items-center gap-1">
                              <span className="text-xs text-[color:var(--muted-foreground)]">
                                ₹
                              </span>
                              <input
                                type="number"
                                defaultValue={item.basePrice}
                                onBlur={(e) => handlePriceUpdate(item, e.target.value)}
                                className="w-20 bg-transparent border-b border-[color:var(--border)] py-0.5 focus:border-[color:var(--olive)] text-xs text-left focus:outline-none font-bold"
                              />
                            </div>
                          </td>
                          <td>
                            <div
                              onClick={() => handleStockToggle(item)}
                              className="switch-container"
                            >
                              <div className={`switch-track ${item.inStock ? "active" : ""}`}>
                                <div className="switch-thumb" />
                              </div>
                              <span className="text-xs font-medium text-[color:var(--muted-foreground)]">
                                {item.inStock ? "In Stock" : "Out of Stock"}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOM INQUIRY LOGS */}
          {activeTab === "inquiries" && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
                Client Inquiries & Custom Orders Log
              </h2>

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
                      {db.inquiries.map((inq) => (
                        <tr key={inq.id}>
                          <td className="text-xs">
                            {new Date(inq.timestamp).toLocaleDateString("en-IN", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </td>
                          <td>
                            <div className="font-semibold text-xs">{inq.name}</div>
                            <div className="text-[10px] text-[color:var(--muted-foreground)]">
                              {inq.phone}
                            </div>
                            <div className="text-[10px] text-[color:var(--muted-foreground)]">
                              {inq.email || "No email"}
                            </div>
                          </td>
                          <td>
                            <div className="font-serif text-xs font-semibold">{inq.silhouette}</div>
                            <div className="text-[9px] text-[color:var(--olive-soft)]">
                              Stems:{" "}
                              {inq.flowers.length > 0 ? inq.flowers.join(", ") : "Artisan choice"}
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
                              className="text-xs text-[color:var(--olive)] flex items-center gap-1 hover:underline"
                            >
                              <Eye className="h-4 w-4" /> View Full Specs
                            </button>
                          </td>
                        </tr>
                      ))}
                      {db.inquiries.length === 0 && (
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
          )}

          {/* TAB 4: STUDIO SETTINGS */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
                Studio Global Configurations
              </h2>

              <form
                onSubmit={handleSettingsSubmit}
                className="bg-white border border-[color:var(--border)] p-6 rounded-xl space-y-4 max-w-xl"
              >
                <div className="space-y-3 text-left">
                  <div>
                    <label className="label-eyebrow text-[9px] block mb-1">
                      WhatsApp Target Contact Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsForm.whatsappNumber}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                      }
                      placeholder="+91 99999 99999"
                      className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] font-mono"
                    />
                    <p className="text-[10px] text-[color:var(--muted-foreground)] mt-1">
                      This number receives the formatted customer inquiry redirects.
                    </p>
                  </div>
                  <div>
                    <label className="label-eyebrow text-[9px] block mb-1">
                      Owner Email Destination *
                    </label>
                    <input
                      type="email"
                      required
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                    />
                  </div>
                  <div>
                    <label className="label-eyebrow text-[9px] block mb-1">
                      Studio Address Layout *
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsForm.address}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, address: e.target.value })
                      }
                      className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                    />
                  </div>
                  <div>
                    <label className="label-eyebrow text-[9px] block mb-1">
                      Target Audience Variable *
                    </label>
                    <input
                      type="text"
                      required
                      value={settingsForm.targetAudience}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, targetAudience: e.target.value })
                      }
                      className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label-eyebrow text-[9px] block mb-1">
                        Instagram handle
                      </label>
                      <input
                        type="text"
                        value={settingsForm.instagram}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, instagram: e.target.value })
                        }
                        className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                      />
                    </div>
                    <div>
                      <label className="label-eyebrow text-[9px] block mb-1">YouTube channel</label>
                      <input
                        type="text"
                        value={settingsForm.youtube}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, youtube: e.target.value })
                        }
                        className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[color:var(--border)] flex justify-end">
                  <button type="submit" className="btn-primary py-2 px-6 text-xs font-semibold">
                    Save Modifications
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* --- INQUIRY SPECS DETAIL MODAL --- */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/55 backdrop-blur-sm">
          <div className="bg-white border border-[color:var(--border)] rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-[color:var(--border)] flex justify-between items-center bg-[color:var(--stone)]/10">
              <div>
                <span className="label-eyebrow text-[9px]">Log #{selectedInquiry.id}</span>
                <h3 className="font-serif text-2xl text-[color:var(--rose-deep)]">
                  Bespoke Design Specifications
                </h3>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-[color:var(--foreground)]/60 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto text-left text-xs md:text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="label-eyebrow text-[9px]">Client Profile</span>
                  <div className="font-bold text-sm">{selectedInquiry.name}</div>
                  <div className="text-xs text-[color:var(--muted-foreground)] flex items-center gap-1">
                    <Phone className="h-3 w-3" /> {selectedInquiry.phone}
                  </div>
                  <div className="text-xs text-[color:var(--muted-foreground)] flex items-center gap-1">
                    <Mail className="h-3 w-3" /> {selectedInquiry.email || "N/A"}
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="label-eyebrow text-[9px]">Shipping Address</span>
                  <div className="text-xs leading-relaxed flex items-start gap-1">
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[color:var(--rose-deep)]" />
                    <span>{selectedInquiry.message || "N/A"}</span>
                  </div>
                  <div className="font-mono text-xs font-semibold pl-5">
                    Pincode Check: Goa delivery capabilities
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
                    <p className="font-serif text-sm font-semibold">{selectedInquiry.silhouette}</p>
                  </div>
                  <div className="bg-[color:var(--ivory)] p-3 border border-[color:var(--border)] rounded">
                    <span className="text-[10px] text-[color:var(--muted-foreground)] uppercase">
                      Stems Customization Selection
                    </span>
                    <p className="text-xs font-semibold">
                      {selectedInquiry.flowers.join(", ") || "Artisan Choice"}
                    </p>
                  </div>
                  <div className="bg-[color:var(--ivory)] p-3 border border-[color:var(--border)] rounded">
                    <span className="text-[10px] text-[color:var(--muted-foreground)] uppercase">
                      Wrapping wrapping choice
                    </span>
                    <p className="text-xs font-semibold">{selectedInquiry.wrapType}</p>
                  </div>
                  <div className="bg-[color:var(--ivory)] p-3 border border-[color:var(--border)] rounded">
                    <span className="text-[10px] text-[color:var(--muted-foreground)] uppercase">
                      Color Palette description
                    </span>
                    <p className="text-xs font-semibold italic">"{selectedInquiry.colorTheme}"</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="border border-[color:var(--border)] p-2 rounded text-center">
                    <span className="text-[9px] text-[color:var(--muted-foreground)] block">
                      Fairy Lights
                    </span>
                    <span
                      className={`text-xs font-bold ${selectedInquiry.lights ? "text-[color:var(--olive)]" : "text-gray-400"}`}
                    >
                      {selectedInquiry.lights ? "Yes (+₹100)" : "No"}
                    </span>
                  </div>
                  <div className="border border-[color:var(--border)] p-2 rounded text-center">
                    <span className="text-[9px] text-[color:var(--muted-foreground)] block">
                      Pearl Accents
                    </span>
                    <span
                      className={`text-xs font-bold ${selectedInquiry.pearls ? "text-[color:var(--olive)]" : "text-gray-400"}`}
                    >
                      {selectedInquiry.pearls ? "Yes (+₹80)" : "No"}
                    </span>
                  </div>
                  <div className="border border-[color:var(--border)] p-2 rounded text-center">
                    <span className="text-[9px] text-[color:var(--muted-foreground)] block">
                      Plushie Accent
                    </span>
                    <span
                      className={`text-xs font-bold ${selectedInquiry.plushie ? "text-[color:var(--olive)]" : "text-gray-400"}`}
                    >
                      {selectedInquiry.plushie ? "Yes (+₹299)" : "No"}
                    </span>
                  </div>
                </div>
              </div>

              {selectedInquiry.customNote && (
                <div className="border-t border-[color:var(--border)] pt-4">
                  <span className="label-eyebrow text-[9px]">Handwritten Personalized Card</span>
                  <div className="bg-[color:var(--beige)]/40 p-4 border border-dashed border-[color:var(--olive)]/30 rounded font-serif italic text-sm text-[color:var(--foreground)] mt-2">
                    "{selectedInquiry.customNote}"
                  </div>
                </div>
              )}

              {selectedInquiry.inspirationUrl && (
                <div className="border-t border-[color:var(--border)] pt-4">
                  <span className="label-eyebrow text-[9px]">
                    Client Uploaded Inspiration Reference
                  </span>
                  <div className="mt-2 border border-[color:var(--border)] rounded-lg overflow-hidden max-w-xs bg-[color:var(--stone)]/30">
                    <img
                      src={selectedInquiry.inspirationUrl}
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
                  value={selectedInquiry.status}
                  onChange={(e) => {
                    updateInquiryStatus(selectedInquiry.id, e.target.value as Inquiry["status"]);
                    setSelectedInquiry((prev) =>
                      prev ? { ...prev, status: e.target.value as Inquiry["status"] } : null,
                    );
                  }}
                  className={`text-xs font-semibold border rounded-full px-3 py-1 focus:outline-none status-${selectedInquiry.status.toLowerCase().replace(" ", "")}`}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="btn-primary py-1.5 px-6 text-xs"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
