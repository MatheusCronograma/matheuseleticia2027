import Link from "next/link";
import Panel from "./Panel";
import "./panel.css";
export const metadata = {
  title: "Painel dos noivos",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export default function Admin() {
  return (
    <main className="panel">
      <div className="flex justify-between items-center mb-10">
        <i className="signature">Matheus & Leticia</i>
        <Link href="/">Ver site ↗</Link>
      </div>
      <Panel />
    </main>
  );
}

