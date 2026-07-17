import { LocalDatabase } from "../types";

const LOCAL_STORAGE_KEY = "amras_studio_db";

export const storageService = {
  getDatabase(): LocalDatabase | null {
    try {
      const data = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (!data) return null;
      return JSON.parse(data) as LocalDatabase;
    } catch {
      try {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      } catch {
        // Ignore browser environment storage access restrictions
      }
      return null;
    }
  },

  saveDatabase(db: LocalDatabase): void {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db));
    } catch {
      // Gracefully handle storage quota limits or sandbox blockages
    }
  },
};
