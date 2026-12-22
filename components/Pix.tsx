"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
export default function Pix({
  giftId,
  amount,
  max,
}: {
  giftId: string;
  amount: number;
  max: number;
}) {
  const [email, set] = useState("");
  const [busy, lock] = useState(false);
  const [msg, say] = useState("");
  const [tx, save] = useState<{
    id: string;
    image: string;
    code: string;
    expires: string;
    amount: number;
  }>();
  const [done, end] = useState(false);
  const key = useRef({ input: "", id: "" });
  useEffect(() => {
    if (!tx || done) return;
    const until = Date.now() + 15 * 60000;
    const timer = setInterval(async () => {
      try {
        if (Date.now() > until) {
          clearInterval(timer);
          say("Consulta pausada. Confira seu banco antes de tentar novamente.");
          return;
        }
        const r = await fetch("/api/pix/status", {
          method: "POST",
          body: JSON.stringify({ id: tx.id }),
        });
        if (!r.ok) return;
        const { state } = await r.json();
        if (state === "approved") {
          say("Pagamento confirmado. Agradecemos pelo carinho!");
          end(true);
        } else if (
          ["cancelled", "rejected", "refunded", "charged_back"].includes(state)
        ) {
          say("Este Pix foi cancelado, recusado ou devolvido.");
          end(true);
        } else if (Date.parse(tx.expires) < Date.now()) {
          say("Prazo encerrado. Confira seu banco antes de tentar novamente.");
          end(true);
        }
      } catch {}
    }, 8000);
    return () => clearInterval(timer);
  }, [tx, done]);
  async function generate() {
    lock(true);
    say("");
    const input = JSON.stringify([amount, email]);
    if (key.current.input !== input)
      key.current = { input, id: crypto.randomUUID() };
    const id = key.current.id;
    try {
      const r = await fetch("/api/pix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, amount, email, giftId }),
      });
      if (!r.ok) throw Error();
      save({ ...(await r.json()), id, amount });
      say("");
    } catch {
      say(
        "Não foi possível gerar o Pix. Confira seus dados e tente novamente.",
      );
    } finally {
      lock(false);
    }
  }
  return (
    <div className="text-sm" data-pix-locked={Boolean(tx) || busy}>
      {!tx ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void generate();
          }}
        >
          <label>
            E-mail para o Mercado Pago
            <input
              required
              type="email"
              disabled={busy}
              maxLength={254}
              value={email}
              onChange={(e) => set(e.target.value.trim())}
            />
          </label>
          <p>
            O valor vai para os noivos. Confira o destinatário no aplicativo do
            banco antes de pagar.
          </p>
          <button
            className="cta w-full mt-4"
            disabled={busy || amount < 100 || amount > max}
          >
            {busy ? "Gerando…" : "Gerar Pix"}
          </button>
          {(amount < 100 || amount > max) &&
            "Escolha entre R$ 1,00 e o valor do presente."}
        </form>
      ) : (
        !done && (
          <>
            <p>
              Pix de{" "}
              {(tx.amount / 100).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}{" "}
              · Aguardando confirmação
            </p>
            <Image
              unoptimized
              className="mx-auto"
              src={"data:image/png;base64," + tx.image}
              alt="QR Code Pix"
              width={220}
              height={220}
            />
            <label>
              Pix Copia e Cola
              <input
                readOnly
                value={tx.code}
                onFocus={(e) => e.target.select()}
              />
            </label>
            <button
              className="cta w-full"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(tx.code);
                  say("Código copiado.");
                } catch {
                  say("Selecione o código e copie manualmente.");
                }
              }}
            >
              Copiar código
            </button>
            {tx.expires && (
              <p>Válido até {new Date(tx.expires).toLocaleString("pt-BR")}</p>
            )}
          </>
        )
      )}
      <div role="status">{msg}</div>
      {done && (
        <button className="underline" onClick={() => location.reload()}>
          Atualizar lista
        </button>
      )}
    </div>
  );
}
