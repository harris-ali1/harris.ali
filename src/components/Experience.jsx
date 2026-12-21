import { SectionLabel } from "./ui.jsx";
import { SUMMARY, TIMELINE, SKILLS } from "../data.js";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap grid12">
        <div className="exp-side">
          <SectionLabel>Lore</SectionLabel>
          <h2 id="experience-title" className="section-title">Experience</h2>
          <div className="exp-cmd">
            <p>
              <span className="exp-cmd-prompt">$</span> git log --since=2020 --oneline
            </p>
            <p className="exp-cmd-comment">// 2020 → present · Houston, TX</p>
          </div>

          <dl className="kv">
            {SUMMARY.map((r) => (
              <div className="kv-row" key={r.label}>
                <dt>{r.label}</dt>
                <dd>
                  <ul className="kv-list">
                    {r.items.map((it) => (
                      <li key={it}>
                        <span className="kv-bullet" aria-hidden="true">&gt;</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>

          <div className="skills">
            <h3 className="gold-label">Skills</h3>
            <div className="skills-grid">
              {SKILLS.map((g) => (
                <div key={g.title}>
                  <h4 className="skills-title">{g.title}</h4>
                  <ul className="skills-list">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ol className="timeline" aria-label="Timeline, newest first">
          {TIMELINE.map((t) => (
            <li className={"tl-item" + (t.current ? " is-now" : "")} key={t.title + t.date}>
              <span className="tl-marker" aria-hidden="true" />
              <p className="tl-date">{t.date}</p>
              <h3 className="tl-title">{t.title}</h3>
              <p className="tl-detail">{t.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
