import type { Concept } from "./concepts";
import s from "./Showcase.module.css";

// A small, decorative rendition of a site. It is aria-hidden: the surrounding
// caption carries the information for assistive technology.
export function MockSite({ concept }: { concept: Concept }) {
  return (
    <div className={`${s.mock} ${s[concept.kind]}`} aria-hidden="true">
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
          <div className={s.art}><i /><i /><i /></div>
        </div>
        <ul className={s.chips}>{concept.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
      </div>
    </div>
  );
}
