const steps = [
  { title: "Briefing", description: "Você apresenta o negócio, o objetivo e os materiais disponíveis." },
  { title: "Conceito visual", description: "Em até 48h, apresento a primeira direção visual para alinharmos o projeto." },
  { title: "Desenvolvimento", description: "Com a direção definida, desenvolvo as páginas conforme o escopo combinado." },
  { title: "Publicação", description: "Em até 7 dias úteis após a confirmação e o recebimento dos materiais, finalizo os ajustes técnicos e publico o site." },
];

// All four steps visible at once: a static ordered list, no interaction needed.
export function ProcessSteps() {
  return (
    <ol className="steps">
      {steps.map((step) => (
        <li className="step-item" key={step.title} data-reveal>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
