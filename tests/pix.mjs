import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { validSignature, matches } from "../lib/pix.ts";
test("Assinatura exige o identificador assinado", () => {
  process.env.MP_WEBHOOK_SECRET = "test-only";
  const mac = createHmac("sha256", "test-only")
    .update("id:123;request-id:abc;ts:1730000000;")
    .digest("hex");
  const r = new Request("https://example.com", {
    headers: {
      "x-request-id": "abc",
      "x-signature": "ts=1730000000,v1=" + mac,
    },
  });
  assert.ok(validSignature(r, "123"));
  assert.ok(!validSignature(r, "124"));
  assert.ok(!validSignature(new Request("https://example.com"), "123"));
});
test("Valida recebedor, valor, ambiente e referência", () => {
  process.env.MP_COLLECTOR_ID = "22";
  const row = { id: "ref", mp_id: "123", amount: 1500 };
  const payment = {
    id: 123,
    collector_id: 22,
    transaction_amount: 15,
    currency_id: "BRL",
    payment_method_id: "pix",
    external_reference: "ref",
    live_mode: true,
  };
  assert.ok(matches(payment, row));
  for (const change of [
    { collector_id: 23 },
    { id: 2 },
    { transaction_amount: 16 },
    { live_mode: false },
    { currency_id: "USD" },
    { external_reference: "other" },
    { payment_method_id: "other" },
  ])
    assert.ok(!matches({ ...payment, ...change }, row));
});
