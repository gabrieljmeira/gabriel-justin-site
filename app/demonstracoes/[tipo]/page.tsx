import Link from "next/link";
import type { Metadata } from "next";
import { concepts, type ConceptKind } from "@/components/concepts";
import { MockSite } from "@/components/MockSite";
import { pageSocial } from "@/lib/seo";

// Fictional demonstrations: the companies and texts are invented, never real clients or results.
const examples = {
  "landing-page": {
    title: "Demonstração de landing page",
    headline: "Uma oferta clara, um contato fácil.",
    intro: "Uma única página que apresenta o serviço e leva a pessoa ao contato. Estes dois conceitos usam a mesma estrutura com direções visuais bem diferentes.",
    kinds: ["eventos", "oficina"] as ConceptKind[],
    structureTitle: "Como a página é organizada",
    structure: [
      ["Cabeçalho", "Nome da marca e um botão de contato que acompanha a leitura."],
      ["Oferta", "A primeira tela diz o que é oferecido, para quem, e qual é o próximo passo."],
      ["O que está incluído", "Uma lista curta e direta do que a pessoa recebe."],
      ["Como funciona", "Os passos da contratação, os materiais necessários e as condições de atendimento."],
      ["Contato", "Botão de WhatsApp e, se fizer sentido, e-mail."],
    ],
  },
  institucional: {
    title: "Demonstração de site institucional",
    headline: "Sua empresa organizada para ser encontrada.",
    intro: "O conteúdo distribuído em até cinco páginas, com menu para navegar entre elas e o contato sempre à vista.",
    kinds: ["clinica"] as ConceptKind[],
    structureTitle: "Como o site é organizado",
    structure: [
      ["Início", "Apresenta a empresa em poucas linhas e leva às demais páginas."],
      ["Empresa", "Quem está por trás do negócio, a área de atuação e a forma de atendimento."],
      ["Serviços", "O escopo de cada serviço, para orientar a escolha de quem visita."],
      ["Contato", "Canais de atendimento e informações comerciais."],
      ["Página extra", "Uma quinta página, quando o conteúdo pedir."],
    ],
  },
} as const;
type ExampleType = keyof typeof examples;
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(examples).map((tipo) => ({ tipo }));
}
export async function generateMetadata({ params }: { params: Promise<{ tipo: ExampleType }> }): Promise<Metadata> {
  const { tipo } = await params;
  const example = examples[tipo];
  if (!example) return { robots: { index: false } };
  const title = `${example.title} | Gabriel Justin`;
  const description = "Exemplo autoral de organização de conteúdo. Demonstração fictícia, sem cliente ou resultado comercial associado.";
  return { title, description, alternates: { canonical: `/demonstracoes/${tipo}/` }, robots: { index: false, follow: true }, ...pageSocial(title, description, `/demonstracoes/${tipo}/`) };
}
export default async function ExamplePage({ params }: { params: Promise<{ tipo: ExampleType }> }) {
  const { tipo } = await params;
  const example = examples[tipo];
  const shown = concepts.filter((concept) => (example.kinds as readonly ConceptKind[]).includes(concept.kind));
  return (
    <main id="conteudo" className="demo-page shell">
      <header className="legal-header">
        <Link className="brand" href="/">Gabriel Justin<span className="brand-dot">.</span></Link>
        <Link className="back-home" href="/#demonstracoes">Voltar às demonstrações</Link>
      </header>

      <div className="demo-intro">
        <p className="eyebrow">{example.title}</p>
        <h1>{example.headline}</h1>
        <p>{example.intro}</p>
      </div>

      <div className="demo-mocks" data-count={shown.length}>
        {shown.map((concept) => (
          <figure key={concept.kind}>
            <MockSite concept={concept} />
            <figcaption><b>{concept.name}</b> · {concept.direction}</figcaption>
          </figure>
        ))}
      </div>
      <p className="demo-note">Empresas e textos de exemplo, criados para esta demonstração. Não são clientes nem projetos entregues.</p>

      <section className="demo-structure" aria-labelledby="structure-title">
        <h2 id="structure-title">{example.structureTitle}</h2>
        <ol>
          {example.structure.map(([title, text], index) => (
            <li key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="demo-cta">
        <Link className="button button-primary button-action" href={`/projeto/?formato=${tipo}`}>Quero conversar sobre este formato</Link>
        <Link className="editorial-link" href="/#valores">Ver valores <span aria-hidden="true">→</span></Link>
      </div>
    </main>
  );
}
