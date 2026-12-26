type Item = { question: string; answer: string };

export function FaqList({ items }: { items: Item[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details key={item.question} className="faq-item" open={index === 0}>
          <summary>
            <strong>{item.question}</strong>
            <i aria-hidden="true">+</i>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
