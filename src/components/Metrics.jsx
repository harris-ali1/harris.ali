export default function Metrics() {
  const items = [
    { num: 3.6, suffix: "", label: "GPA", sub: "B.S. Computer Science · UH · Dean's List" },
    { num: 8, suffix: "+", label: "Projects built", sub: "Full-stack · AI · ML" },
    { num: 500, suffix: "+", label: "Students supported", sub: "Director of Tutoring, CougarCS" },
    { num: 4, suffix: "", label: "Brand partners led", sub: "Coog Esports, 2024: Red Bull · Gen.G · TDECU · Monster" },
  ];
  return (
    <section className="metrics" aria-label="Highlights">
      <div className="metrics-row">
        {items.map((m, i) => (
          <div className="metric" key={i}>
            <div className="metric-num">
              {m.num}{m.suffix}
              <span className="accent">.</span>
            </div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-sub">{m.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
