import Link from "next/link";
import { STARTING_PRICES } from "@/lib/prices";
import { whatsappUrl } from "@/lib/site";
import s from "./PricingTable.module.css";

type Offer = {
  name: string;
  summary: string;
  price: { prefix: string; value: number } | { text: string };
  priceNote?: string;
  includes: string[];
  deadline: string;
  cta: { label: string; href: string; external?: boolean };
};

// Dashboards and systems go straight to WhatsApp, each message naming its own service.
const serviceContact = (service: string) => whatsappUrl(`Olá, Gabriel! Vi seu site e gostaria de conversar sobre a criação de ${service} para o meu negócio.`);

// Same card for every service, different data. Prices and deadlines are the ones the owner
// approved; the rest only describes what each service is for.
function offers(): Offer[] {
  const siteDeadline = "Conceito em até 48h. Entrega em até 7 dias úteis.";
  return [
    {
      name: "Landing page",
      summary: "Uma página para apresentar uma oferta e receber contatos.",
      price: { prefix: "A partir de", value: STARTING_PRICES["landing-page"] },
      includes: ["Apresentação da oferta e do que está incluído", "Etapas e condições para contratar", "Botões de contato pelo WhatsApp"],
      deadline: siteDeadline,
      cta: { label: "Pedir orçamento em 3 etapas", href: "/projeto/?formato=landing-page" },
    },
    {
      name: "Site institucional",
      summary: "Até cinco páginas para apresentar sua empresa e organizar seus serviços.",
      price: { prefix: "A partir de", value: STARTING_PRICES.institucional },
      includes: ["Páginas para empresa, serviços e contato", "Menu de navegação entre as páginas", "Botões de contato pelo WhatsApp"],
      deadline: siteDeadline,
      cta: { label: "Pedir orçamento em 3 etapas", href: "/projeto/?formato=institucional" },
    },
    {
      name: "Dashboard",
      summary: "Painéis para acompanhar os números do seu negócio em um só lugar.",
      price: { prefix: "A partir de", value: STARTING_PRICES.dashboard },
      priceNote: "O valor varia conforme o que você precisa acompanhar e as funcionalidades.",
      includes: ["Indicadores e gráficos escolhidos junto com você", "Telas organizadas para consultar no dia a dia", "Os dados do seu negócio reunidos em um só lugar"],
      deadline: "Combinado caso a caso.",
      cta: { label: "Conversar sobre dashboard", href: serviceContact("um dashboard"), external: true },
    },
    {
      name: "Sistema",
      summary: "Sistemas sob medida para organizar processos da sua empresa.",
      price: { text: "Conforme a necessidade" },
      priceNote: "Definido depois de entender o que você precisa.",
      includes: ["Telas e funções desenhadas a partir do seu processo", "Cadastros e acompanhamento do que você precisa controlar", "Escopo definido depois de conversarmos"],
      deadline: "Combinado caso a caso.",
      cta: { label: "Conversar sobre sistema", href: serviceContact("um sistema"), external: true },
    },
  ];
}

// Os quatro serviços lado a lado: nada fica escondido atrás de aba ou de arraste.
export function PricingTable() {
  return (
    <ul className={s.table}>
      {offers().map((offer) => (
        <li className={s.card} key={offer.name}>
          <h3>{offer.name}</h3>
          <p className={s.summary}>{offer.summary}</p>
          {"text" in offer.price ? (
            <div className={s.quote}><span>Valor</span><strong>{offer.price.text}</strong></div>
          ) : (
            <div className="pricing-card-price">
              <span>{offer.price.prefix}</span>
              <div><small>R$</small><strong>{offer.price.value.toLocaleString("pt-BR")}</strong></div>
            </div>
          )}
          <div className={s.meta}>
            <p>{offer.deadline}</p>
            {offer.priceNote && <p>{offer.priceNote}</p>}
          </div>
          {offer.cta.external ? (
            <a className={s.cta} href={offer.cta.href} target="_blank" rel="noreferrer">
              {offer.cta.label} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link className={s.cta} href={offer.cta.href}>
              {offer.cta.label} <span aria-hidden="true">→</span>
            </Link>
          )}
          <div className={s.includes}>
            <p>Inclui</p>
            <ul>{offer.includes.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
