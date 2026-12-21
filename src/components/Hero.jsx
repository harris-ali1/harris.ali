import { SectionLabel } from "./ui.jsx";
import { SHOW_TAGLINE, LINKS } from "../data.js";
import { GithubIcon, LinkedinIcon, ResumeIcon } from "./icons.jsx";

export default function Hero() {
  return (
    <section id="home" className="section hero" aria-labelledby="hero-name">
      <div className="wrap grid12">
        <div className="hero-text">
          <SectionLabel>Software Engineer / MS in CS @ UH</SectionLabel>
          <h1 id="hero-name" className="hero-name">
            <span>Harris</span>
            <span>Adnan</span>
          </h1>
          <p className="hero-lede">
            Hey, I&apos;m Harris, a Computer Science graduate student with a curiosity for
            technology and a passion for building things.
          </p>
          <div className="btn-row">
            <a href="#projects" className="btn btn-primary">&gt; View my work</a>
            <ul className="icon-links" aria-label="Profiles and résumé">
              <li>
                <a className="icon-link" href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)" title="GitHub">
                  <GithubIcon />
                </a>
              </li>
              <li>
                <a className="icon-link" href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)" title="LinkedIn">
                  <LinkedinIcon />
                </a>
              </li>
              <li>
                {/* No download attribute: the PDF opens in the browser's viewer in a new tab. */}
                <a className="icon-link" href={LINKS.resume} target="_blank" rel="noreferrer" aria-label="Résumé, PDF (opens in a new tab)" title="Résumé (PDF)">
                  <ResumeIcon />
                </a>
              </li>
            </ul>
          </div>
          {SHOW_TAGLINE && (
            <p className="hero-tagline">// powered by linux. caffeine. questionable decisions.</p>
          )}
        </div>

        <figure className="hero-photo">
          <div className="chamfer frame-outer">
            <div className="chamfer frame-gap">
              <div className="chamfer frame-inner">
                <div className="chamfer frame-photo">
                  <img
                    src="assets/portrait.jpg"
                    alt="Harris Ali in graduation gown, leaning on the cougar statue at the University of Houston"
                  />
                </div>
              </div>
            </div>
          </div>
          <figcaption className="hero-photo-cap">
            <span>University of Houston</span>
            <span>Houston, TX</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
