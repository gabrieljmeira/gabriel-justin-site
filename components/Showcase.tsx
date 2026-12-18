import Link from "next/link";
import type { CSSProperties } from "react";
import { appConcepts, concepts } from "./concepts";
import { MockApp } from "./MockApp";
import { MockSite } from "./MockSite";
import { Tilt } from "./Tilt";
import s from "./Showcase.module.css";

export function Showcase() {
  return (
    <div className={s.stack}>
      {concepts.map((concept, index) => (
        <article className={s.card} key={concept.kind} style={{ "--i": index } as CSSProperties}>
          <Tilt className={s.tilt} max={3}><MockSite concept={concept} /></Tilt>
          <div className={s.meta}>
            <span className={s.tag}>Demonstrativo · {concept.format}</span>
            <h3>{concept.name}</h3>
            <p>{concept.direction}</p>
            <Link className="format-link" href={concept.href}>Ver estrutura <span aria-hidden="true">→</span></Link>
          </div>
        </article>
      ))}
      {/* Projeto real (não fictício): print do dashboard de gestão que construí para uma loja de cartas. */}
      <article className={s.card} style={{ "--i": concepts.length } as CSSProperties}>
        <Tilt className={s.tilt} max={3}>
          <div className={s.real}>
            <div className={s.realChrome}><i /><i /><i /><span>Dashboard sob medida</span></div>
            <img
              src="/dashboard-rocket-tcg.webp"
              width={1400}
              height={1392}
              alt="Dashboard de gestão de uma loja de cartas colecionáveis: faturamento, lucro líquido, despesas, estoque baixo, meta do mês e vendas ao longo do período."
              loading="lazy"
              decoding="async"
            />
          </div>
        </Tilt>
        <div className={s.meta}>
          <span className={s.tag}>Projeto real · Dashboard</span>
          <h3>Rocket TCG</h3>
          <p>Gestão de uma loja de cartas colecionáveis: vendas, despesas, estoque e envios em um só painel.</p>
        </div>
      </article>
      {appConcepts.map((concept, index) => (
        <article className={s.card} key={concept.kind} style={{ "--i": concepts.length + 1 + index } as CSSProperties}>
          <Tilt className={s.tilt} max={3}><MockApp concept={concept} /></Tilt>
          <div className={s.meta}>
            <span className={s.tag}>Demonstrativo · {concept.format}</span>
            <h3>{concept.name}</h3>
            <p>{concept.direction}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
