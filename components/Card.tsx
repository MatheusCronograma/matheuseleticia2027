"use client";
import Pix from "./Pix";
import { House, Plane, Wine, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Gift } from "../lib/wedding";
const money = (n: number) =>
  (n / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export default function Card({ gift: g }: { gift: Gift }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [value, set] = useState("");
  const percent = Math.round((g.raisedCents * 100) / g.totalCents);
  const Icon = g.image === "plane" ? Plane : g.image === "wine" ? Wine : House;
  return (
    <article>
      <Icon size={76} strokeWidth={0.8} className="mx-auto my-6" />
      <h3>{g.name}</h3>
      <p>{g.description}</p>
      <div className="text-xs mt-6">
        {money(g.raisedCents)} de {money(g.totalCents)} · {percent}%
      </div>
      <progress
        aria-label={"Progresso de " + g.name}
        value={percent}
        max={100}
      />
      <button className="cta w-full" onClick={() => modal.current?.showModal()}>
        Contribuir
      </button>
      <dialog ref={modal} aria-label={g.name}>
        <button
          className="absolute right-3 top-3"
          aria-label="Fechar"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <h3>{g.name}</h3>
        {!g.pix && <p>Demonstração sem pagamento</p>}
        <div className="amounts">
          <div className="flex gap-2 justify-center my-6">
            {[50, 100, 200].map((v) => (
              <button
                aria-pressed={value === String(v)}
                key={v}
                onClick={() => set(String(v))}
              >
                R$ {v}
              </button>
            ))}
          </div>
          <label>
            Valor em reais
            <input
              inputMode="decimal"
              placeholder="Outro valor"
              value={value}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <output>
            {value &&
              (/^\d{1,7}([,.]\d{1,2})?$/.test(value) &&
              Number(value.replace(",", ".")) > 0
                ? "Selecionado • " +
                  money(Math.round(Number(value.replace(",", ".")) * 100))
                : "Informe um valor positivo válido")}
          </output>
        </div>
        {g.pix ? (
          <Pix
            giftId={g.id}
            amount={
              /^\d{1,7}([,.]\d{1,2})?$/.test(value)
                ? Math.round(Number(value.replace(",", ".")) * 100)
                : 0
            }
            max={g.totalCents}
          />
        ) : (
          <button disabled className="cta w-full mt-5">
            Pix indisponível
          </button>
        )}
      </dialog>
    </article>
  );
}
