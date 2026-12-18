import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteMotion } from "@/components/SiteMotion";
import { SmoothScroll } from "@/components/SmoothScroll";
import { HeroEntrance } from "@/components/HeroEntrance";
import { MotionToggle } from "@/components/MotionToggle";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SITE, whatsappUrl } from "@/lib/site";
import hero from "./Hero.module.css";
import { MobileCta } from "@/components/MobileCta";
import { HeroStage } from "@/components/HeroStage";
import { Showcase } from "@/components/Showcase";
import desktop from "@/components/DesktopVisuals.module.css";

const directContact = whatsappUrl(
  "Olá, Gabriel! Vi seu site e gostaria de conversar sobre a criação de um site para o meu negócio."
);

const questionsContact = whatsappUrl(
  "Olá, Gabriel! Vi seu site e tenho algumas dúvidas antes de iniciar um projeto."
);

const faq = [
  { question: "Quanto tempo leva?", answer: "O primeiro conceito visual chega em até 48h. A entrega do site acontece em até 7 dias úteis, contados depois da confirmação e do envio dos materiais." },
  { question: "O domínio fica no meu nome?", answer: "Sim. O domínio é registrado em seu nome. Domínio e hospedagem estão incluídos no primeiro ano, e a renovação a partir do 2º ano custa R$ 300/ano." },
  { question: "Como funciona o pagamento?", answer: "O projeto inicial é pago por Pix. A renovação anual pode ser paga por Pix ou cartão. O valor final e o escopo são combinados antes do início." },
  { question: "Você faz dashboards e sistemas?", answer: "Sim. Dashboards partem de R$ 700, e o valor aumenta conforme as funcionalidades. Sistemas têm valor conforme a necessidade. Em ambos, o prazo é combinado caso a caso e o valor final é definido antes do início." },
  { question: "E se eu ainda não tiver logo ou materiais?", answer: "Alinhamos os materiais necessários antes do início. Criação de logo e serviços adicionais não estão incluídos automaticamente." },
];

export const metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": `${SITE.url}/#gabriel`, name: SITE.name, url: SITE.url, telephone: "+5551984402298" },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "pt-BR", publisher: { "@id": `${SITE.url}/#gabriel` } },
    ...[
      { name: "Landing page profissional", id: "landing-page", minPrice: 600 },
      { name: "Site institucional de até cinco páginas", id: "institucional", minPrice: 1300 },
      { name: "Dashboards sob medida", id: "dashboards", minPrice: 700 },
    ].map((service) => ({
      "@type": "Service", "@id": `${SITE.url}/#${service.id}`,
      name: service.name, provider: { "@id": `${SITE.url}/#gabriel` },
      offers: { "@type": "Offer", url: `${SITE.url}/#valores`, priceCurrency: "BRL", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "BRL", minPrice: service.minPrice } },
    })),
    {
      "@type": "Service", "@id": `${SITE.url}/#sistemas`,
      name: "Sistemas sob medida", provider: { "@id": `${SITE.url}/#gabriel` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <Header />
      <SiteMotion />
      <HeroEntrance />
      <SmoothScroll />
      <main id="conteudo" tabIndex={-1} className={desktop.page}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <section className={`hero-v3 ${hero.hero}`} aria-labelledby="hero-title" data-hero>
          <div className={hero.shell}>
          <div className={hero.topline} data-hero-part="0">
            <span>Gabriel Justin · criação de sites com atendimento online</span>
            <MotionToggle />
          </div>

          <div className={hero.grid}>
            <div className={hero.primary}>
              <h1 id="hero-title" className={hero.title}>
                <span className={hero.line} data-hero-part="0">Seu site pronto</span>{" "}
                <span className={hero.line} data-hero-part="1">em até <span className={hero.delivery}>7 dias úteis</span></span>
              </h1>

              <div className={hero.copy} data-hero-part="2">
                <p>
                  Landing pages e sites institucionais para apresentar sua empresa e facilitar pedidos de orçamento.
                </p>

                <p className="hero-also">Também desenvolvo <a href="#servicos">dashboards e sistemas</a> sob medida.</p>

                <div className={hero.actions}>
                  <a className="button button-primary button-action" href={directContact} target="_blank" rel="noreferrer">
                    Conversar pelo WhatsApp
                  </a>
                  <Link className="button button-secondary button-arrow" href="/projeto/">
                    Contar meu projeto em 3 etapas
                  </Link>
                </div>
              </div>
            </div>

            <HeroStage />
          </div>
          </div>
        </section>

        <section className="section-base section-showcase reveal-section" id="demonstracoes" aria-labelledby="examples-title">
          <div className="shell editorial-grid">
            <div className="section-rail"><p className="eyebrow">Demonstrações</p></div>
            <div className="section-content">
              <header className="section-heading">
                <h2 id="examples-title">Conceitos que eu mesmo desenhei.</h2>
                <p>Empresas, painéis e sistemas fictícios, criados para mostrar como organizo conteúdo e visual. Não são clientes nem projetos entregues.</p>
              </header>
              <Showcase />
            </div>
          </div>
        </section>

        <section className="section-base section-services reveal-section" id="servicos" aria-labelledby="services-title">
          <div className="shell editorial-grid">
            <div className="section-rail">
              <p className="eyebrow">Serviços</p>
            </div>

            <div className="section-content">
              <header className="section-heading services-heading">
                <h2 id="services-title">Do desenho à publicação, tudo comigo.</h2>
              </header>

              <div className="service-capabilities">
                <article>
                  <h3>Direção visual</h3>
                  <p>Parto do seu conteúdo e do seu objetivo para definir como o site vai parecer.</p>
                </article>
                <article>
                  <h3>Desenvolvimento responsivo</h3>
                  <p>As páginas funcionam bem no celular e no computador.</p>
                </article>
                <article>
                  <h3>Botões de contato</h3>
                  <p>Integro os botões de contato ao WhatsApp.</p>
                </article>
                <article>
                  <h3>Publicação</h3>
                  <p>Configuro domínio e hospedagem e publico o site.</p>
                </article>
              </div>

              <div className="also-built">
                <p>Também desenvolvo</p>
                <article>
                  <h3>Dashboards</h3>
                  <p>Painéis para acompanhar os números do seu negócio em um só lugar.</p>
                </article>
                <article>
                  <h3>Sistemas</h3>
                  <p>Sistemas sob medida para organizar processos da sua empresa.</p>
                </article>
                <p className="also-note">Dashboards a partir de R$ 700 e sistemas conforme a necessidade. <a className="editorial-link" href="#valores">Ver valores</a></p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pricing reveal-section" id="valores" aria-labelledby="pricing-title">
          <div className="shell editorial-grid">
            <div className="section-rail">
              <p className="eyebrow">Valores</p>
            </div>

            <div className="section-content">
              <header className="section-heading pricing-heading">
                <h2 id="pricing-title">Quanto custa, antes de começar.</h2>
              </header>

              <div className="pricing-cards">
                <article className="pricing-card">
                  <div className="pricing-card-top">
                    <div>
                      <h3>Landing page</h3>
                    </div>
                  </div>

                  <p className="pricing-card-summary">
                    Uma página para apresentar uma oferta e receber contatos.
                  </p>

                  <div className="pricing-card-price">
                    <span>A partir de</span>
                    <div><small>R$</small><strong>600</strong></div>
                  </div>

                  <div className="pricing-card-section">
                    <ul>
                      <li>Apresentação da oferta e do que está incluído</li>
                      <li>Etapas e condições para contratar</li>
                      <li>Botões de contato pelo WhatsApp</li>
                    </ul>
                  </div>

                  <Link className="pricing-card-cta" href="/projeto/?formato=landing-page">
                    Solicitar orçamento <span aria-hidden="true">→</span>
                  </Link>
                </article>

                <article className="pricing-card pricing-card-institutional">
                  <div className="pricing-card-top">
                    <div>
                      <h3>Site institucional</h3>
                    </div>
                  </div>

                  <p className="pricing-card-summary">
                    Até cinco páginas para apresentar sua empresa e organizar seus serviços.
                  </p>

                  <div className="pricing-card-price">
                    <span>A partir de</span>
                    <div><small>R$</small><strong>1.300</strong></div>
                  </div>

                  <div className="pricing-card-section">
                    <ul>
                      <li>Páginas para empresa, serviços e contato</li>
                      <li>Menu de navegação entre as páginas</li>
                      <li>Botões de contato pelo WhatsApp</li>
                    </ul>
                  </div>

                  <Link className="pricing-card-cta" href="/projeto/?formato=institucional">
                    Solicitar orçamento <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </div>

              <div className="pricing-included">
                <p>Nos dois formatos de site: design personalizado e responsivo, domínio e hospedagem por 1 ano.</p>
              </div>

              <p className="pricing-subhead">Sob medida</p>
              <div className="pricing-cards pricing-cards-custom">
                <article className="pricing-card">
                  <div className="pricing-card-top"><div><h3>Dashboard</h3></div></div>
                  <p className="pricing-card-summary">Painéis para acompanhar os números do seu negócio em um só lugar.</p>
                  <div className="pricing-card-price">
                    <span>A partir de</span>
                    <div><small>R$</small><strong>700</strong></div>
                  </div>
                  <div className="pricing-card-section">
                    <ul>
                      <li>O valor aumenta conforme as funcionalidades</li>
                      <li>Escopo e valor final combinados antes do início</li>
                    </ul>
                  </div>
                  <a className="pricing-card-cta" href={directContact} target="_blank" rel="noreferrer">
                    Conversar sobre dashboard <span aria-hidden="true">↗</span>
                  </a>
                </article>

                <article className="pricing-card">
                  <div className="pricing-card-top"><div><h3>Sistema</h3></div></div>
                  <p className="pricing-card-summary">Sistemas sob medida para organizar processos da sua empresa.</p>
                  <div className="pricing-card-quote">
                    <span>Valor</span>
                    <strong>Conforme a necessidade</strong>
                  </div>
                  <div className="pricing-card-section">
                    <ul>
                      <li>Valor definido depois de entender o que você precisa</li>
                      <li>Escopo e valor final combinados antes do início</li>
                    </ul>
                  </div>
                  <a className="pricing-card-cta" href={directContact} target="_blank" rel="noreferrer">
                    Conversar sobre sistema <span aria-hidden="true">↗</span>
                  </a>
                </article>
              </div>
              <div className="commercial-conditions">
                <article><span>Pagamento inicial</span><strong>Pix</strong><p>Valor final e escopo combinados antes do início.</p></article>
                <article>
                  <span>Renovação a partir do 2º ano</span>
                  <strong>R$ 300/ano</strong>
                  <p>Domínio e hospedagem. Pagamento por Pix ou cartão.</p>
                </article>
                <article>
                  <span>Titularidade do domínio</span>
                  <strong>Registrado em seu nome</strong>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section-process reveal-section" id="processo" aria-labelledby="process-title">
          <div className="shell editorial-grid">
            <div className="section-rail">
              <p className="eyebrow">Processo</p>
            </div>

            <div className="section-content">
              <header className="section-heading process-heading-v3">
                <h2 id="process-title">Como o projeto acontece.</h2>
              </header>

              <ProcessSteps />

            </div>
          </div>
        </section>

        <section className="section-about reveal-section" id="sobre" aria-labelledby="about-title">
          <div className="shell editorial-grid">
            <div className="section-rail">
              <p className="eyebrow">Sobre</p>
            </div>

            <div className="section-content about-content">
              <header className="section-heading about-heading">
                <h2 id="about-title">Seu projeto, direto comigo.</h2>
              </header>

              <div className="about-copy-grid">
                <div className="about-lead">
                  <p>Sou Gabriel Justin, do Rio Grande do Sul, e cuido do seu projeto até a publicação.</p>
                </div>

                <div className="about-method">
                  <p>Faço sites há cerca de um ano e atendo empresas de qualquer área que precisem de um site ou de um sistema. Falo com você pelo WhatsApp e vou mostrando o andamento até a entrega.</p>
                  <p>Meu cuidado é com o acabamento e com o prazo: o primeiro conceito chega em até 48h.</p>
                </div>
              </div>

              <p className="about-stack"><span>No dia a dia</span> Next.js · React · TypeScript · HTML e CSS</p>

              <dl className="about-facts">
                <div><dt>48h</dt><dd>Primeiro conceito visual</dd></div>
                <div><dt>7 dias úteis</dt><dd>Entrega, depois da confirmação e dos materiais</dd></div>
                <div><dt>Seu nome</dt><dd>Domínio registrado em nome do cliente</dd></div>
                <div><dt>Pix</dt><dd>Pagamento do projeto inicial</dd></div>
              </dl>

            </div>
          </div>
        </section>

        <section className="section-faq reveal-section" id="faq" aria-labelledby="faq-title">
          <div className="shell editorial-grid">
            <div className="section-rail">
              <p className="eyebrow">Dúvidas</p>
            </div>

            <div className="section-content">
              <header className="section-heading faq-heading">
                <h2 id="faq-title">Antes de começar.</h2>
              </header>

              <div className="faq-list">
                {faq.map((item) => (
                  <details className="faq-item" key={item.question}>
                    <summary>
                      <strong>{item.question}</strong>
                      <i aria-hidden="true">+</i>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>

              <a className="editorial-link faq-contact" href={questionsContact} target="_blank" rel="noreferrer">
                Tenho outra dúvida <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="final-cta reveal-section" id="contato" aria-labelledby="start-title">
          <div className="shell">
          <div className="final-cta-index">
            <span>Começar</span>
          </div>

          <h2 id="start-title">Conte sobre o site que sua empresa precisa.</h2>

          <div className="final-cta-grid">
            <p>Três perguntas, e a conversa segue no WhatsApp.</p>
            <div className="brief-actions">
              <Link className="button button-primary button-action" href="/projeto/">Contar meu projeto em 3 etapas</Link>
              <a className="button button-secondary button-arrow" href={directContact} target="_blank" rel="noreferrer">
                Ir direto para o WhatsApp
              </a>
            </div>
            <p className="form-note">Prefere e-mail? <a className="editorial-link" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta href={directContact} />
    </>
  );
}
