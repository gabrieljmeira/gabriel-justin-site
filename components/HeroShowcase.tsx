import Link from "next/link";
import s from "./HeroShowcase.module.css";

// One large, flat demo site that scrolls slowly inside a browser frame. Everything in it is
// invented (fictional clinic, names and address) and the caption says so. It is decorative:
// the caption carries the information for assistive technology.
export function HeroShowcase() {
  return (
    <figure className={s.figure} data-hero-part="2">
      <div className={s.browser} aria-hidden="true">
        <div className={s.chrome}><i /><i /><i /><span>clinica-vida.exemplo</span></div>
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

            <div className={s.section}>
              <div className={s.sectionTitle}>Atendimento</div>
              <div className={s.cards}>
                <div><b>Consultas</b><p>Hora marcada, sem fila de espera.</p></div>
                <div><b>Exames</b><p>Solicite e acompanhe pelo WhatsApp.</p></div>
                <div><b>Retornos</b><p>Remarque com poucos toques.</p></div>
              </div>
            </div>

            <div className={`${s.section} ${s.alt}`}>
              <div className={s.sectionTitle}>Quem atende</div>
              <div className={s.people}>
                <div><i>H</i><b>Dra. Helena</b><p>Clínica geral</p></div>
                <div><i>M</i><b>Dr. Marcos</b><p>Pediatria</p></div>
                <div><i>P</i><b>Dra. Paula</b><p>Dermatologia</p></div>
              </div>
            </div>

            <div className={s.section}>
              <div className={s.sectionTitle}>Como agendar</div>
              <div className={s.steps}>
                <div><i>1</i><p>Escolha o horário</p></div>
                <div><i>2</i><p>Confirme pelo WhatsApp</p></div>
                <div><i>3</i><p>Venha no dia combinado</p></div>
              </div>
            </div>

            <div className={s.footer}><b>Vida</b><span>Rua Exemplo, 123 · (00) 0000-0000</span></div>
          </div>
        </div>
      </div>
      <figcaption className={s.caption}>
        Exemplo fictício de site institucional (Clínica Vida), criado para demonstração. Não é cliente.{" "}
        <Link href="#demonstracoes">Ver mais exemplos</Link>
      </figcaption>
    </figure>
  );
}
