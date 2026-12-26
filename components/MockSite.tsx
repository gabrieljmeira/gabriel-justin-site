import type { Concept } from "./concepts";
import s from "./Showcase.module.css";

// A small, decorative rendition of a site. It is aria-hidden: the surrounding
// caption carries the information for assistive technology.
export function MockSite({ concept }: { concept: Concept }) {
  return (
    <div className={s.frame} aria-hidden="true">
    <div className={`${s.mock} ${s[concept.kind]}`}>
      <div className={s.chrome}><i /><i /><i /><span>{concept.url}</span></div>
      <div className={s.page}>
        <div className={s.nav}>
          <b>{concept.brand}</b>
          {concept.links.map((link) => <span key={link}>{link}</span>)}
          <u>{concept.cta}</u>
        </div>
        <div className={s.hero}>
          <div className={s.copy}>
            <small>{concept.kicker}</small>
            <div className={s.headline}>{concept.headline}</div>
            <p>{concept.sub}</p>
            <span className={s.btn}>{concept.cta}</span>
          </div>
          <div className={s.art}>
            <b>{concept.card.title}</b>
            {concept.card.rows.map(([label, value]) => <p key={label}><span>{label}</span>{value}</p>)}
            <em>{concept.card.action}</em>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
