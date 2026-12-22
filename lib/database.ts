import { createClient } from "@supabase/supabase-js";
import { demo, type Gift } from "./wedding";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export function connect() {
  return url && key
    ? createClient(url, key, {
        auth: { persistSession: false, detectSessionInUrl: false },
      })
    : null;
}
export async function catalog(): Promise<Gift[]> {
  const db = connect();
  if (!db) return demo.list();
  try {
    const { data, error } = await db
      .from("gifts")
      .select("id,name,description,image,totalCents:total_cents")
      .eq("published", true)
      .order("name")
      .abortSignal(AbortSignal.timeout(5000));
    if (error) return [];
    return data.map((g) => ({ ...g, raisedCents: 0 }));
  } catch {
    return [];
  }
}
