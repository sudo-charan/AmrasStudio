import { useCallback, useEffect, useState } from "react";
import type { CatalogItem, Inquiry, StoreSettings, LocalDatabase } from "../types";
import { DEFAULT_CATALOG, DEFAULT_SETTINGS } from "./defaults";
import { supabase } from "./supabase";

const initialDatabase: LocalDatabase = {
  catalog: DEFAULT_CATALOG,
  inquiries: [],
  settings: DEFAULT_SETTINGS,
};
const UPDATE_EVENT = "amras_catalog_changed";

function requireBackend() {
  if (!supabase) throw new Error("The studio backend is not configured.");
  return supabase;
}

function check(result: { error: { message: string } | null }) {
  if (result.error) throw new Error(result.error.message);
}

let publicCache: { value: Pick<LocalDatabase, "catalog" | "settings">; expires: number } | null =
  null;
let publicRequest: Promise<Pick<LocalDatabase, "catalog" | "settings">> | null = null;
async function fetchPublicData() {
  if (publicCache && publicCache.expires > Date.now()) return publicCache.value;
  if (publicRequest) return publicRequest;
  const client = requireBackend();
  publicRequest = (async () => {
    const [catalog, settings] = await Promise.all([
      client.from("products").select("*").order("created", { ascending: false }),
      client.from("store_settings").select("*").eq("id", 1).single(),
    ]);
    check(catalog);
    check(settings);
    const { id: _id, ...publicSettings } = settings.data as StoreSettings & { id: number };
    const value = { catalog: (catalog.data || []) as CatalogItem[], settings: publicSettings };
    publicCache = { value, expires: Date.now() + 3000 };
    return value;
  })();
  try {
    return await publicRequest;
  } finally {
    publicRequest = null;
  }
}
export async function submitInquiry(inquiry: Inquiry): Promise<"saved" | "whatsapp-only"> {
  if (!supabase) return "whatsapp-only";
  // No returning rows: anonymous guests never receive private inquiry records.
  const result = await supabase.from("inquiries").insert(inquiry);
  if (result.error?.code === "23505") {
    // Retrying the exact same UUID after an ambiguous network error is safe.
    const existing = await supabase.rpc("track_inquiry", { reference: inquiry.id });
    if (!existing.error && existing.data) return "saved";
  }
  check(result);
  return "saved";
}

export function useDatabase(admin = false) {
  const [db, setDb] = useState<LocalDatabase>(initialDatabase);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    try {
      const [publicData, inquiries] = await Promise.all([
        fetchPublicData(),
        admin
          ? supabase.from("inquiries").select("*").order("timestamp", { ascending: false })
          : Promise.resolve({ data: [], error: null }),
      ]);
      check(inquiries);
      setDb({ ...publicData, inquiries: (inquiries.data || []) as Inquiry[] });
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load studio data.");
    } finally {
      setLoading(false);
    }
  }, [admin]);

  useEffect(() => {
    void refresh();
    window.addEventListener(UPDATE_EVENT, refresh);
    window.addEventListener("focus", refresh);
    const timer = window.setInterval(refresh, admin ? 15000 : 60000);
    const channel = supabase
      ?.channel(`studio-${admin ? "admin" : "public"}-${crypto.randomUUID()}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "products" }, refresh)
      .on("postgres_changes", { event: "*", schema: "public", table: "store_settings" }, refresh);
    if (admin)
      channel?.on(
        "postgres_changes",
        { event: "*", schema: "public", table: "inquiries" },
        refresh,
      );
    channel?.subscribe();
    return () => {
      window.removeEventListener(UPDATE_EVENT, refresh);
      window.removeEventListener("focus", refresh);
      window.clearInterval(timer);
      if (channel && supabase) void supabase.removeChannel(channel);
    };
  }, [refresh, admin]);

  // Never expose cached administrative data in public views, even during sign-out.
  const publicDb = admin ? db : { ...db, inquiries: [] };
  async function mutate(action: () => PromiseLike<{ error: { message: string } | null }>) {
    try {
      setError("");
      check(await action());
      publicCache = null;
      await refresh();
      window.dispatchEvent(new Event(UPDATE_EVENT));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save changes.");
      throw err;
    }
  }
  async function prepareProduct(item: CatalogItem) {
    if (!item.image.startsWith("data:image/")) return item;
    const client = requireBackend();
    const file = await fetch(item.image).then((res) => res.blob());
    if (file.type !== "image/jpeg" || file.size > 3_000_000)
      throw new Error("Choose a JPEG image under 3 MB.");
    const path = `${crypto.randomUUID()}.jpg`;
    check(
      await client.storage
        .from("catalog-images")
        .upload(path, file, { contentType: file.type, upsert: false }),
    );
    return {
      ...item,
      image: client.storage.from("catalog-images").getPublicUrl(path).data.publicUrl,
    };
  }
  return {
    db: publicDb,
    loading,
    error,
    refresh,
    configured: Boolean(supabase),
    addInquiry: submitInquiry,
    updateCatalogItem: async (item: CatalogItem) => {
      const updated = await prepareProduct(item);
      await mutate(() =>
        requireBackend().from("products").update(updated).eq("id", item.id).select("id").single(),
      );
    },
    addCatalogItem: async (item: CatalogItem) => {
      const added = await prepareProduct(item);
      await mutate(() => requireBackend().from("products").insert(added).select("id").single());
    },
    deleteCatalogItem: (id: string) =>
      mutate(() => requireBackend().from("products").delete().eq("id", id).select("id").single()),
    updateInquiryStatus: (id: string, status: Inquiry["status"]) =>
      mutate(() =>
        requireBackend().from("inquiries").update({ status }).eq("id", id).select("id").single(),
      ),
    updateSettings: (settings: StoreSettings) =>
      mutate(() =>
        requireBackend().from("store_settings").update(settings).eq("id", 1).select("id").single(),
      ),
  };
}
