import { useState, useEffect } from "react";
import { CatalogItem, Inquiry, StoreSettings, LocalDatabase } from "../types";
import { storageService } from "../services/storage";

const DEFAULT_CATALOG: CatalogItem[] = [
  {
    id: "bridal-bouquets",
    title: "Bridal Bouquets",
    desc: "Everlasting bridal arrangements, designed around your day.",
    category: "bouquets",
    basePrice: 2999,
    image: "20260715_160111.jpg",
    inStock: true,
    turnaroundDays: 14,
    flowers: ["Roses", "Baby's Breath", "Orchids"],
    colors: ["Pink", "White", "Beige"],
    popularity: 5,
    created: "2026-01-10T12:00:00Z",
  },
  {
    id: "handmade-bouquets",
    title: "Handmade Bouquets",
    desc: "Signature bouquets in seasonal palettes.",
    category: "bouquets",
    basePrice: 1499,
    image: "20260715_160112.jpg",
    inStock: true,
    turnaroundDays: 4,
    flowers: ["Roses", "Tulips", "Lavender"],
    colors: ["Red", "Lavender", "Pink"],
    popularity: 4,
    created: "2026-02-15T12:00:00Z",
  },
  {
    id: "single-flowers",
    title: "Single Flowers",
    desc: "One stem, one story — for quiet gestures.",
    category: "single",
    basePrice: 299,
    image: "20260715_160333.jpg",
    inStock: true,
    turnaroundDays: 2,
    flowers: ["Tulips", "Roses", "Gerbera Daisies"],
    colors: ["Yellow", "Red", "Pink"],
    popularity: 4,
    created: "2026-03-01T12:00:00Z",
  },
  {
    id: "flower-baskets",
    title: "Flower Baskets",
    desc: "Woven baskets brimming with soft blooms.",
    category: "basket",
    basePrice: 1899,
    image: "20260715_160352.jpg",
    inStock: true,
    turnaroundDays: 5,
    flowers: ["Lilies", "Sunflowers", "Gerbera Daisies"],
    colors: ["Yellow", "White", "Pink"],
    popularity: 5,
    created: "2026-03-10T12:00:00Z",
  },
  {
    id: "floral-lamps",
    title: "Floral Lamps",
    desc: "Sculptural lamps that glow through petals.",
    category: "lamp",
    basePrice: 2199,
    image: "20260715_160436.jpg",
    inStock: true,
    turnaroundDays: 7,
    flowers: ["Lilies", "Sunflowers"],
    colors: ["Yellow", "Beige"],
    popularity: 5,
    created: "2026-03-20T12:00:00Z",
  },
  {
    id: "custom-arrangements",
    title: "Custom Floral Arrangements",
    desc: "Commission a one-of-a-kind piece tailored to the person, the moment, and the palette you love.",
    category: "custom",
    basePrice: 1999,
    image: "20260424_155841.jpg",
    inStock: true,
    turnaroundDays: 10,
    flowers: ["Roses", "Lilies", "Orchids"],
    colors: ["Beige", "Lavender", "Pink"],
    popularity: 3,
    created: "2026-04-01T12:00:00Z",
  },
  {
    id: "gift-sets",
    title: "Personalized Gift Sets",
    desc: "Bespoke gift boxes with flower arrangements, custom cards, and delicate details.",
    category: "custom",
    basePrice: 2499,
    image: "20260429_172500.jpg",
    inStock: true,
    turnaroundDays: 8,
    flowers: ["Roses", "Tulips"],
    colors: ["Pink", "Red", "White"],
    popularity: 4,
    created: "2026-04-10T12:00:00Z",
  },
  {
    id: "plushies",
    title: "Plushie Add-ons",
    desc: "Adorable soft plushies lovingly styled alongside your blooms.",
    category: "plushies",
    basePrice: 299,
    image: "20251103_180644.jpg",
    inStock: true,
    turnaroundDays: 2,
    flowers: [],
    colors: ["Beige", "White"],
    popularity: 4,
    created: "2026-04-15T12:00:00Z",
  },
  {
    id: "fairy-lights",
    title: "LED Fairy Lights",
    desc: "Warm golden copper string lights to add an ambient glow.",
    category: "accessories",
    basePrice: 100,
    image: "20251114_171304.jpg",
    inStock: true,
    turnaroundDays: 1,
    flowers: [],
    colors: ["Yellow"],
    popularity: 5,
    created: "2026-05-01T12:00:00Z",
  },
  {
    id: "pearl-accents",
    title: "Pearl Embellishments",
    desc: "Elegant strands of pearls to highlight bouquet wrappers.",
    category: "accessories",
    basePrice: 80,
    image: "20251128_092317.jpg",
    inStock: true,
    turnaroundDays: 1,
    flowers: [],
    colors: ["White"],
    popularity: 3,
    created: "2026-05-05T12:00:00Z",
  },
];

const DEFAULT_PRODUCT_IMAGE = "20260715_160112.jpg";

const DEFAULT_PRODUCT_IMAGE_BY_ID: Record<string, string> = {
  "bridal-bouquets": "20260715_160111.jpg",
  "handmade-bouquets": "20260715_160112.jpg",
  "single-flowers": "20260715_160333.jpg",
  "flower-baskets": "20260715_160352.jpg",
  "floral-lamps": "20260715_160436.jpg",
  "custom-arrangements": "20260424_155841.jpg",
  "gift-sets": "20260429_172500.jpg",
  plushies: "20251103_180644.jpg",
  "fairy-lights": "20251114_171304.jpg",
  "pearl-accents": "20251128_092317.jpg",
};

const DEFAULT_PRODUCT_IMAGE_BY_CATEGORY: Record<string, string> = {
  bouquets: "20260715_160112.jpg",
  single: "20260715_160333.jpg",
  basket: "20260715_160352.jpg",
  lamp: "20260715_160436.jpg",
  custom: "20260424_155841.jpg",
  plushies: "20251103_180644.jpg",
  accessories: "20251114_171304.jpg",
  addon: "20251114_171304.jpg",
};

const DEFAULT_SETTINGS: StoreSettings = {
  whatsappNumber: "+919833772211",
  email: "amrasstudio.co@gmail.com",
  address: "Margao, Goa, India, 403707",
  targetAudience: "Men & Women",
  instagram: "@amrasstudio.co",
  youtube: "@amrasstudio",
};

const DEFAULT_INQUIRIES: Inquiry[] = [
  {
    id: "inq-101",
    timestamp: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    name: "Rohan D'Souza",
    phone: "+91 98221 12345",
    email: "rohan@gmail.com",
    silhouette: "Handmade Bouquets",
    flowers: ["Roses", "Tulips", "Baby's Breath"],
    colorTheme: "Blush Pink & Beige",
    wrapType: "Handmade Paper",
    lights: true,
    pearls: false,
    plushie: false,
    customNote: "Happy 25th Wedding Anniversary Mom and Dad! Love, Rohan.",
    message: "I need this delivered in Margao by next Tuesday if possible. Thank you!",
    budget: "1800",
    status: "In Progress",
  },
  {
    id: "inq-102",
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    name: "Komal Sharma",
    phone: "+91 99110 54321",
    email: "komal.sharma@yahoo.com",
    silhouette: "Floral Lamps",
    flowers: ["Lilies", "Sunflowers"],
    colorTheme: "Warm Yellows & Neutrals",
    wrapType: "None",
    lights: true,
    pearls: true,
    plushie: true,
    customNote: "Happy Birthday Sis!",
    message: "Would love the fairy lights to be warm yellow.",
    budget: "2500",
    status: "Pending",
  },
];

function isCustomImageSource(image: string) {
  return /^(data:image\/|https?:\/\/|blob:|\/)/i.test(image);
}

function getDefaultProductImage(item: CatalogItem) {
  return (
    DEFAULT_PRODUCT_IMAGE_BY_ID[item.id] ||
    DEFAULT_PRODUCT_IMAGE_BY_CATEGORY[item.category] ||
    DEFAULT_PRODUCT_IMAGE
  );
}

function normalizeCatalogImages(catalog: CatalogItem[]) {
  let changed = false;

  const normalized = catalog.map((item) => {
    const image = item.image?.trim() || "";

    if (isCustomImageSource(image)) {
      return image === item.image ? item : { ...item, image };
    }

    if (image && image !== "hero.jpg") {
      return image === item.image ? item : { ...item, image };
    }

    changed = true;
    return {
      ...item,
      image: getDefaultProductImage(item),
    };
  });

  return { catalog: normalized, changed };
}

export function getDatabase(): LocalDatabase {
  localStorage.removeItem("amras_db"); // TEMPORARY CLEAR FOR UPDATE
  const localDb = storageService.getDatabase();
  if (!localDb) {
    const { catalog } = normalizeCatalogImages(DEFAULT_CATALOG);
    const initialDb: LocalDatabase = {
      catalog,
      inquiries: DEFAULT_INQUIRIES,
      settings: DEFAULT_SETTINGS,
    };
    storageService.saveDatabase(initialDb);
    return initialDb;
  }
  const { catalog, changed } = normalizeCatalogImages(localDb.catalog || DEFAULT_CATALOG);
  const nextDb = {
    catalog,
    inquiries: localDb.inquiries || DEFAULT_INQUIRIES,
    settings: { ...DEFAULT_SETTINGS, ...localDb.settings },
  };

  if (changed) {
    storageService.saveDatabase(nextDb);
  }

  return nextDb;
}

export function saveDatabase(db: LocalDatabase) {
  storageService.saveDatabase(db);
  window.dispatchEvent(new Event("amras_db_update"));
}

export function useDatabase() {
  const [db, setDb] = useState<LocalDatabase>(() => getDatabase());

  useEffect(() => {
    const handleUpdate = () => {
      setDb(getDatabase());
    };
    window.addEventListener("amras_db_update", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("amras_db_update", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const updateCatalogItem = (updated: CatalogItem) => {
    const updatedCatalog = db.catalog.map((item) => (item.id === updated.id ? updated : item));
    const newDb = { ...db, catalog: updatedCatalog };
    saveDatabase(newDb);
    setDb(newDb);
  };

  const addCatalogItem = (newItem: CatalogItem) => {
    const newDb = { ...db, catalog: [...db.catalog, newItem] };
    saveDatabase(newDb);
    setDb(newDb);
  };

  const deleteCatalogItem = (id: string) => {
    const newDb = { ...db, catalog: db.catalog.filter((item) => item.id !== id) };
    saveDatabase(newDb);
    setDb(newDb);
  };

  const addInquiry = (newInquiry: Inquiry) => {
    const newDb = { ...db, inquiries: [newInquiry, ...db.inquiries] };
    saveDatabase(newDb);
    setDb(newDb);
  };

  const updateInquiryStatus = (id: string, status: Inquiry["status"]) => {
    const updatedInquiries = db.inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    const newDb = { ...db, inquiries: updatedInquiries };
    saveDatabase(newDb);
    setDb(newDb);
  };

  const updateSettings = (newSettings: StoreSettings) => {
    const newDb = { ...db, settings: newSettings };
    saveDatabase(newDb);
    setDb(newDb);
  };

  return {
    db,
    updateCatalogItem,
    addCatalogItem,
    deleteCatalogItem,
    addInquiry,
    updateInquiryStatus,
    updateSettings,
  };
}
