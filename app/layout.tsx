import type { Metadata, Viewport } from "next";
import { Fragment_Mono, Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { indexable, pageSocial } from "@/lib/seo";

// Fraunces carries the voice (soft, high-contrast serif); Instrument Sans reads the body;
// Fragment Mono is reserved for small labels, numbers and metadata.
const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz", "SOFT"], variable: "--font-fraunces", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const mono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono-label", display: "swap" });
const title = "Criação de sites | Gabriel Justin";
const description = "Landing pages e sites institucionais com atendimento online. Primeiro conceito em até 48h e entrega em até 7 dias úteis. Fale com Gabriel.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url), title, description,
  icons: { icon: "/favicon.svg" },
  robots: { index: indexable, follow: true },
  ...pageSocial(title, description, "/"),
};
export const viewport: Viewport = { themeColor: "#14110e" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${instrument.variable} ${mono.variable}`}>
      <body><a className="skip-link" href="#conteudo">Pular para o conteúdo</a>{children}</body>
    </html>
  );
}
