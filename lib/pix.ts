import { createClient } from "@supabase/supabase-js";
import { createHmac, timingSafeEqual } from "node:crypto";
const env = process.env;
export const active = () =>
  Boolean(
    env.PIX_ENABLED === "true" &&
    env.MP_ACCESS_TOKEN &&
    env.MP_WEBHOOK_SECRET &&
    env.MP_COLLECTOR_ID &&
    env.SUPABASE_SECRET_KEY &&
    env.NEXT_PUBLIC_SUPABASE_URL,
  );
export function database() {
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL!, env.SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
export const uuid = (v: unknown) =>
  typeof v === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(
    v,
  );
export async function mp(path: string, body?: object, key?: string) {
  const response = await fetch(
    "https://api.mercadopago.com/v1/payments" + path,
    {
      method: body ? "POST" : "GET",
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
      headers: {
        Authorization: "Bearer " + env.MP_ACCESS_TOKEN,
        "Content-Type": "application/json",
        ...(key ? { "X-Idempotency-Key": key } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    },
  );
  if (!response.ok) throw Error("Mercado Pago");
  return response.json();
}
export function validSignature(req: Request, id: string) {
  const secret = env.MP_WEBHOOK_SECRET;
  const request = req.headers.get("x-request-id");
  const { ts, v1 } = Object.fromEntries(
    (req.headers.get("x-signature") || "")
      .split(",")
      .map((s) => s.trim().split("=")),
  );
  if (
    !secret ||
    !request ||
    !/^\d+$/.test(id) ||
    !/^\d{10,13}$/.test(ts) ||
    !/^[a-f0-9]{64}$/i.test(v1)
  )
    return false;
  const expected = createHmac("sha256", secret)
    .update("id:" + id + ";request-id:" + request + ";ts:" + ts + ";")
    .digest();
  return timingSafeEqual(expected, Buffer.from(v1, "hex"));
}
export type Payment = {
  id: number;
  external_reference: string;
  collector_id: number;
  transaction_amount: number;
  currency_id: string;
  live_mode: boolean;
  payment_method_id: string;
  status: string;
  date_last_updated: string;
  transaction_amount_refunded?: number;
};
export function matches(
  p: Payment,
  row: { id: string; amount: number; mp_id: string | null },
) {
  return (
    p.live_mode === true &&
    String(p.collector_id) === env.MP_COLLECTOR_ID &&
    p.currency_id === "BRL" &&
    p.payment_method_id === "pix" &&
    p.external_reference === row.id &&
    Number(p.transaction_amount) === row.amount / 100 &&
    (!row.mp_id || row.mp_id === String(p.id))
  );
}
export const fail = (status = 503) =>
  Response.json({ error: true }, { status });
