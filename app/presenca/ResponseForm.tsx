"use client";
import { useEffect, useState, useRef } from "react";
import { connect } from "../../lib/database";
type Invite = { guest_name: string; response: string };
export default function ResponseForm() {
  const [db] = useState(connect);
  const [code, setCode] = useState("");
  const [guest, setGuest] = useState<Invite>();
  const [busy, setBusy] = useState(false);
  const [message, say] = useState("");
  const seq = useRef(0);
  async function request(input: string, answer: string | null = null) {
    const id = ++seq.current;
    const token = input.trim().split("#").pop() ?? "";
    if (!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(token)) {
      say("Confira o link ou código enviado pelos noivos.");
      return;
    }
    setBusy(true);
    say("");
    try {
      if (!db) throw Error();
      const { data, error } = await db
        .rpc("wedding_rsvp", { code: token, answer })
        .abortSignal(AbortSignal.timeout(12000))
        .maybeSingle<Invite>();
      if (id !== seq.current) return;
      if (error) throw error;
      if (!data) {
        setGuest(undefined);
        say("Convite inválido ou substituído. Solicite o link aos noivos.");
        return;
      }
      setCode(token);
      setGuest(data);
      if (answer)
        say(
          answer === "Confirmado"
            ? "Presença confirmada! Até o nosso grande dia."
            : "Agradecemos por nos avisar. Sentiremos sua falta!",
        );
    } catch {
      if (id === seq.current)
        say("Não foi possível verificar a resposta. Tente novamente.");
    } finally {
      if (id === seq.current) setBusy(false);
    }
  }
  useEffect(() => {
    const open = () => {
      seq.current++;
      setBusy(false);
      setGuest(undefined);
      setCode("");
      say("");
      if (location.hash) void request(location.hash);
    };
    window.addEventListener("hashchange", open);
    const timer = setTimeout(open, 0);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", open);
    };
    // The Supabase client is stable for the lifetime of the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="mt-5 text-sm">
      {guest ? (
        <>
          <h3 className="break-words">{guest.guest_name}</h3>
          <p>Você poderá celebrar conosco?</p>
          <div className="my-4">
            Resposta atual •{" "}
            {guest.response === "Recusado" ? "Não poderei ir" : guest.response}
          </div>
          {["Confirmado", "Recusado"].map((a, i) => (
            <button
              key={a}
              disabled={busy || guest.response === a}
              onClick={() => request(code, a)}
              className={
                "cta w-full mt-3 " +
                (i ? "!bg-white !text-[#52634c] border" : "")
              }
            >
              {i ? "Não poderei ir" : "Sim, estarei lá"}
            </button>
          ))}
          <p>
            Para mudar a resposta, abra este mesmo convite. O link é pessoal.
          </p>
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void request(code);
          }}
        >
          <p>
            Use o convite individual enviado pelos noivos. Se ainda não o
            recebeu, peça seu link a Matheus ou Leticia.
          </p>
          <label className="block mt-5">
            Link ou código do convite
            <input
              required
              autoComplete="off"
              disabled={busy}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </label>
          <button className="cta w-full" disabled={busy}>
            Abrir convite
          </button>
        </form>
      )}
      <div className="mt-4 font-medium" role="status">
        {busy ? "Aguarde…" : message}
      </div>
    </div>
  );
}
