import Link from "next/link";

type Offer = {
  name: string;
  description: string;
  price: { prefix: string; value: string } | { text: string };
  details: [string, string][];
  cta: { label: string; href: string; external?: boolean };
};

// Only terms the site owner approved: no invented inclusions, deadlines or guarantees.
function offers(directContact: string): Offer[] {
  const siteDeadline = "Conceito em até 48h. Entrega em até 7 dias úteis.";
  return [
    {
      name: "Landing page",
      description: "Uma página para apresentar uma oferta e receber contatos.",
      price: { prefix: "A partir de", value: "600" },
      details: [
        ["Inclui", "Apresentação da oferta, etapas e condições para contratar e botões de contato pelo WhatsApp."],
        ["Prazo", siteDeadline],
      ],
      cta: { label: "Solicitar orçamento", href: "/projeto/?formato=landing-page" },
    },
    {
      name: "Site institucional",
      description: "Até cinco páginas para apresentar sua empresa e organizar seus serviços.",
      price: { prefix: "A partir de", value: "1.300" },
      details: [
        ["Inclui", "Páginas para empresa, serviços e contato, menu de navegação entre as páginas e botões de contato pelo WhatsApp."],
        ["Prazo", siteDeadline],
      ],
      cta: { label: "Solicitar orçamento", href: "/projeto/?formato=institucional" },
    },
    {
      name: "Dashboard",
      description: "Painéis para acompanhar os números do seu negócio em um só lugar.",
      price: { prefix: "A partir de", value: "700" },
      details: [
        ["Como é cobrado", "Aumenta conforme as funcionalidades."],
        ["Prazo", "Combinado caso a caso."],
      ],
      cta: { label: "Conversar sobre dashboard", href: directContact, external: true },
    },
    {
      name: "Sistema",
      description: "Sistemas sob medida para organizar processos da sua empresa.",
      price: { text: "Conforme a necessidade" },
      details: [
        ["Como é cobrado", "Definido depois de entender o que você precisa."],
        ["Prazo", "Combinado caso a caso."],
      ],
      cta: { label: "Conversar sobre sistema", href: directContact, external: true },
    },
  ];
}

// One table, one row per service: price, what comes with it and the deadline side by side.
export function PricingOffers({ directContact }: { directContact: string }) {
  return (
    <div className="offers">
      {offers(directContact).map((offer) => (
        <article className="offer" key={offer.name}>
          <div className="offer-main">
            <h3>{offer.name}</h3>
            <p>{offer.description}</p>
          </div>

          {"text" in offer.price ? (
            <div className="offer-quote">
              <span>Valor</span>
              <strong>{offer.price.text}</strong>
            </div>
          ) : (
            <div className="pricing-card-price">
              <span>{offer.price.prefix}</span>
              <div><small>R$</small><strong>{offer.price.value}</strong></div>
            </div>
          )}

          <dl className="offer-details">
            {offer.details.map(([label, text]) => (
              <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
            ))}
          </dl>

          {offer.cta.external ? (
            <a className="offer-cta" href={offer.cta.href} target="_blank" rel="noreferrer">
              {offer.cta.label} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link className="offer-cta" href={offer.cta.href}>
              {offer.cta.label} <span aria-hidden="true">→</span>
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
