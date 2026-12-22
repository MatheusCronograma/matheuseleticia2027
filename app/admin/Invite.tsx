"use client";
import { useRef, useState } from "react";
import { url } from "../../lib/wedding";
export default function Invite({
  name,
  code,
  renew,
}: {
  name: string;
  code: string;
  renew: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [notice, set] = useState("");
  const link = url + "presenca#" + code;
  return (
    <>
      <button
        type="button"
        aria-label={"Convite de " + name}
        onClick={() => {
          set("");
          modal.current?.showModal();
        }}
      >
        Convite
      </button>
      <dialog ref={modal} aria-label="Convite individual">
        <h3 className="break-words">{name}</h3>
        <p>
          Envie apenas a esta pessoa. Quem tiver o link pode ver o nome e
          alterar a resposta.
        </p>
        <label>
          Link individual
          <input readOnly value={link} onFocus={(e) => e.target.select()} />
        </label>
        <button
          className="cta w-full"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(link);
              set("Link copiado!");
            } catch {
              set("Selecione e copie o link acima.");
            }
          }}
        >
          Copiar link
        </button>
        <div role="status">{notice}</div>
        <div className="flex justify-between mt-5">
          <button
            onClick={() => {
              if (confirm("Invalidar o link anterior e gerar outro?")) {
                modal.current?.close();
                renew();
              }
            }}
          >
            Substituir link
          </button>
          <button onClick={() => modal.current?.close()}>Fechar</button>
        </div>
      </dialog>
    </>
  );
}
