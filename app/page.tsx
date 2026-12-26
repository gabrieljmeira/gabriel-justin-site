import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteMotion } from "@/components/SiteMotion";
import { SmoothScroll } from "@/components/SmoothScroll";
import { HeroEntrance } from "@/components/HeroEntrance";
import { FaqList } from "@/components/FaqList";
import { HeroShowcase } from "@/components/HeroShowcase";
import { PricingCarousel } from "@/components/PricingCarousel";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SITE, whatsappUrl } from "@/lib/site";
import { STARTING_PRICES, formatPrice } from "@/lib/prices";
import hero from "./Hero.module.css";
import { MobileCta } from "@/components/MobileCta";
import { Showcase } from "@/components/Showcase";
import desktop from "@/components/DesktopVisuals.module.css";

const directContact = whatsappUrl(
  "Olá, Gabriel! Vi seu site e gostaria de conversar sobre a criação de um site para o meu negócio."
);

const questionsContact = whatsappUrl(
  "Olá, Gabriel! Vi seu site e tenho algumas dúvidas antes de iniciar um projeto."
);

const faq = [
  { question: "Como funciona o atendimento?", answer: "Principalmente pelo WhatsApp. Eu respondo por lá e vou mostrando o andamento do projeto até a entrega. Se preferir, também pode escrever por e-mail." },
  { question: "Atende empresas de qualquer área?", answer: "Sim. Atendo qualquer empresa que precise de um site, de um dashboard ou de um sistema. Antes de começar, a gente conversa para eu entender o seu negócio e o que o projeto precisa resolver." },
  { question: "O que preciso enviar para começar?", answer: "O básico é o que o negócio faz, o objetivo do site e os materiais que você já tem, como logo, fotos e textos. Se algo ainda não existir, como a logo, a gente conversa antes de começar para ver o que falta." },
  { question: "Como sei quanto vai custar o meu projeto?", answer: "Landing pages, sites institucionais e dashboards partem dos valores mostrados acima. Nos dashboards, o valor aumenta conforme as funcionalidades. Nos sistemas, ele é definido depois que eu entender a necessidade. Em todos os casos, o valor final e o escopo ficam combinados antes do início." },
];

// Os mesmos valores da seção Valores, já na primeira tela.
const heroPrices = [
  ["Landing page", STARTING_PRICES["landing-page"]],
  ["Site institucional", STARTING_PRICES.institucional],
  ["Dashboard", STARTING_PRICES.dashboard],
] as const;

export const metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": `${SITE.url}/#gabriel`, name: SITE.name, url: SITE.url, telephone: "+5551984402298" },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "pt-BR", publisher: { "@id": `${SITE.url}/#gabriel` } },
    ...[
      { name: "Landing page profissional", id: "landing-page", minPrice: STARTING_PRICES["landing-page"] },
      { name: "Site institucional de até cinco páginas", id: "institucional", minPrice: STARTING_PRICES.institucional },
      { name: "Dashboards sob medida", id: "dashboards", minPrice: STARTING_PRICES.dashboard },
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
          <div className={hero.grid}>
            <div className={hero.primary}>
              <h1 id="hero-title" className={hero.title}>
                <span className={hero.line} data-hero-part="0">Sites para empresas,</span>{" "}
                <span className={hero.line} data-hero-part="1">prontos em até <span className={hero.delivery}>7 dias úteis</span></span>
              </h1>

              <div className={hero.copy} data-hero-part="2">
                <p>
                  Landing pages e sites institucionais para apresentar sua empresa e facilitar pedidos de orçamento. Também faço dashboards e sistemas sob medida.
                </p>

                <ul className={hero.prices} aria-label="Valores iniciais">
                  {heroPrices.map(([name, value]) => (
                    <li key={name}><a href="#valores"><span>{name}</span><strong>{`a partir de ${formatPrice(value)}`}</strong></a></li>
                  ))}
                </ul>

                <div className={hero.actions}>
                  <a className="button button-primary button-action" href={directContact} target="_blank" rel="noreferrer">
                    Conversar pelo WhatsApp
                  </a>
                  <Link className="button button-secondary button-arrow" href="/projeto/">
                    Contar meu projeto em 3 etapas
                  </Link>
                </div>

                <p className={hero.conditions}>
                  Nos sites, o primeiro conceito sai em até 48h, e os 7 dias úteis contam após a confirmação e o envio dos materiais. O WhatsApp abre com uma mensagem pronta: nada é enviado sem você confirmar.
                </p>
              </div>
            </div>

            <HeroShowcase />
          </div>
          </div>
        </section>

        <section className="section-base section-showcase reveal-section" id="demonstracoes" aria-labelledby="examples-title">
          <div className="shell editorial-grid">
            <div className="section-rail"><p className="eyebrow">Demonstrações</p></div>
            <div className="section-content">
              <header className="section-heading">
                <h2 id="examples-title">Exemplos e projetos feitos por mim.</h2>
              </header>
              <Showcase />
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
                <h2 id="pricing-title">Quanto custa.</h2>
              </header>

              <PricingCarousel />

              <dl className="terms">
                <div>
                  <dt>Já incluso nos sites</dt>
                  <dd>Design personalizado e responsivo, mais domínio e hospedagem no primeiro ano.</dd>
                </div>
                <div>
                  <dt>Prazo dos sites</dt>
                  <dd>Contado após a confirmação do projeto e o recebimento dos materiais necessários.</dd>
                </div>
                <div>
                  <dt>Pagamento inicial</dt>
                  <dd>Pix. Valor final e escopo combinados antes do início.</dd>
                </div>
                <div>
                  <dt>Renovação a partir do 2º ano</dt>
                  <dd>R$ 300/ano para domínio e hospedagem, pagos por Pix.</dd>
                </div>
                <div>
                  <dt>Domínio</dt>
                  <dd>Registrado em seu nome.</dd>
                </div>
              </dl>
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
                <h2 id="about-title">Quem vai fazer o seu site.</h2>
              </header>

              <div className="about-copy-grid">
                <div className="about-lead">
                  <p>Do primeiro contato à publicação, você fala direto comigo.</p>
                </div>

                <div className="about-method">
                  <p>Atendo empresas de qualquer área que precisem de um site ou de um sistema. A conversa é toda pelo WhatsApp, e eu vou mostrando o andamento até a entrega.</p>
                  <p>Trabalho com sites há cerca de um ano, aqui do Rio Grande do Sul. Meu cuidado é com o acabamento e com o prazo.</p>
                </div>
              </div>

              <p className="about-stack"><span>No dia a dia</span> Next.js · React · TypeScript · HTML e CSS</p>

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
                <h2 id="faq-title">Perguntas frequentes.</h2>
              </header>

              <FaqList items={faq} />

              <a className="editorial-link faq-contact" href={questionsContact} target="_blank" rel="noreferrer">
                Tenho outra dúvida <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="final-cta reveal-section" id="contato" aria-labelledby="start-title">
          <div className="shell">
          <h2 id="start-title">Conte sobre o site que sua empresa precisa.</h2>

          <div className="final-cta-grid">
            <p>Três perguntas, e a conversa segue no WhatsApp.</p>
            <div className="brief-actions">
              <Link className="button button-primary button-arrow" href="/projeto/">Contar meu projeto em 3 etapas</Link>
              <a className="button button-secondary button-action" href={directContact} target="_blank" rel="noreferrer">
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
