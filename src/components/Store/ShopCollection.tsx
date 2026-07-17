import { useState } from "react";
import { CatalogItem, LocalDatabase } from "../../types";
import Filters from "./Filters";
import ProductGrid from "./ProductGrid";

interface ShopCollectionProps {
  db: LocalDatabase;
  imageMap: Record<string, string>;
  heroImg: string;
  onAddToCart: (item: CatalogItem, qty: number) => void;
}

export default function ShopCollection({
  db,
  imageMap,
  heroImg,
  onAddToCart,
}: ShopCollectionProps) {
  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Filtering Logic
  const filteredProducts = db.catalog
    .filter((item) => {
      // 1. Category
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // 2. Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const titleMatch = item.title.toLowerCase().includes(query);
        const descMatch = item.desc.toLowerCase().includes(query);
        if (!titleMatch && !descMatch) return false;
      }
      // 3. Price range
      if (priceRange !== "all") {
        const price = item.basePrice;
        if (priceRange === "under-500" && price >= 500) return false;
        if (priceRange === "500-1500" && (price < 500 || price > 1500)) return false;
        if (priceRange === "1500-2500" && (price < 1500 || price > 2500)) return false;
        if (priceRange === "over-2500" && price <= 2500) return false;
      }
      return true;
    })
    .sort((a, b) => {
      // Sorting Logic
      if (sortBy === "price-asc") {
        return a.basePrice - b.basePrice;
      }
      if (sortBy === "price-desc") {
        return b.basePrice - a.basePrice;
      }
      if (sortBy === "popularity") {
        return (b.popularity || 0) - (a.popularity || 0);
      }
      // newest default
      const dateA = a.created ? new Date(a.created).getTime() : 0;
      const dateB = b.created ? new Date(b.created).getTime() : 0;
      return dateB - dateA;
    });

  return (
    <div className="space-y-8 animate-fade-in">
      <Filters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <ProductGrid
        products={filteredProducts}
        imageMap={imageMap}
        heroImg={heroImg}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}
