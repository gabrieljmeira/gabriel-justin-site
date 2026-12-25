import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fragment_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { MotionAttribute } from "@/components/MotionAttribute";
import { SITE } from "@/lib/site";
import { indexable, pageSocial } from "@/lib/seo";

// Bricolage Grotesque carries the voice (a grotesque with ink-trap character); Instrument Sans reads the body;
// Fragment Mono is reserved for small labels, numbers and metadata.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const mono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono-label", display: "swap" });
const title = "Criação de sites | Gabriel Justin";
const description = "Landing pages, sites institucionais, dashboards e sistemas com atendimento online. Sites: primeiro conceito em até 48h e entrega em até 7 dias úteis.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url), title, description,
  icons: { icon: "/favicon.svg" },
  robots: { index: indexable, follow: true },
  ...pageSocial(title, description, "/"),
};
export const viewport: Viewport = { themeColor: "#14110e" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${bricolage.variable} ${instrument.variable} ${mono.variable}`}>
      <body><MotionAttribute /><a className="skip-link" href="#conteudo">Pular para o conteúdo</a>{children}</body>
    </html>
  );
}
