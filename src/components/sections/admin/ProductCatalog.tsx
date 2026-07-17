import React, { useState } from "react";
import { Plus } from "lucide-react";
import { CatalogItem } from "../../../types";

interface ProductCatalogProps {
  catalog: CatalogItem[];
  updateCatalogItem: (item: CatalogItem) => void;
  addCatalogItem: (item: CatalogItem) => void;
}

export default function ProductCatalog({
  catalog,
  updateCatalogItem,
  addCatalogItem,
}: ProductCatalogProps) {
  const [addingProduct, setAddingProduct] = useState(false);
  const [newProd, setNewProd] = useState({
    title: "",
    desc: "",
    category: "bouquets",
    price: "",
    image: "hero.jpg",
    inStock: true,
  });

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
          Product Catalog Showcase Variables
        </h2>
        <button
          onClick={() => setAddingProduct(!addingProduct)}
          className="btn-action-add cursor-pointer border-0"
        >
          <Plus className="h-4 w-4" /> Add Catalog Product
        </button>
      </div>

      {/* Adding Form Block */}
      {addingProduct && (
        <form
          onSubmit={handleAddProductSubmit}
          className="bg-white border border-[color:var(--border)] p-6 rounded-xl space-y-4 text-left"
        >
          <h4 className="font-serif text-lg font-semibold">New Catalog Product Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Product Title *</label>
              <input
                type="text"
                required
                placeholder="E.g. Canterbury Bells Pot"
                value={newProd.title}
                onChange={(e) => setNewProd({ ...newProd, title: e.target.value })}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Base Price (INR) *</label>
              <input
                type="number"
                required
                placeholder="₹"
                value={newProd.price}
                onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Category *</label>
              <select
                value={newProd.category}
                onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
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
              <label className="label-eyebrow text-[9px] block mb-1">Select Image Asset *</label>
              <select
                value={newProd.image}
                onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              >
                <option value="hero.jpg">Signature Rose Bouquet (hero)</option>
                <option value="bridal.jpg">Luxury Bridal Bouquet</option>
                <option value="single.jpg">Single Stem (tulip)</option>
                <option value="basket.jpg">Spring Woven Basket</option>
                <option value="lamp.jpg">Floral Ambient Lamp</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label-eyebrow text-[9px] block mb-1">Product Description</label>
            <textarea
              placeholder="Short catalog detail description..."
              value={newProd.desc}
              onChange={(e) => setNewProd({ ...newProd, desc: e.target.value })}
              className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none text-left"
              rows={2}
            />
          </div>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setAddingProduct(false)}
              className="btn-secondary py-1.5 px-4 text-xs cursor-pointer border-[color:var(--olive)] bg-transparent"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary py-1.5 px-4 text-xs cursor-pointer border-0"
            >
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
              {catalog.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="font-serif text-sm font-semibold text-[color:var(--foreground)] text-left">
                      {item.title}
                    </div>
                    <div className="text-[10px] text-[color:var(--muted-foreground)] max-w-xs text-left">
                      {item.desc}
                    </div>
                  </td>
                  <td className="capitalize text-xs font-semibold">{item.category}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-[color:var(--muted-foreground)]">₹</span>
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
                      className="switch-container cursor-pointer"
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
  );
}
