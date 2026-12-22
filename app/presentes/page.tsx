import { active } from "../../lib/pix";
import Link from "next/link";
import { catalog } from "../../lib/database";
import Mark from "../../components/Mark";
import List from "./List";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Lista de presentes | Matheus & Leticia",
  alternates: { canonical: "/presentes" },
  openGraph: {
    title: "Lista de presentes | Matheus & Leticia",
    url: "/presentes",
    images: ["/flores.webp"],
  },
};
export default async function Page() {
  return (
    <main className="px-5 pb-20 max-w-6xl mx-auto">
      <div className="flex items-center justify-between py-5">
        <Link href="/" aria-label="Página inicial" className="font-serif">
          <Mark />
        </Link>
        <Link href="/">Voltar ao site</Link>
      </div>
      <small>Matheus & Leticia • 12.09.2027</small>
      <h1 className="!text-5xl md:!text-7xl">Lista de presentes</h1>
      <p>
        {active()
          ? "Os presentes são simbólicos. Contribua via Pix com o valor que desejar para os noivos."
          : "Lista demonstrativa de presentes simbólicos. Não há cobrança."}
      </p>
      <List gifts={await catalog(active())} />
    </main>
  );
}
