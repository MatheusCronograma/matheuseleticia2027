import { active } from "../lib/pix";
import Link from "next/link";
import { Header, Clock, Reveal, Divider } from "../components/Interactive";
import { catalog } from "../lib/database";
export const dynamic = "force-dynamic";
import { story, date } from "../lib/wedding";
import { ChevronDown, Leaf } from "lucide-react";
import Card from "../components/Card";
export default async function Page() {
  const gifts = await catalog(active());
  return (
    <div id="inicio">
      <Header />
      <main>
        <section className="hero">
          <small>Vamos nos casar</small>
          <h1>
            Matheus <i>&</i> Leticia
          </h1>
          <Divider />
          <time dateTime={date}>12 de setembro de 2027</time>
          <p>
            Seja bem-vindo ao nosso casamento!
            <br />É uma alegria dividir esse sonho com você.
          </p>
          <a href="#historia" aria-label="Conheça nossa história">
            <ChevronDown />
          </a>
        </section>
        <Clock />
        <section className="blocky" id="historia">
          <Reveal>
            <Leaf className="mx-auto mb-4" />
            <h2>Nossa história</h2>
            <p>{story}</p>
            <Divider />
          </Reveal>
        </section>
        <section className="blocky bg-white" id="presentes">
          <Reveal>
            <small>
              {active() ? "Presentes colaborativos" : "Lista demonstrativa"}
            </small>
            <h2>Lista de presentes</h2>
            <p>
              {active()
                ? "Os presentes são simbólicos. Contribua via Pix com o valor que desejar para os noivos."
                : "Lista demonstrativa de presentes simbólicos. Não há cobrança."}
            </p>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3 mx-auto max-w-6xl mt-12">
            {!gifts.length && (
              <p className="col-span-full">
                A lista estará disponível em breve.
              </p>
            )}
            {gifts.slice(0, 3).map((g) => (
              <Card gift={g} key={g.id} />
            ))}
          </div>
          <Link className="cta max-w-xs mx-auto mt-8" href="/presentes">
            Ver lista completa
          </Link>
        </section>
      </main>
      <footer>
        Com carinho, <i>Matheus & Leticia</i>
        <small>12 • 09 • 2027</small>
      </footer>
    </div>
  );
}
