import { active, database, mp, uuid, matches, fail } from "../../../lib/pix";
import { url } from "../../../lib/wedding";
export async function POST(req: Request) {
  if (!active()) return fail();
  if (
    req.headers.get("origin") !== new URL(url).origin ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return fail(403);
  try {
    const { giftId, amount, email, id } = await req.json();
    if (
      !uuid(giftId) ||
      !uuid(id) ||
      typeof email !== "string" ||
      email.length > 254 ||
      !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
      !Number.isSafeInteger(amount) ||
      amount < 100
    )
      return fail(400);
    const db = database();
    const { data: g } = await db
      .from("gifts")
      .select("name,total_cents")
      .eq("id", giftId)
      .eq("published", true)
      .single();
    if (!g || amount > g.total_cents) return fail(400);
    const { error } = await db
      .from("wedding_payments")
      .insert({ id, gift_id: giftId, amount });
    if (error) {
      if (error.code !== "23505") return fail();
      const { data: existing } = await db
        .from("wedding_payments")
        .select("id")
        .eq("id", id)
        .eq("gift_id", giftId)
        .eq("amount", amount)
        .eq("state", "pending")
        .gt("created_at", new Date(Date.now() - 15 * 60000).toISOString())
        .single();
      if (!existing) return fail(409);
    }
    const pay = await mp(
      "",
      {
        external_reference: id,
        transaction_amount: amount / 100,
        description: "Casamento Matheus e Leticia - " + g.name,
        payment_method_id: "pix",
        payer: { email },
        notification_url: url + "api/pix/webhook",
      },
      id,
    );
    if (!matches(pay, { id, amount, mp_id: null }) || !pay.id) return fail();
    const { error: binding } = await db
      .from("wedding_payments")
      .update({ mp_id: String(pay.id) })
      .eq("id", id)
      .is("mp_id", null);
    if (binding) return fail();
    const tx = pay.point_of_interaction?.transaction_data;
    if (!tx?.qr_code || !tx.qr_code_base64) return fail();
    return Response.json({
      code: tx.qr_code,
      image: tx.qr_code_base64,
      expires: pay.date_of_expiration,
    });
  } catch {
    return fail();
  }
}
