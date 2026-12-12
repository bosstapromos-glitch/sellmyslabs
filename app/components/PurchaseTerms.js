const topics = new Map([
  ["Shipping and insurance", "Shipping"],
  ["Inspection", "Inspection"],
  ["Payment", "Payment"],
  ["If items do not match", "Returns"],
]);

export default function PurchaseTerms({ terms, standalone = false }) {
  const Heading = standalone ? "h2" : "h3";
  return (
    <section
      className="purchase-terms"
      aria-labelledby={standalone ? "direct-title" : "purchase-terms-heading"}
    >
      {standalone ? (
        <nav className="policy-links" aria-label="Purchase topics">
          {terms.sections.map(({ title }) => {
            const label = topics.get(title);
            return label && <a key={title} href={`#${label.toLowerCase()}`}>{label}</a>;
          })}
        </nav>
      ) : <h2 id="purchase-terms-heading">Purchase Terms</h2>}
      <p className="hint">Version {terms.version}</p>
      {terms.sections.map(({ title, text }) => (
        <section key={title}>
          <Heading id={standalone ? topics.get(title)?.toLowerCase() : undefined}>{title}</Heading>
          <p>{text}</p>
        </section>
      ))}
    </section>
  );
}
