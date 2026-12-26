import Link from "next/link";
import { whatsappUrl } from "@/lib/site";
import { STARTING_PRICES, formatPrice } from "@/lib/prices";
import { appConcepts, concepts } from "./concepts";
import { MockApp } from "./MockApp";
import { MockSite } from "./MockSite";
import s from "./Showcase.module.css";

// O valor inicial do formato que cada exemplo ilustra, ao lado dele.
const prices = {
  "Landing page": `A partir de ${formatPrice(STARTING_PRICES["landing-page"])}`,
  "Site institucional": `A partir de ${formatPrice(STARTING_PRICES.institucional)}`,
  Dashboard: `A partir de ${formatPrice(STARTING_PRICES.dashboard)}`,
  Sistema: "Valor conforme a necessidade",
} as const;

const painelContact = whatsappUrl("Olá, Gabriel! Vi o painel da Rocket TCG no seu site e gostaria de conversar sobre a criação de um dashboard para o meu negócio.");

export function Showcase() {
  return (
    <div className={s.showcase}>
      {/* Projeto real (não fictício): painel de gestão de uma loja de cartas. */}
      <article className={s.feature} data-reveal>
        <div className={s.print}>
          <img
            src="/dashboard-rocket-tcg.webp"
            width={1400}
            height={1392}
            alt="Dashboard de gestão de uma loja de cartas colecionáveis: faturamento, lucro líquido, despesas, estoque baixo, meta do mês e vendas ao longo do período."
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={s.about}>
          <p className={s.tag}>Projeto real, dashboard</p>
          <h3>Rocket TCG</h3>
          <p>Gestão de uma loja de cartas colecionáveis: vendas, despesas, estoque e envios em um só painel.</p>
          <ul>
            <li>Faturamento, lucro líquido e despesas</li>
            <li>Estoque baixo e pedidos a enviar</li>
            <li>Meta do mês</li>
            <li>Vendas e despesas ao longo do período</li>
          </ul>
          <p className={s.price}>{`Dashboard a partir de ${formatPrice(STARTING_PRICES.dashboard)}`}</p>
          <a className="button button-primary" href={painelContact} target="_blank" rel="noreferrer">Quero um painel assim</a>
        </div>
      </article>

      <ul className={s.demos}>
        {concepts.map((concept) => (
          <li key={concept.kind} data-kind="site" data-reveal>
            <div className={s.shot}><MockSite concept={concept} /></div>
            <h3>{concept.name}</h3>
            <p>Demonstrativo, {concept.format.toLowerCase()}</p>
            <p>{concept.direction}</p>
            <p className={s.price}>{prices[concept.format]}</p>
            <Link className="format-link" href={concept.href}>Ver estrutura</Link>
          </li>
        ))}
        {appConcepts.map((concept) => (
          <li key={concept.kind} data-kind="app" data-reveal>
            <div className={s.shot}><MockApp concept={concept} /></div>
            <h3>{concept.name}</h3>
            <p>Demonstrativo, {concept.format.toLowerCase()}</p>
            <p>{concept.direction}</p>
            <p className={s.price}>{prices[concept.format]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
