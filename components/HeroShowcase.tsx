import s from "./HeroShowcase.module.css";

// One large, flat demo site that scrolls slowly inside a browser frame. Everything in it is
// invented (fictional clinic, names and address): the browser bar says "Demonstrativo" and the
// screen-reader caption spells it out. The frame itself is decorative.
export function HeroShowcase() {
  return (
    <figure className={s.figure} data-hero-part="2">
      <div className={s.stage}>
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

      {/* Projeto real (não fictício): print do dashboard de gestão que construí para uma loja de cartas. */}
      <div className={s.real}>
        <div className={s.realChrome}><i /><i /><i /><span>Dashboard sob medida</span><em>Projeto real</em></div>
        <img
          src="/dashboard-rocket-tcg.webp"
          width={1400}
          height={1392}
          alt="Dashboard de gestão de uma loja de cartas colecionáveis: faturamento, lucro, despesas, estoque baixo, meta do mês e status de envios."
          loading="eager"
          decoding="async"
        />
      </div>
      </div>
      <figcaption className="sr-only">
        O site de clínica ao fundo é um exemplo fictício (Clínica Vida), criado para demonstração, e não é cliente. O dashboard à frente é um projeto real que desenvolvi.
      </figcaption>
    </figure>
  );
}
