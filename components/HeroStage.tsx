import { appConcepts, concepts } from "./concepts";
import { MockApp } from "./MockApp";
import { MockSite } from "./MockSite";
import { Tilt } from "./Tilt";
import { DeadlineCounter } from "./DeadlineCounter";
import s from "./Showcase.module.css";

export function HeroStage() {
  return (
    <aside className={s.heroStage} aria-label="Exemplos de sites e dashboard e prazo do primeiro conceito visual" data-hero-part="2">
      <Tilt className={s.tilt}>
        <div className={s.deck}>
          {concepts.map((concept) => (
            <div className={s.slide} key={concept.kind}><MockSite concept={concept} /></div>
          ))}
          <div className={s.slide}><MockApp concept={appConcepts[0]} /></div>
        </div>
        <div className={s.stamp}>
          <span className={s.stampKicker}>Primeiro conceito visual</span>
          <DeadlineCounter className={s.stampValue} numberClassName={s.stampNumber} />
        </div>
      </Tilt>
      <p className={s.caption}>
        Sites e dashboards: conceitos autorais de demonstração.
        <br />
        Domínio + hospedagem incluídos no 1º ano.
      </p>
    </aside>
  );
}
