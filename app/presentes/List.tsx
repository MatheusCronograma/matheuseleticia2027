"use client";
import { useState } from "react";
import Card from "../../components/Card";
import type { Gift } from "../../lib/wedding";
export default function List({ gifts }: { gifts: Gift[] }) {
  const [filter, set] = useState("");
  return (
    <>
      <div className="flex flex-wrap gap-2 justify-center my-9">
        {Object.entries({
          "": "Todos",
          home: "Casa",
          plane: "Viagem",
          wine: "Experiências",
        }).map(([key, label]) => (
          <button
            className="rounded-full border border-[#a4b29a] px-5 py-2 text-sm"
            key={key}
            aria-pressed={filter === key}
            onClick={() => set(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gifts
          .filter((g) => !filter || g.image === filter)
          .map((g) => (
            <Card key={g.id} gift={g} />
          ))}
      </div>
      {!gifts.some((g) => !filter || g.image === filter) && (
        <p role="status">Nenhum presente disponível nesta seleção.</p>
      )}
    </>
  );
}
