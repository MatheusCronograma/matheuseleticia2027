import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "./globals.css";
import { url } from "../lib/wedding";
const title = "Matheus & Leticia | 12 de setembro de 2027";
const description =
  "Vamos nos casar! Conheça nossa história e a lista de presentes e conte os dias conosco até 12 de setembro.";
export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    locale: "pt_BR",
    type: "website",
    images: ["/flores.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
