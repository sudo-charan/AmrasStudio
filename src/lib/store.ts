import { useState, useEffect } from "react";

export interface CatalogItem {
  id: string;
  title: string;
  desc: string;
  category: string;
  basePrice: number;
  image: string;
  inStock: boolean;
  turnaroundDays: number;
}

export interface Inquiry {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  email: string;
  silhouette: string;
  flowers: string[];
  colorTheme: string;
  wrapType: string;
  lights: boolean;
  pearls: boolean;
  plushie: boolean;
  customNote: string;
  inspirationUrl?: string;
  message: string;
  budget?: string;
  status: "Pending" | "In Progress" | "Shipped" | "Delivered" | "Cancelled";
}

export interface StoreSettings {
  whatsappNumber: string;
  email: string;
  address: string;
  targetAudience: string;
  instagram: string;
  youtube: string;
}

export interface LocalDatabase {
  catalog: CatalogItem[];
  inquiries: Inquiry[];
  settings: StoreSettings;
}

const DEFAULT_CATALOG: CatalogItem[] = [
  {
    id: "bridal-bouquets",
    title: "Bridal Bouquets",
    desc: "Everlasting bridal arrangements, designed around your day.",
    category: "bouquets",
    basePrice: 2999,
    image: "collection-bridal.jpg",
    inStock: true,
    turnaroundDays: 14,
  },
  {
    id: "handmade-bouquets",
    title: "Handmade Bouquets",
    desc: "Signature bouquets in seasonal palettes.",
    category: "bouquets",
    basePrice: 1499,
    image: "hero.jpg",
    inStock: true,
    turnaroundDays: 4,
  },
  {
    id: "single-flowers",
    title: "Single Flowers",
    desc: "One stem, one story — for quiet gestures.",
    category: "single",
    basePrice: 299,
    image: "collection-single.jpg",
    inStock: true,
    turnaroundDays: 2,
  },
  {
    id: "flower-baskets",
    title: "Flower Baskets",
    desc: "Woven baskets brimming with soft blooms.",
    category: "basket",
    basePrice: 1899,
    image: "collection-basket.jpg",
    inStock: true,
    turnaroundDays: 5,
  },
  {
    id: "floral-lamps",
    title: "Floral Lamps",
    desc: "Sculptural lamps that glow through petals.",
    category: "lamp",
    basePrice: 2199,
    image: "collection-lamp.jpg",
    inStock: true,
    turnaroundDays: 7,
  },
  {
    id: "custom-arrangements",
    title: "Custom Floral Arrangements",
    desc: "Commission a one-of-a-kind piece tailored to the person, the moment, and the palette you love.",
    category: "custom",
    basePrice: 1999,
    image: "about.jpg",
    inStock: true,
    turnaroundDays: 10,
  },
  {
    id: "gift-sets",
    title: "Personalized Gift Sets",
    desc: "Bespoke gift boxes with flower arrangements, custom cards, and delicate details.",
    category: "custom",
    basePrice: 2499,
    image: "collection-bridal.jpg",
    inStock: true,
    turnaroundDays: 8,
  },
  {
    id: "plushies",
    title: "Plushie Add-ons",
    desc: "Adorable soft plushies lovingly styled alongside your blooms.",
    category: "addon",
    basePrice: 299,
    image: "collection-single.jpg",
    inStock: true,
    turnaroundDays: 2,
  },
];

const DEFAULT_SETTINGS: StoreSettings = {
  whatsappNumber: "+919833772211", // default customizable testing phone number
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

const DB_KEY = "amras_studio_db";

export function getDatabase(): LocalDatabase {
  if (typeof window === "undefined") {
    return { catalog: DEFAULT_CATALOG, inquiries: DEFAULT_INQUIRIES, settings: DEFAULT_SETTINGS };
  }
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    const db: LocalDatabase = {
      catalog: DEFAULT_CATALOG,
      inquiries: DEFAULT_INQUIRIES,
      settings: DEFAULT_SETTINGS,
    };
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    return db;
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      catalog: parsed.catalog || DEFAULT_CATALOG,
      inquiries: parsed.inquiries || DEFAULT_INQUIRIES,
      settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
    };
  } catch (e) {
    return { catalog: DEFAULT_CATALOG, inquiries: DEFAULT_INQUIRIES, settings: DEFAULT_SETTINGS };
  }
}

export function saveDatabase(db: LocalDatabase) {
  if (typeof window === "undefined") return;
  localStorage.setItem(DB_KEY, JSON.stringify(db));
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
    addInquiry,
    updateInquiryStatus,
    updateSettings,
  };
}
