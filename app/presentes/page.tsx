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
        Os presentes são simbólicos. Quando a lista estiver ativa, o valor das
        contribuições irá para os noivos. Por enquanto, a lista é demonstrativa
        e não há cobrança.
      </p>
      <List gifts={await catalog()} />
    </main>
  );
}
