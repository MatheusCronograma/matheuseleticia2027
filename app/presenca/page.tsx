import Link from "next/link";
import Mark from "../../components/Mark";
import ResponseForm from "./ResponseForm";
export const metadata = {
  title: "Confirmar presença | Matheus & Leticia",
  alternates: { canonical: "/presenca" },
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};
export default function Page() {
  return (
    <main className="hero min-h-svh !h-auto py-12">
      <section className="w-[92%] max-w-md bg-[#fafaf6] border border-[#e5e8df] rounded-t-[140px] rounded-b-2xl px-6 py-9">
        <div className="flex justify-center">
          <Mark />
        </div>
        <small>12 • 09 • 2027</small>
        <h1 className="!text-[42px]">Confirmar presença</h1>
        <ResponseForm />
        <Link className="!static inline-block mt-6 underline" href="/">
          Voltar ao site
        </Link>
      </section>
    </main>
  );
}
