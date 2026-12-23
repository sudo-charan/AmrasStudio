import { createClient } from "@supabase/supabase-js";
const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
// Never accept service-role or secret keys in the client.
export const supabase =
  url && key && key.startsWith("sb_publishable_") && /^https:\/\/[^/]+\.supabase\.co$/.test(url)
    ? createClient(url, key)
    : null;
