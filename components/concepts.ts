// Authored demonstration concepts. The companies are fictional and are labelled as such
// on the page; they are not clients, delivered projects or commercial results.
export type ConceptKind = "eventos" | "clinica" | "oficina";

export type Concept = {
  kind: ConceptKind;
  name: string;
  format: "Landing page" | "Site institucional";
  href: string;
  direction: string;
  url: string;
  brand: string;
  links: [string, string, string];
  kicker: string;
  headline: string;
  sub: string;
  cta: string;
  chips: [string, string, string];
};

export const concepts: Concept[] = [
  {
    kind: "eventos", name: "Bella Eventos", format: "Landing page", href: "/demonstracoes/landing-page/",
    direction: "Serifa itálica, terracota e muito respiro. Um convite, não um catálogo.",
    url: "bella-eventos.exemplo", brand: "Bella", links: ["Espaço", "Eventos", "Contato"],
    kicker: "Espaço para eventos", headline: "Seu dia, do jeito que você sonhou.",
    sub: "Aniversários, casamentos e eventos corporativos.", cta: "Pedir orçamento",
    chips: ["Aniversários", "Casamentos", "Corporativo"],
  },
  {
    kind: "clinica", name: "Clínica Vida", format: "Site institucional", href: "/demonstracoes/institucional/",
    direction: "Branco e verde-água, cantos suaves e o agendamento sempre à vista.",
    url: "clinica-vida.exemplo", brand: "Vida", links: ["Serviços", "Equipe", "Contato"],
    kicker: "Clínica", headline: "Cuidar de você começa numa boa conversa.",
    sub: "Atendimento com hora marcada.", cta: "Agendar consulta",
    chips: ["Consultas", "Exames", "Retornos"],
  },
  {
    kind: "oficina", name: "Torque Auto", format: "Landing page", href: "/demonstracoes/landing-page/",
    direction: "Preto e amarelo, tipografia condensada e um botão direto para o WhatsApp.",
    url: "torque-auto.exemplo", brand: "TORQUE", links: ["Serviços", "Orçamento", "Onde estamos"],
    kicker: "Oficina mecânica", headline: "Seu carro nas mãos certas.",
    sub: "Revisão, freios e suspensão.", cta: "Chamar no WhatsApp",
    chips: ["Revisão", "Freios", "Suspensão"],
  },
];
