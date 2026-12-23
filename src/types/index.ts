export interface CatalogItem {
  id: string;
  title: string;
  desc: string;
  category: string;
  basePrice: number;
  image: string;
  inStock: boolean;
  turnaroundDays: number;
  flowers?: string[];
  colors?: string[];
  popularity?: number;
  created?: string;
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
  quantity?: number;
  productId?: string;
  shippingAddress?: string;
  pincode?: string;
  items?: { productId: string; quantity: number }[];
  estimatedTotal?: number;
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

export interface CartItem {
  product: CatalogItem;
  quantity: number;
}
