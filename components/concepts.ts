// Authored demonstration concepts. The companies are fictional and are labelled as such
// on the page; they are not clients, delivered projects or commercial results.
// The one real project (Rocket TCG dashboard) lives in Showcase.tsx and is labelled "Projeto real".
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
  card: { title: string; rows: [string, string][]; action: string };
};

export const concepts: Concept[] = [
  {
    kind: "eventos", name: "Bella Eventos", format: "Landing page", href: "/demonstracoes/landing-page/",
    direction: "Espaço para eventos",
    url: "bella-eventos.exemplo", brand: "Bella", links: ["Espaço", "Eventos", "Contato"],
    kicker: "Espaço para eventos", headline: "Do primeiro convite ao último brinde.",
    sub: "Aniversários, casamentos e eventos corporativos.", cta: "Pedir orçamento",
    card: { title: "Pedido de orçamento", rows: [["Evento", "Aniversário"], ["Convidados", "Até 60"], ["Data", "12 de maio"]], action: "Enviar pedido" },
  },
  {
    kind: "clinica", name: "Clínica Vida", format: "Site institucional", href: "/demonstracoes/institucional/",
    direction: "Clínica com agendamento",
    url: "clinica-vida.exemplo", brand: "Vida", links: ["Serviços", "Equipe", "Contato"],
    kicker: "Clínica", headline: "Marque sua consulta sem fila nem ligação.",
    sub: "Atendimento com hora marcada.", cta: "Agendar consulta",
    card: { title: "Horários disponíveis", rows: [["Seg", "09:00"], ["Qua", "14:30"], ["Sex", "10:15"]], action: "Agendar" },
  },
  {
    kind: "oficina", name: "Torque Auto", format: "Landing page", href: "/demonstracoes/landing-page/",
    direction: "Oficina mecânica",
    url: "torque-auto.exemplo", brand: "TORQUE", links: ["Serviços", "Orçamento", "Onde estamos"],
    kicker: "Oficina mecânica", headline: "Orçamento antes de abrir o capô.",
    sub: "Revisão, freios e suspensão.", cta: "Chamar no WhatsApp",
    card: { title: "Peça seu orçamento", rows: [["Carro", "Gol 2016"], ["Serviço", "Freios"], ["Resposta", "WhatsApp"]], action: "Enviar" },
  },
];

// Dashboards and systems. Every figure and name below is invented sample data; the page labels
// these as fictional demonstrations, never as client work or measured results.
export type AppConcept = {
  kind: "dashboard" | "sistema";
  name: string;
  format: "Dashboard" | "Sistema";
  direction: string;
  url: string;
  brand: string;
  nav: [string, string, string, string];
  title: string;
  action: string;
  kpis: [string, string][];
  bars: number[];
  rows: [string, string, "aberto" | "andamento" | "pronto"][];
  statusLabels: [string, string, string];
};

export const appConcepts: AppConcept[] = [
  {
    kind: "dashboard", name: "Pulso", format: "Dashboard",
    direction: "Painel de vendas e pedidos",
    url: "pulso.exemplo", brand: "Pulso", nav: ["Visão geral", "Vendas", "Clientes", "Relatórios"],
    title: "Visão geral", action: "Exportar",
    kpis: [["Pedidos", "128"], ["Ticket médio", "R$ 94"], ["Retorno", "37%"]],
    bars: [38, 52, 44, 66, 58, 79, 72],
    rows: [], statusLabels: ["", "", ""],
  },
  {
    kind: "sistema", name: "Ordem", format: "Sistema",
    direction: "Controle de pedidos",
    url: "ordem.exemplo", brand: "Ordem", nav: ["Pedidos", "Clientes", "Agenda", "Equipe"],
    title: "Pedidos", action: "Novo pedido",
    kpis: [], bars: [],
    rows: [["#1042", "Ana M.", "aberto"], ["#1041", "Carlos R.", "andamento"], ["#1040", "Studio Lume", "andamento"], ["#1039", "Beatriz S.", "pronto"], ["#1038", "Mercado Sol", "pronto"]],
    statusLabels: ["Aberto", "Em andamento", "Pronto"],
  },
];
