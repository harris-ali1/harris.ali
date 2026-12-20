import { useEffect, useState, Fragment } from "react";
import Icon from "./Icon.jsx";

const PROJECTS = [
  {
    title: "TaskIQ",
    tag: "AI · Automation · LLM",
    shortDesc: "AI lead intake and reply automation for local businesses.",
    desc: "An AI automation startup I founded. TaskIQ answers inbound leads for service businesses like med spas and home services in 1–3 minutes, where 24–48 hours is normal for the industry. Each message is scored 0–100, classified by intent and urgency, and given a drafted reply in the business's voice. Gemini 2.5 Flash returns structured JSON that streams into the UI as it's parsed, and a revenue-at-risk engine estimates what an ignored lead would cost using per-vertical ticket values and the model's confidence score. React frontend, Node.js REST API, PostgreSQL.",
    tech: ["React", "Node.js", "PostgreSQL", "REST APIs", "Gemini API"],
    thumbnail: "assets/taskiq-demo.png",
    screenshots: ["assets/taskiq-landing.png", "assets/taskiq-demo.png"],
    featured: true,
    live: "https://taskiq.dev/",
  },
  {
    title: "Coogs Music",
    tag: "Full-Stack · Database",
    shortDesc: "Music database with full CRUD, built with a team.",
    desc: "A full-featured music database application built with a team. Users can browse, add, update, and delete music records. Features artist pages, album listings, and song management with a clean UI backed by a relational database.",
    tech: ["Golang", "SQL", "HTML", "CSS"],
    thumbnail: "assets/coogs-music.png",
    screenshots: [],
    github: "https://github.com/harris-ali1/CoogMusic",
  },
  {
    title: "Opinion Spam Detection",
    tag: "Machine Learning · NLP",
    shortDesc: "Compared 10 models for fake-review detection on Yelp data.",
    desc: "Compared 10 models (Naive Bayes, SVM, Random Forest, XGBoost, DistilBERT) for detecting Yelp-filtered reviews on 1,000 Yelp reviews, testing word n-grams against engineered behavioral features like temporal bursts and rating deviation. The first Random Forest caught only 1 of 80 fake reviews (0.01 recall); switching to TF-IDF, balanced class weights, and macro-F1 GridSearchCV tuning raised that to 24 of 80. Unregularized XGBoost hit 99.5% training accuracy, a clear overfit, which L2 regularization and shallower trees exposed. With this little data, plain Naive Bayes on word n-grams had the best test accuracy (63.5%), ahead of DistilBERT.",
    tech: ["Python", "scikit-learn", "XGBoost", "DistilBERT", "Pandas"],
    thumbnail: "assets/osd.png",
    shotsGrid: true,
    shotsTitle: "Results",
    screenshots: [
      { src: "assets/osd-results-table.png", caption: "Test accuracy for all 10 models" },
      { src: "assets/osd-cm-naive-bayes-rf.png", caption: "Naive Bayes vs. the original Random Forest, which caught 1 of 80 fake reviews" },
      { src: "assets/osd-cm-tuned-rf.png", caption: "Random Forest after balanced class weights and tuning: 24 of 80 caught" },
      { src: "assets/osd-cm-xgboost.png", caption: "XGBoost, unregularized vs. regularized" },
      { src: "assets/osd-cm-distilbert.png", caption: "DistilBERT: 14 of 80 caught" },
    ],
    github: "https://github.com/harris-ali1/Opinion_Spam_Detection",
    report: "assets/opinion-spam-detection-report.pdf",
  },
  {
    title: "Aircraft Trajectory Optimization",
    tag: "Numerical Methods · Optimization",
    shortDesc: "Cut minimum fuel burn 2.6% with direct collocation.",
    desc: "Minimum-fuel climb to 3,000 m for a nonlinear aircraft model (altitude, velocity, mass; thrust and flight path angle as controls), solved two ways. Single shooting with SciPy's root finder is limited to constant controls and burns 130.48 kg; with a bad initial guess (5,000 N, −15°) its Jacobian goes ill-conditioned and the solver fails outright. Trapezoidal direct collocation in CasADi, with exact derivatives passed to IPOPT, schedules thrust and flight path angle over time and burns 127.10 kg, a 2.6% improvement. A mesh refinement study over 20 to 150 nodes measured how fuel burn and compute time change with grid size.",
    tech: ["Python", "NumPy", "SciPy", "Matplotlib", "CasADi", "IPOPT"],
    thumbnail: "assets/ato.png",
    shotsGrid: true,
    shotsTitle: "Results",
    screenshots: [
      { src: "assets/ato-climb-trajectory.png", caption: "Optimized climb: 0 to 3,000 m over 30 km in a fixed 240 s" },
      { src: "assets/ato-velocity-thrust.png", caption: "Thrust ramps up gradually instead of running at maximum" },
      { src: "assets/ato-gamma-mass.png", caption: "Flight path angle stays shallow through the main climb; mass drops from 8,000 kg" },
      { src: "assets/ato-mesh-convergence.png", caption: "Mesh refinement: fuel burn and compute time for N = 20 to 150 nodes", wide: true },
    ],
    github: "https://github.com/harris-ali1/Aircraft_Trajectory_Optimization",
    report: "assets/aircraft-trajectory-optimization-report.pdf",
  },
];

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="proj-tag">{project.tag}</div>
            <h3 className="modal-title">{project.title}</h3>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <Icon.Close />
          </button>
        </div>
        <div className="modal-body">
          <p>{project.desc}</p>

          <h4>Tech</h4>
          <div className="modal-tech">
            {project.tech.map((t) => (<span key={t} className="tech-chip">{t}</span>))}
          </div>

          <h4>{project.shotsTitle || "Screens"}</h4>
          <div className={"modal-shots" + (project.shotsGrid ? " grid" : "")}>
            {project.screenshots.length > 0 ? (
              project.screenshots.map((s, i) => {
                const src = typeof s === "string" ? s : s.src;
                const caption = typeof s === "string" ? null : s.caption;
                return (
                  <figure key={src} className={s.wide ? "wide" : undefined}>
                    <img src={src} alt={caption || `${project.title} ${i + 1}`} loading="lazy" />
                    {caption && <figcaption>{caption}</figcaption>}
                  </figure>
                );
              })
            ) : (
              <Fragment>
                <div className="placeholder-shot">screenshot · coming soon</div>
                <div className="placeholder-shot">screenshot · coming soon</div>
              </Fragment>
            )}
          </div>

          {(project.live || project.github || project.report) && (
            <div className="modal-actions">
              {project.live ? (
                <a className="btn btn-primary" href={project.live} target="_blank" rel="noreferrer">
                  Visit site <Icon.Arrow />
                </a>
              ) : project.github ? (
                <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer">
                  <Icon.Github /> View on GitHub
                </a>
              ) : null}
              {project.report && (
                <a className="btn btn-ghost" href={project.report} download>
                  <Icon.Download /> Download Report
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [selected, setSelected] = useState(null);
  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="work" className="work">
      <div className="wrap">
        <div className="work-head-row reveal" data-reveal>
          <div>
            <span className="eyebrow">03</span>
            <h2 className="section-title">Projects</h2>
          </div>
          <p>
            A mix of full-stack products, ML models, and numerical methods.
            Click any project for screens and detail.
          </p>
        </div>

        {featured && (
          <button
            className="featured reveal"
            data-reveal
            onClick={() => setSelected(featured)}
          >
            <div className="featured-tag">
              <Icon.Spark /> Featured project
            </div>
            <div className="featured-media">
              <img src={featured.thumbnail} alt={featured.title} />
            </div>
            <div className="featured-body">
              <div className="proj-tag">{featured.tag}</div>
              <h3>{featured.title}</h3>
              <p>{featured.desc}</p>
              <div className="featured-tech">
                {featured.tech.map((t) => (<span key={t} className="tech-chip">{t}</span>))}
              </div>
              <div className="row-links">
                <span className="link-pill">Details <Icon.Arrow /></span>
                {featured.live && (
                  <a
                    className="link-pill"
                    href={featured.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    taskiq.dev <Icon.Arrow />
                  </a>
                )}
                {featured.github && (
                  <a
                    className="link-pill"
                    href={featured.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Icon.Github /> GitHub
                  </a>
                )}
              </div>
            </div>
          </button>
        )}

        <div className="work-grid">
          {rest.map((p) => (
            <div key={p.title} className="proj reveal" data-reveal>
              <button className="proj-inner" onClick={() => setSelected(p)}>
                <div className="proj-media">
                  <img src={p.thumbnail} alt={p.title} />
                </div>
                <div className="proj-body">
                  <div className="proj-tag">{p.tag}</div>
                  <h3 className="proj-title">{p.title}</h3>
                  <p className="proj-desc">{p.shortDesc}</p>
                  <div className="proj-foot">
                    <div className="proj-tech">
                      {p.tech.slice(0, 3).map((t) => (<span key={t} className="tech-chip">{t}</span>))}
                    </div>
                    <span className="proj-open">Open <Icon.Arrow /></span>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
