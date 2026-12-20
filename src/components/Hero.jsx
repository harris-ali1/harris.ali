import Icon from "./Icon.jsx";
import NeuralBackground from "./NeuralBackground.jsx";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <NeuralBackground />
      <div className="wrap">
        <div className="hero-inner">
          <div>
            <div className="hero-status">
              <span className="dot" />
              <span>Open to SWE / ML roles</span>
            </div>

            <h1>
              Hi, I&apos;m <span className="name">Harris</span>
              <span className="sub">
                <span className="muted">I&apos;m an </span>
                MS Computer Science student.
              </span>
            </h1>

            <p className="hero-desc">
              Studying at the <strong>University of Houston</strong> and building full-stack
              and <strong>AI-powered</strong> products. Currently working on{" "}
              <strong>TaskIQ</strong>, an AI tool that scores incoming customer leads and drafts
              replies for local businesses.
            </p>

            <div className="hero-cta-row">
              <a href="#work" className="btn btn-primary">
                <Icon.Bolt /> View my work
              </a>
              <a href="assets/resume.pdf" download className="btn btn-ghost">
                <Icon.Download /> Download résumé
              </a>
            </div>
          </div>

          <div className="hero-card" aria-hidden="true">
            <div className="hero-card-head">
              <div className="lights"><span /><span /><span /></div>
              <span className="filename">~/harris/about.ts</span>
            </div>
            <pre>
              <span className="k">const</span> <span className="p">harris</span> = {"{"}{"\n"}
              {"  "}<span className="k">role</span>: <span className="s">"Software Engineer"</span>,{"\n"}
              {"  "}<span className="k">based</span>: <span className="s">"Houston, TX"</span>,{"\n"}
              {"  "}<span className="k">degree</span>: <span className="s">"MS Computer Science"</span>,{"\n"}
              {"  "}<span className="k">stack</span>: [<span className="s">"React"</span>, <span className="s">"Python"</span>, <span className="s">"Go"</span>],{"\n"}
              {"  "}<span className="k">focus</span>: [<span className="s">"AI/ML"</span>, <span className="s">"Full-Stack"</span>],{"\n"}
              {"  "}<span className="k">projects</span>: <span className="n">8</span>,{"\n"}
              {"  "}<span className="c">{"// building TaskIQ: AI lead automation"}</span>{"\n"}
              {"  "}<span className="k">status</span>: <span className="s">"open to opportunities"</span>,{"\n"}
              {"}"};
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
