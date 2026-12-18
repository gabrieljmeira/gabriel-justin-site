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
      {appConcepts.map((concept, index) => (
        <article className={s.card} key={concept.kind} style={{ "--i": concepts.length + index } as CSSProperties}>
          <Tilt className={s.tilt} max={3}><MockApp concept={concept} /></Tilt>
          <div className={s.meta}>
            <span className={s.tag}>Demonstrativo · {concept.format}</span>
            <h3>{concept.name}</h3>
            <p>{concept.direction}</p>
            <p className={s.note}>Dados de exemplo, inventados para esta demonstração.</p>
          </div>
        </article>
      ))}
    </div>
  );
}
