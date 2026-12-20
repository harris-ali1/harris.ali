export default function Stack() {
  const cards = [
    { n: "01", title: "Languages", items: ["Python", "JavaScript / TypeScript", "Java", "C++ / C#", "SQL", "PHP", "Go"] },
    { n: "02", title: "Frontend", items: ["React", "Next.js", "Vue / Nuxt", "Tailwind CSS"] },
    { n: "03", title: "Backend & Cloud", items: ["Node.js / Express", "REST APIs", "PostgreSQL / MySQL", "AWS / GCS", "Docker / Kubernetes"] },
    { n: "04", title: "AI / ML", items: ["Gemini API", "RAG / ChromaDB", "Structured outputs", "scikit-learn / XGBoost", "DistilBERT"] },
  ];

  return (
    <section id="stack" className="stack">
      <div className="wrap">
        <div className="reveal" data-reveal>
          <span className="eyebrow">02</span>
          <h2 className="section-title">Skills</h2>
        </div>

        <div className="stack-grid">
          {cards.map((c) => (
            <div className="stack-card reveal" data-reveal key={c.title}>
              <div className="stack-card-head">
                <h4>{c.title}</h4>
                <span className="stack-num">{c.n}</span>
              </div>
              <ul>
                {c.items.map((it) => (<li key={it}>{it}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
