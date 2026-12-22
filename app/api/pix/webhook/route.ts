import {
  database,
  mp,
  uuid,
  matches,
  validSignature,
  fail,
  type Payment,
} from "../../../../lib/pix";
export async function POST(req: Request) {
  const id = new URL(req.url).searchParams.get("data.id") || "";
  if (!validSignature(req, id)) return fail(401);
  try {
    const p: Payment = await mp("/" + id);
    if (String(p.id) !== id) return fail(400);
    if (!uuid(p.external_reference)) return new Response(null, { status: 200 });
    const db = database();
    const { data: row, error } = await db
      .from("wedding_payments")
      .select("*")
      .eq("id", p.external_reference)
      .maybeSingle();
    if (error) return fail();
    if (!row || !matches(p, row)) return new Response(null, { status: 200 });
    const updated = new Date(p.date_last_updated).toISOString();
    const state = p.transaction_amount_refunded ? "refunded" : p.status;
    const result = await db
      .from("wedding_payments")
      .update({ state, mp_id: id, updated_mp: updated })
      .eq("id", row.id)
      .or("mp_id.is.null,mp_id.eq." + id)
      .or("updated_mp.is.null,updated_mp.lt." + updated);
    return result.error ? fail() : new Response(null, { status: 200 });
  } catch {
    return fail();
  }
}
