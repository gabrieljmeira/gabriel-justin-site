import s from "./HeroShowcase.module.css";

// The first screen of a flat demo site inside a browser frame. Everything in it is invented
// (fictional clinic): the browser bar says "Demonstrativo" and the screen-reader caption spells
// it out. The frame itself is decorative.
export function HeroShowcase() {
  return (
    <figure className={s.figure} data-hero-part="2">
      <div className={s.browser} aria-hidden="true">
        <div className={s.chrome}><i /><i /><i /><span>clinica-vida.exemplo</span><em>Demonstrativo</em></div>
        <div className={s.viewport}>
          <div className={s.page}>
            <div className={s.nav}>
              <b>Vida</b>
              <span>Atendimento</span><span>Equipe</span><span>Como agendar</span><span>Contato</span>
              <u>Agendar consulta</u>
            </div>

            <div className={s.hero}>
              <div className={s.copy}>
                <small>Clínica</small>
                <div className={s.headline}>Marque sua consulta sem fila nem ligação.</div>
                <p>Atendimento com hora marcada, direto pelo WhatsApp.</p>
                <span className={s.btn}>Agendar consulta</span>
              </div>
              <div className={s.slots}>
                <b>Horários disponíveis</b>
                <p><span>Seg</span>09:00</p>
                <p><span>Qua</span>14:30</p>
                <p><span>Sex</span>10:15</p>
                <em>Agendar</em>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Exemplo fictício de site institucional (Clínica Vida), criado para demonstração. Não é cliente.
      </figcaption>
    </figure>
  );
}
