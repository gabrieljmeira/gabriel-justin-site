import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada | Gabriel Justin" };
export default function NotFound() {
  return (
    <main id="conteudo" className="legal-page shell-narrow">
      <header className="legal-header">
        <Link className="brand" href="/">Gabriel Justin<span className="brand-dot">.</span></Link>
      </header>
      <article className="legal-content">
        <h1>Página não encontrada.</h1>
        <p>O endereço pode ter mudado ou ter sido digitado errado.</p>
        <Link className="button button-primary" href="/">Voltar ao site</Link>
      </article>
    </main>
  );
}
