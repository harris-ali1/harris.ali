import { useEffect, useRef } from "react";
import { LINKS } from "../data.js";
import { GithubIcon, LinkedinIcon, ResumeIcon } from "./icons.jsx";

// Full-screen intro: the mist (in Mist.jsx) spreads, a blade cuts the screen
// corner to corner, and the name slams together from two halves.
export default function Hero() {
  const ref = useRef(null);

  // Keep the blade on the hero's exact diagonal at any screen size.
  useEffect(() => {
    const el = ref.current;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      const angle = (Math.atan2(height, width) * 180) / Math.PI;
      el.style.setProperty("--blade-angle", `${-angle}deg`);
      el.style.setProperty("--blade-len", `${Math.round(Math.hypot(width, height) + 200)}px`);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <section id="home" ref={ref} className="hero" aria-labelledby="hero-name">
      <span className="hero-flash" aria-hidden="true" />
      <span className="hero-blade" aria-hidden="true">
        <span className="hero-blade-edge" />
      </span>

      <div className="hero-center">
        <img className="hero-logo logo-mist" src="assets/logo-mark.png" alt="" aria-hidden="true" width="447" height="265" />
        <img className="hero-logo logo-reign" src="assets/logo-mark-reign.png" alt="" aria-hidden="true" width="447" height="265" />
        <h1 id="hero-name" className="hero-name">
          <span className="sr-only">Harris Adnan</span>
          <span className="hn hn-top" aria-hidden="true">Harris Adnan</span>
          <span className="hn hn-bot" aria-hidden="true">Harris Adnan</span>
        </h1>
        <p className="hero-sub rise">MS CS @ UH</p>
        <div className="hero-meta rise rise-2">
          <p className="hero-intro">
            Full-stack developer, also working across AI/ML, LLMs and AI-powered tools.
          </p>
          <p className="hero-open">Open to internships and new&#8209;grad SWE, AI/ML and data roles.</p>
        </div>
        <div className="btn-row hero-actions rise rise-3">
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
      </div>

      <p className="hero-scroll rise rise-4" aria-hidden="true">scroll ↓</p>
    </section>
  );
}