const steps = [
  { number: "01", title: "Briefing", status: "Início", description: "Você apresenta o negócio, o objetivo e os materiais disponíveis." },
  { number: "02", title: "Conceito visual", status: "Até 48h", description: "Apresento a primeira direção visual para alinharmos o projeto." },
  { number: "03", title: "Desenvolvimento", status: "Produção", description: "Com a direção definida, desenvolvo as páginas conforme o escopo combinado." },
  { number: "04", title: "Publicação", status: "Até 7 dias úteis", description: "Finalizo os ajustes técnicos e publico o site." },
];

// All four steps visible at once: a static ordered list, no interaction needed.
export function ProcessSteps() {
  return (
    <ol className="steps">
      {steps.map((step) => (
        <li className="step-item" key={step.number}>
          <span className="steps-number" aria-hidden="true">{step.number}</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
          <span className="steps-status">{step.status}</span>
        </li>
      ))}
    </ol>
  );
}
