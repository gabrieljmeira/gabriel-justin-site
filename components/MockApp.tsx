import type { AppConcept } from "./concepts";
import s from "./Showcase.module.css";

// Decorative rendition of a dashboard or system. aria-hidden: the card caption describes it.
export function MockApp({ concept }: { concept: AppConcept }) {
  const max = Math.max(...concept.bars, 1);
  return (
    <div className={s.frame} aria-hidden="true">
    <div className={`${s.mock} ${s[concept.kind]}`}>
      <div className={s.chrome}><i /><i /><i /><span>{concept.url}</span></div>
      <div className={s.app}>
        <div className={s.side}>
          <b>{concept.brand}</b>
          {concept.nav.map((item, i) => <span key={item} data-on={i === 0 ? "" : undefined}>{item}</span>)}
        </div>
        <div className={s.main}>
          <div className={s.top}><strong>{concept.title}</strong><u>{concept.action}</u></div>
          {concept.kpis.length > 0 && (
            <div className={s.kpis}>
              {concept.kpis.map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}
            </div>
          )}
          {concept.bars.length > 0 && (
            <div className={s.bars}>{concept.bars.map((v, i) => <i key={i} style={{ height: `${(v / max) * 100}%` }} />)}</div>
          )}
          {concept.rows.length > 0 && (
            <div className={s.table}>
              {concept.rows.map(([id, who, status]) => (
                <div key={id}><span>{id}</span><span>{who}</span><em data-s={status}>{concept.statusLabels[status === "aberto" ? 0 : status === "andamento" ? 1 : 2]}</em></div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
