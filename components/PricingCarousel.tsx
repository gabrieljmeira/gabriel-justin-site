"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { whatsappUrl } from "@/lib/site";
import s from "./PricingCarousel.module.css";

type Offer = {
  name: string;
  summary: string;
  price: { prefix: string; value: string } | { text: string };
  priceNote?: string;
  idealFor: string;
  includes: string[];
  deadline: string;
  payment: string;
  cta: { label: string; href: string; external?: boolean };
};

// Dashboards and systems go straight to WhatsApp, each message naming its own service.
const serviceContact = (service: string) => whatsappUrl(`Olá, Gabriel! Vi seu site e gostaria de conversar sobre a criação de ${service} para o meu negócio.`);

// Same card for every service, different data. Prices, deadlines and payment terms are the
// ones the owner approved; the rest only describes what each service is for.
function offers(): Offer[] {
  const siteDeadline = "Conceito em até 48h. Entrega em até 7 dias úteis.";
  return [
    {
      name: "Landing page",
      summary: "Uma página para apresentar uma oferta e receber contatos.",
      price: { prefix: "A partir de", value: "600" },
      idealFor: "Quem quer divulgar um serviço, uma campanha ou um produto e levar o visitante a pedir um orçamento.",
      includes: ["Apresentação da oferta e do que está incluído", "Etapas e condições para contratar", "Botões de contato pelo WhatsApp"],
      deadline: siteDeadline,
      payment: "Pix, no projeto inicial.",
      cta: { label: "Solicitar orçamento", href: "/projeto/?formato=landing-page" },
    },
    {
      name: "Site institucional",
      summary: "Até cinco páginas para apresentar sua empresa e organizar seus serviços.",
      price: { prefix: "A partir de", value: "1.300" },
      idealFor: "Empresas que querem mostrar quem são, o que fazem e como falar com elas, em mais de uma página.",
      includes: ["Páginas para empresa, serviços e contato", "Menu de navegação entre as páginas", "Botões de contato pelo WhatsApp"],
      deadline: siteDeadline,
      payment: "Pix, no projeto inicial.",
      cta: { label: "Solicitar orçamento", href: "/projeto/?formato=institucional" },
    },
    {
      name: "Dashboard",
      summary: "Painéis para acompanhar os números do seu negócio em um só lugar.",
      price: { prefix: "A partir de", value: "700" },
      priceNote: "O valor varia conforme o que você precisa acompanhar e as funcionalidades.",
      idealFor: "Quem quer enxergar vendas, pedidos, clientes ou outros números de forma clara, sem juntar tudo à mão.",
      includes: ["Indicadores e gráficos escolhidos junto com você", "Telas organizadas para consultar no dia a dia", "Os dados do seu negócio reunidos em um só lugar"],
      deadline: "Combinado caso a caso.",
      payment: "Pix. Valor final combinado antes do início.",
      cta: { label: "Conversar sobre dashboard", href: serviceContact("um dashboard"), external: true },
    },
    {
      name: "Sistema",
      summary: "Sistemas sob medida para organizar processos da sua empresa.",
      price: { text: "Conforme a necessidade" },
      priceNote: "Definido depois de entender o que você precisa.",
      idealFor: "Empresas que precisam organizar pedidos, clientes, agenda ou equipe em um só lugar, no lugar de papel e planilhas.",
      includes: ["Telas e funções desenhadas a partir do seu processo", "Cadastros e acompanhamento do que você precisa controlar", "Escopo definido depois de conversarmos"],
      deadline: "Combinado caso a caso.",
      payment: "Pix. Valor final combinado antes do início.",
      cta: { label: "Conversar sobre sistema", href: serviceContact("um sistema"), external: true },
    },
  ];
}

// The section the URL points to, when it comes after `node` and the visitor is still on it
// (at its scroll margin, or as close as the end of the page allows).
function sectionBeingRead(node: Node): HTMLElement | null {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target || !(node.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) return null;
  const below = target.getBoundingClientRect().top - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  return Math.abs(below) < 2 || (atEnd && below > 0) ? target : null;
}

// One card at a time. The next card peeks out, blurred, behind the current one. Without
// JavaScript every card is shown in a plain list, so nothing is hidden from search or readers.
export function PricingCarousel() {
  const list = offers();
  const count = list.length;
  const [index, setIndex] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const startX = useRef<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const refocus = useRef("");
  const keepInView = useRef<HTMLElement | null>(null);

  // Turning the carousel on shortens the page by more than a screen. A visitor who opened a link
  // to a section below would be left further down, so that section is put back where it was.
  useEffect(() => {
    keepInView.current = root.current && sectionBeingRead(root.current);
    setEnhanced(true);
  }, []);
  useLayoutEffect(() => {
    keepInView.current?.scrollIntoView({ behavior: "instant" });
    keepInView.current = null;
  }, [enhanced]);
  // With the arrow keys, focus follows the selection: the card that leaves becomes inert and
  // would drop it, and a tab would keep it on the service that is no longer shown.
  useEffect(() => {
    if (!refocus.current) return;
    root.current?.querySelector<HTMLElement>(refocus.current)?.focus();
    refocus.current = "";
  }, [index]);

  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const target = event.target as Element;
    refocus.current = target.closest("article") ? '[data-position="active"] a' : target.closest(`.${s.tabs}`) ? "[aria-current]" : "";
    go(event.key === "ArrowRight" ? 1 : -1);
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") startX.current = event.clientX;
  }
  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;
    const dx = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  return (
    <div
      ref={root}
      className={s.carousel}
      data-enhanced={enhanced ? "" : undefined}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Serviços e valores"
      onKeyDown={onKeyDown}
    >
      {enhanced && (
        <div className={s.tabs}>
          {list.map((offer, i) => (
            <button type="button" key={offer.name} onClick={() => setIndex(i)} aria-current={i === index ? "true" : undefined}>
              {offer.name}
            </button>
          ))}
        </div>
      )}
      <div className={s.stage} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        {list.map((offer, i) => {
          const position = !enhanced ? undefined : i === index ? "active" : i === (index + 1) % count ? "next" : "hidden";
          return (
            <article
              className={s.card}
              key={offer.name}
              data-position={position}
              inert={position !== undefined && position !== "active"}
              aria-label={`${offer.name}, ${i + 1} de ${count}`}
            >
              <div className={s.main}>
                <h3>{offer.name}</h3>
                <p>{offer.summary}</p>

                {"text" in offer.price ? (
                  <div className={s.quote}>
                    <span>Valor</span>
                    <strong>{offer.price.text}</strong>
                  </div>
                ) : (
                  <div className="pricing-card-price">
                    <span>{offer.price.prefix}</span>
                    <div><small>R$</small><strong>{offer.price.value}</strong></div>
                  </div>
                )}
                {offer.priceNote && <p className={s.note}>{offer.priceNote}</p>}

                {offer.cta.external ? (
                  <a className={s.cta} href={offer.cta.href} target="_blank" rel="noreferrer">
                    {offer.cta.label} <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <Link className={s.cta} href={offer.cta.href}>
                    {offer.cta.label} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>

              <dl className={s.details}>
                <div><dt>Ideal para</dt><dd>{offer.idealFor}</dd></div>
                <div>
                  <dt>Inclui</dt>
                  <dd><ul>{offer.includes.map((item) => <li key={item}>{item}</li>)}</ul></dd>
                </div>
                <div><dt>Prazo</dt><dd>{offer.deadline}</dd></div>
                <div><dt>Pagamento</dt><dd>{offer.payment}</dd></div>
              </dl>
            </article>
          );
        })}

        {enhanced && (
          <>
            <button type="button" className={s.peek} tabIndex={-1} aria-hidden="true" onClick={() => go(1)} />
            <button type="button" className={`${s.arrow} ${s.prev}`} onClick={() => go(-1)} aria-label="Serviço anterior">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" className={`${s.arrow} ${s.next}`} onClick={() => go(1)} aria-label="Próximo serviço">
              <span aria-hidden="true">→</span>
            </button>
          </>
        )}
      </div>

      {enhanced && <p className="sr-only" aria-live="polite">{list[index].name}, {index + 1} de {count}</p>}
    </div>
  );
}
