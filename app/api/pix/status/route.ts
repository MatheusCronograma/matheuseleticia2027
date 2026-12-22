import { database, uuid, fail } from "../../../../lib/pix";
export async function POST(req: Request) {
  try {
    const { id } = await req.json();
    if (!uuid(id)) return fail(400);
    const { data } = await database()
      .from("wedding_payments")
      .select("state")
      .eq("id", id)
      .single();
    return data ? Response.json(data) : fail(404);
  } catch {
    return fail();
  }
}
