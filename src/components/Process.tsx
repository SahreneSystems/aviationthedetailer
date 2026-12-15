const steps = [
  ["1. Assess", "You send photos, then we inspect in person."],
  ["2. Quote", "A written price and time estimate before any work."],
  ["3. Work", "We carry out only what you approved."],
  ["4. Handover", "Walk-around, photos and care advice."],
];

export default function Process() {
  return (
    <section id="process" className="section container">
      <h2>What happens after you book</h2>
      <ol className="steps">
        {steps.map(([t, d]) => (
          <li key={t}>
            <strong>{t}</strong>
            <span className="muted">{d}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
