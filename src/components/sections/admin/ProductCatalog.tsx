import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import { ImagePlus, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { CatalogItem } from "../../../types";
import {
  catalogImageAssets,
  defaultCatalogImage,
  resolveCatalogImage,
} from "../../../lib/catalogImages";
import { formatCurrency } from "../../../utils";

interface ProductCatalogProps {
  catalog: CatalogItem[];
  updateCatalogItem: (item: CatalogItem) => Promise<void>;
  addCatalogItem: (item: CatalogItem) => Promise<void>;
  deleteCatalogItem: (id: string) => Promise<void>;
}

type CatalogFormState = {
  title: string;
  desc: string;
  category: string;
  basePrice: string;
  image: string;
  inStock: boolean;
  turnaroundDays: string;
  flowers: string;
  colors: string;
  popularity: string;
};

const CATEGORY_OPTIONS = [
  { value: "bouquets", label: "Bouquets" },
  { value: "single", label: "Single Stems" },
  { value: "basket", label: "Baskets" },
  { value: "lamp", label: "Lamps" },
  { value: "custom", label: "Custom / Bespoke" },
  { value: "plushies", label: "Plushies" },
  { value: "accessories", label: "Accessories" },
  { value: "addon", label: "Add-on Item" },
];

const blankProductForm: CatalogFormState = {
  title: "",
  desc: "",
  category: "bouquets",
  basePrice: "",
  image: defaultCatalogImage,
  inStock: true,
  turnaroundDays: "5",
  flowers: "",
  colors: "",
  popularity: "3",
};

function itemToForm(item: CatalogItem): CatalogFormState {
  return {
    title: item.title,
    desc: item.desc,
    category: item.category,
    basePrice: String(item.basePrice),
    image: item.image,
    inStock: item.inStock,
    turnaroundDays: String(item.turnaroundDays),
    flowers: item.flowers?.join(", ") || "",
    colors: item.colors?.join(", ") || "",
    popularity: item.popularity ? String(item.popularity) : "3",
  };
}

function parseList(value: string) {
  const entries = value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

  return entries.length ? entries : undefined;
}

function buildCatalogItem(form: CatalogFormState, existing?: CatalogItem): CatalogItem | null {
  const basePrice = Number.parseFloat(form.basePrice);
  const turnaroundDays = Number.parseInt(form.turnaroundDays, 10);
  const popularity = Number.parseInt(form.popularity, 10);

  if (!form.title.trim() || !Number.isFinite(basePrice) || basePrice < 0 || basePrice > 1000000)
    return null;

  return {
    id: existing?.id || `prod-${crypto.randomUUID()}`,
    title: form.title.trim(),
    desc: form.desc.trim(),
    category: form.category,
    basePrice,
    image: form.image.trim() || defaultCatalogImage,
    inStock: form.inStock,
    turnaroundDays: Number.isNaN(turnaroundDays) || turnaroundDays < 1 ? 1 : turnaroundDays,
    flowers: parseList(form.flowers),
    colors: parseList(form.colors),
    popularity: Number.isNaN(popularity)
      ? existing?.popularity
      : Math.min(Math.max(popularity, 1), 5),
    created: existing?.created || new Date().toISOString(),
  };
}

function getKnownAssetValue(image: string) {
  return catalogImageAssets.some((asset) => asset.value === image) ? image : "";
}

function getCustomImageValue(image: string) {
  if (image.startsWith("data:image/")) return "";
  if (catalogImageAssets.some((asset) => asset.value === image)) return "";
  return image;
}

function readProductImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10000000) {
      reject(new Error("Please upload a JPEG, PNG or WebP under 10 MB."));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const originalSrc = String(reader.result || "");
      const image = new Image();

      image.onload = () => {
        const maxSide = 1200;
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));

        const context = canvas.getContext("2d");
        if (!context) {
          resolve(originalSrc);
          return;
        }

        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };

      image.onerror = () => resolve(originalSrc);
      image.src = originalSrc;
    };

    reader.onerror = () => reject(new Error("Unable to read this image."));
    reader.readAsDataURL(file);
  });
}

interface ProductFormProps {
  form: CatalogFormState;
  setForm: Dispatch<SetStateAction<CatalogFormState>>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  submitLabel: string;
  idPrefix: string;
  error?: string;
}

function ProductForm({
  form,
  setForm,
  onSubmit,
  onCancel,
  submitLabel,
  idPrefix,
  error,
}: ProductFormProps) {
  const [imageError, setImageError] = useState("");
  const previewSrc = resolveCatalogImage(form.image);
  const isUploadedImage = form.image.startsWith("data:image/");

  const updateField = <T extends keyof CatalogFormState>(field: T, value: CatalogFormState[T]) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setImageError("");
      const imageData = await readProductImage(file);
      updateField("image", imageData);
    } catch (uploadError) {
      setImageError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      event.target.value = "";
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white border border-[color:var(--border)] p-6 rounded-xl space-y-5 text-left shadow-sm"
    >
      {(error || imageError) && (
        <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-100 rounded-md px-3 py-2">
          {error || imageError}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[180px_1fr] gap-5">
        <div className="space-y-3">
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-[color:var(--border)] bg-[color:var(--stone)]/30">
            <img
              loading="lazy"
              decoding="async"
              src={previewSrc}
              alt={form.title || "Product preview"}
              onError={(event) => {
                event.currentTarget.src = resolveCatalogImage(defaultCatalogImage);
              }}
              className="h-full w-full object-cover"
            />
          </div>
          <label
            htmlFor={`${idPrefix}-upload`}
            className="btn-secondary w-full py-2 px-3 text-[10px] cursor-pointer border-[color:var(--olive)] bg-transparent"
          >
            <ImagePlus className="h-3.5 w-3.5" />
            Upload Image
          </label>
          <input
            id={`${idPrefix}-upload`}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          {isUploadedImage && (
            <p className="text-[10px] text-[color:var(--muted-foreground)] leading-relaxed">
              Uploaded image is active for this product card.
            </p>
          )}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Product Title *</label>
              <input
                type="text"
                required
                placeholder="E.g. Canterbury Bells Pot"
                value={form.title}
                onChange={(event) => updateField("title", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Base Price (INR) *</label>
              <input
                type="number"
                min="0"
                required
                placeholder="INR"
                value={form.basePrice}
                onChange={(event) => updateField("basePrice", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Category *</label>
              <select
                value={form.category}
                onChange={(event) => updateField("category", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              >
                {CATEGORY_OPTIONS.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Turnaround Days *</label>
              <input
                type="number"
                min="1"
                required
                value={form.turnaroundDays}
                onChange={(event) => updateField("turnaroundDays", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Image Asset</label>
              <select
                value={getKnownAssetValue(form.image)}
                onChange={(event) => updateField("image", event.target.value || form.image)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              >
                <option value="">Custom / uploaded image</option>
                {catalogImageAssets.map((asset) => (
                  <option key={asset.value} value={asset.value}>
                    {asset.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Custom Image URL</label>
              <input
                type="url"
                placeholder="https://example.com/product.jpg"
                value={getCustomImageValue(form.image)}
                onChange={(event) => updateField("image", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Flowers</label>
              <input
                type="text"
                placeholder="Roses, Tulips, Orchids"
                value={form.flowers}
                onChange={(event) => updateField("flowers", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Colors</label>
              <input
                type="text"
                placeholder="Pink, White, Beige"
                value={form.colors}
                onChange={(event) => updateField("colors", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <div>
              <label className="label-eyebrow text-[9px] block mb-1">Popularity</label>
              <input
                type="number"
                min="1"
                max="5"
                value={form.popularity}
                onChange={(event) => updateField("popularity", event.target.value)}
                className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] text-left"
              />
            </div>
            <label className="flex items-center gap-3 border border-[color:var(--border)] rounded px-3 py-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(event) => updateField("inStock", event.target.checked)}
                className="h-4 w-4 accent-[color:var(--olive)]"
              />
              <span className="font-semibold text-[color:var(--foreground)]">
                Product is in stock
              </span>
            </label>
          </div>

          <div>
            <label className="label-eyebrow text-[9px] block mb-1">Product Description</label>
            <textarea
              placeholder="Short catalog detail description..."
              value={form.desc}
              onChange={(event) => updateField("desc", event.target.value)}
              className="w-full bg-transparent border border-[color:var(--border)] rounded px-3 py-2 text-xs focus:outline-none focus:border-[color:var(--olive)] resize-none text-left"
              rows={3}
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary py-1.5 px-4 text-xs cursor-pointer border-[color:var(--olive)] bg-transparent"
            >
              <X className="h-3.5 w-3.5" />
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary py-1.5 px-4 text-xs cursor-pointer border-0"
            >
              <Save className="h-3.5 w-3.5" />
              {submitLabel}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default function ProductCatalog({
  catalog,
  updateCatalogItem,
  addCatalogItem,
  deleteCatalogItem,
}: ProductCatalogProps) {
  const [addingProduct, setAddingProduct] = useState(false);
  const [newProd, setNewProd] = useState<CatalogFormState>(blankProductForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editProd, setEditProd] = useState<CatalogFormState>(blankProductForm);
  const [formError, setFormError] = useState("");

  const startAddProduct = () => {
    setAddingProduct(true);
    setEditingId(null);
    setNewProd(blankProductForm);
    setFormError("");
  };

  const startEditProduct = (item: CatalogItem) => {
    setEditingId(item.id);
    setAddingProduct(false);
    setEditProd(itemToForm(item));
    setFormError("");
  };

  const cancelForms = () => {
    setAddingProduct(false);
    setEditingId(null);
    setFormError("");
  };

  const handleAddProductSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const added = buildCatalogItem(newProd);
    if (!added) {
      setFormError("Product title and a valid non-negative price are required.");
      return;
    }

    try {
      await addCatalogItem(added);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to add product.");
      return;
    }
    setNewProd(blankProductForm);
    setAddingProduct(false);
    setFormError("");
  };

  const handleEditProductSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const currentItem = catalog.find((item) => item.id === editingId);
    if (!currentItem) return;

    const updated = buildCatalogItem(editProd, currentItem);
    if (!updated) {
      setFormError("Product title and a valid non-negative price are required.");
      return;
    }

    try {
      await updateCatalogItem(updated);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to update product.");
      return;
    }
    setEditingId(null);
    setFormError("");
  };

  const handleDeleteProduct = async (item: CatalogItem) => {
    const confirmed = window.confirm(`Delete "${item.title}" from the catalog?`);
    if (!confirmed) return;

    try {
      await deleteCatalogItem(item.id);
    } catch {
      return;
    }
    if (editingId === item.id) {
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div>
          <h2 className="font-serif text-3xl text-[color:var(--foreground)]">
            Product Catalog Showcase Variables
          </h2>
          <p className="text-xs text-[color:var(--muted-foreground)] mt-1">
            Manage products, storefront card copy, pricing, availability, and images.
          </p>
        </div>
        <button
          onClick={addingProduct ? cancelForms : startAddProduct}
          className="btn-action-add cursor-pointer border-0"
        >
          {addingProduct ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {addingProduct ? "Close Form" : "Add Catalog Product"}
        </button>
      </div>

      {addingProduct && (
        <ProductForm
          form={newProd}
          setForm={setNewProd}
          onSubmit={handleAddProductSubmit}
          onCancel={cancelForms}
          submitLabel="Save Product"
          idPrefix="new-product"
          error={formError}
        />
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {catalog.map((item) => {
          const isEditing = editingId === item.id;
          const imageSrc = resolveCatalogImage(item.image);

          return (
            <article
              key={item.id}
              className={
                isEditing
                  ? "xl:col-span-2"
                  : "bg-white border border-[color:var(--border)] rounded-xl overflow-hidden shadow-sm"
              }
            >
              {isEditing ? (
                <ProductForm
                  form={editProd}
                  setForm={setEditProd}
                  onSubmit={handleEditProductSubmit}
                  onCancel={cancelForms}
                  submitLabel="Update Product"
                  idPrefix={`edit-${item.id}`}
                  error={formError}
                />
              ) : (
                <div className="grid grid-cols-[116px_1fr] sm:grid-cols-[150px_1fr] min-h-[180px]">
                  <div className="relative bg-[color:var(--stone)]/30">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={imageSrc}
                      alt={item.title}
                      onError={(event) => {
                        event.currentTarget.src = resolveCatalogImage(defaultCatalogImage);
                      }}
                      className="h-full min-h-[180px] w-full object-cover"
                    />
                    <span
                      className={`absolute left-2 top-2 badge-stock ${
                        item.inStock ? "badge-in-stock" : "badge-out-of-stock"
                      }`}
                    >
                      {item.inStock ? "In Stock" : "Out"}
                    </span>
                  </div>
                  <div className="p-4 text-left flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="label-eyebrow text-[9px]">{item.category}</span>
                          <h3 className="font-serif text-xl font-semibold text-[color:var(--foreground)] leading-tight">
                            {item.title}
                          </h3>
                        </div>
                        <span className="font-serif font-bold text-sm text-[color:var(--rose-deep)] whitespace-nowrap">
                          {formatCurrency(item.basePrice)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[color:var(--muted-foreground)] leading-relaxed">
                        {item.desc || "No description added."}
                      </p>
                      <div className="flex flex-wrap gap-1.5 text-[10px] text-[color:var(--muted-foreground)]">
                        <span className="rounded border border-[color:var(--border)] px-2 py-1">
                          {item.turnaroundDays} days
                        </span>
                        {item.flowers?.map((flower) => (
                          <span
                            key={flower}
                            className="rounded border border-[color:var(--border)] px-2 py-1"
                          >
                            {flower}
                          </span>
                        ))}
                        {item.colors?.map((color) => (
                          <span
                            key={color}
                            className="rounded border border-[color:var(--border)] px-2 py-1"
                          >
                            {color}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        onClick={() => startEditProduct(item)}
                        className="btn-secondary py-1.5 px-3 text-[10px] cursor-pointer border-[color:var(--olive)] bg-transparent"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(item)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-red-200 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] font-semibold text-red-700 hover:bg-red-50 cursor-pointer bg-transparent"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
