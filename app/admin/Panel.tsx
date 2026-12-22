"use client";
import { useState, type FormEvent } from "react";
import Invite from "./Invite";
import { connect } from "../../lib/database";
import { Pencil, Trash2, Leaf } from "lucide-react";
type Row = {
  invite_code?: string;
  id: string;
  name: string;
  status?: string;
  description?: string;
  total_cents?: number;
  published?: boolean;
  image?: string;
};
export default function Panel() {
  const [db] = useState(connect);
  const [rows, set] = useState<Row[] | null>(null);
  const [table, tab] = useState<"guests" | "gifts">("guests");
  const [edit, select] = useState<Row>();
  const [message, say] = useState("");
  const [busy, lock] = useState(false);
  const guest = table === "guests";
  async function run(action: () => Promise<void>) {
    if (busy) return;
    lock(true);
    say("");
    try {
      await action();
    } catch {
      say(
        "Não foi possível concluir. Verifique a conexão e o acesso ao banco.",
      );
    } finally {
      lock(false);
    }
  }
  async function load(target = table) {
    if (!db) return;
    const { data: admin, error: access } = await db
      .from("wedding_admins")
      .select("id")
      .maybeSingle();
    if (access) throw access;
    if (!admin) {
      set(null);
      await db.auth.signOut({ scope: "local" });
      say("Conta sem acesso ou sessão expirada.");
      return;
    }
    const { data, error } = await db.from(target).select("*").order("name");
    if (error) throw error;
    set(data);
    tab(target);
    select(undefined);
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const field = (key: string) => String(fields.get(key) ?? "").trim();
    void run(async () => {
      if (!db) return;
      if (!rows) {
        const { error } = await db.auth.signInWithPassword({
          email: field("email"),
          password: String(fields.get("password")),
        });
        if (error) {
          say("Não foi possível entrar. Confira o e-mail e a senha.");
          return;
        }
        await load();
        return;
      }
      const name = field("name");
      if (!name || (!guest && !field("description"))) {
        say("Preencha os campos obrigatórios.");
        return;
      }
      const values: Partial<Row> = guest
        ? { name, status: field("status") }
        : {
            name,
            description: field("description"),
            total_cents: Math.round(Number(field("amount")) * 100),
            image: field("image"),
            published: fields.has("published"),
          };
      const query = edit
        ? db.from(table).update(values).eq("id", edit.id)
        : db.from(table).insert(values);
      const { error } = await query.select("id").single();
      if (error) throw error;
      await load();
      say("Alterações salvas.");
    });
  }
  return (
    <>
      <small>12 de setembro de 2027</small>
      <h1>Painel dos noivos</h1>
      {!db ? (
        <p>Conexão com o Supabase pendente.</p>
      ) : (
        <>
          {rows && (
            <>
              <div className="flex flex-wrap gap-2 my-6">
                <button
                  aria-pressed={guest}
                  disabled={busy}
                  onClick={() => run(() => load("guests"))}
                >
                  Convidados
                </button>
                <button
                  aria-pressed={!guest}
                  disabled={busy}
                  onClick={() => run(() => load("gifts"))}
                >
                  Presentes
                </button>
                <button
                  className="ml-auto"
                  disabled={busy}
                  onClick={() =>
                    run(async () => {
                      set(null);
                      select(undefined);
                      await db.auth.signOut({ scope: "local" });
                    })
                  }
                >
                  Sair
                </button>
              </div>
              <div className="summary">
                {rows.length} {guest ? "convidados" : "presentes"} ·{" "}
                {
                  rows.filter((r) =>
                    guest ? r.status === "Confirmado" : r.published,
                  ).length
                }{" "}
                {guest ? "confirmados" : "publicados"}
              </div>
            </>
          )}
          <div
            className={
              rows
                ? "grid md:grid-cols-[340px_1fr] gap-8 items-start"
                : "max-w-sm mx-auto mt-8"
            }
          >
            <form
              key={rows ? table + (edit?.id ?? rows.length) : "login"}
              onSubmit={submit}
            >
              <Leaf className="mb-3" />
              <h3>
                {rows
                  ? (edit ? "Editar" : "Adicionar") +
                    (guest ? " convidado" : " presente")
                  : "Acesso restrito"}
              </h3>
              {!rows ? (
                <>
                  <label>
                    E-mail
                    <input
                      name="email"
                      type="email"
                      autoComplete="username"
                      required
                    />
                  </label>
                  <label>
                    Senha
                    <input
                      type="password"
                      name="password"
                      autoComplete="current-password"
                      required
                    />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    Nome
                    <input
                      name="name"
                      defaultValue={edit?.name}
                      maxLength={guest ? 120 : 80}
                      required
                    />
                  </label>
                  {guest ? (
                    <label>
                      Presença
                      <select name="status" defaultValue={edit?.status}>
                        <option>Pendente</option>
                        <option>Confirmado</option>
                        <option>Recusado</option>
                      </select>
                    </label>
                  ) : (
                    <>
                      <label>
                        Descrição
                        <textarea
                          name="description"
                          defaultValue={edit?.description}
                          maxLength={240}
                          required
                        />
                      </label>
                      <label>
                        Valor em reais
                        <input
                          name="amount"
                          type="number"
                          min="0.01"
                          max="9999999.99"
                          step="0.01"
                          defaultValue={
                            edit?.total_cents
                              ? edit.total_cents / 100
                              : undefined
                          }
                          required
                        />
                      </label>
                      <label>
                        Ilustração
                        <select name="image" defaultValue={edit?.image}>
                          <option value="plane">Avião</option>
                          <option value="home">Casa</option>
                          <option value="wine">Taça</option>
                        </select>
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          name="published"
                          defaultChecked={edit?.published}
                        />{" "}
                        Publicar no site
                      </label>
                    </>
                  )}
                </>
              )}
              <button className="cta w-full" disabled={busy}>
                {busy ? "Aguarde…" : rows ? "Salvar" : "Entrar"}
              </button>
              {edit && (
                <button type="button" onClick={() => select(undefined)}>
                  Cancelar
                </button>
              )}
              <div role="status">{message}</div>
            </form>
            {rows && (
              <ul>
                {!rows.length && <li>Nenhum cadastro ainda.</li>}
                {rows.map((r) => (
                  <li className="flex-wrap" key={r.id}>
                    <div className="basis-full lg:flex-1 break-all">
                      {r.name}
                      <div className="text-xs">
                        {guest
                          ? r.status
                          : ((r.total_cents ?? 0) / 100).toLocaleString(
                              "pt-BR",
                              { style: "currency", currency: "BRL" },
                            ) + (r.published ? " · Publicado" : " · Rascunho")}
                      </div>
                    </div>
                    {guest && r.invite_code && (
                      <Invite
                        name={r.name}
                        code={r.invite_code}
                        renew={() =>
                          run(async () => {
                            const { error } = await db
                              .from("guests")
                              .update({ invite_code: crypto.randomUUID() })
                              .eq("id", r.id)
                              .select("id")
                              .single();
                            if (error) throw error;
                            await load();
                            say("Link substituído. Abra Convite para copiar.");
                          })
                        }
                      />
                    )}{" "}
                    <button
                      disabled={busy}
                      aria-label={"Editar " + r.name}
                      onClick={() => {
                        select(r);
                        say("");
                        document.querySelector("form")?.scrollIntoView();
                      }}
                    >
                      <Pencil size={17} />
                    </button>
                    <button
                      disabled={busy}
                      aria-label={"Excluir " + r.name}
                      onClick={() => {
                        if (confirm("Excluir " + r.name + " definitivamente?"))
                          void run(async () => {
                            const { error } = await db
                              .from(table)
                              .delete()
                              .eq("id", r.id)
                              .select("id")
                              .single();
                            if (error) throw error;
                            await load();
                          });
                      }}
                    >
                      <Trash2 size={17} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </>
  );
}
