import { useEffect, useRef, useState } from "react";
import { SectionLabel, Brackets } from "./ui.jsx";
import { PROJECTS } from "../data.js";

const MOBILE_QUERY = "(max-width: 900px)";
const pad = (n) => String(n).padStart(2, "0");

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

function Lightbox({ images, index, setIndex, onClose }) {
  const ref = useRef(null);
  const img = images[index];
  const many = images.length > 1;
  const go = (d) => setIndex((index + d + images.length) % images.length);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    // Don't call dialog.close() here: its async "close" event would fire
    // onClose after StrictMode's dev-only remount and shut the lightbox.
    // Unmounting removes the dialog from the page anyway.
    return () => {
      root.style.overflow = prevOverflow;
    };
  }, []);

  // Arrow keys only while the dialog is open (handler lives on the dialog).
  function onKeyDown(e) {
    if (!many) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  }

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={img.caption}
      onClose={onClose}
      onKeyDown={onKeyDown}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="lb-inner framed">
        <Brackets />
        <div className="lb-head">
          <span>{many ? `${pad(index + 1)} / ${pad(images.length)}` : ""}</span>
          <button type="button" className="text-link lb-close" onClick={onClose}>
            close [esc]
          </button>
        </div>
        <img className="lb-img" src={img.src} alt={img.caption} />
        <div className="lb-foot">
          <p className="lb-cap">{img.caption}</p>
          {many && (
            <div className="lb-nav">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => go(-1)}>
                ← prev
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => go(1)}>
                next →
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

function Gallery({ project }) {
  const [shown, setShown] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const images = project.images;

  if (images.length === 0) {
    return (
      <div className="shot shot-empty">
        <span>[{project.title} screenshot]</span>
      </div>
    );
  }

  const img = images[shown];
  return (
    <div className="gallery">
      <button
        type="button"
        className="shot shot-btn"
        aria-label={`Expand image: ${img.caption}`}
        onClick={() => setExpanded(true)}
      >
        <img src={img.src} alt={img.caption} loading="lazy" />
        <span className="shot-hint" aria-hidden="true">expand ↗</span>
      </button>
      {images.length > 1 && (
        <>
          <p className="shot-cap">{img.caption}</p>
          <ul className="thumbs" aria-label={`${project.title} images`}>
            {images.map((im, i) => (
              <li key={im.src}>
                <button
                  type="button"
                  className="thumb"
                  aria-pressed={i === shown}
                  aria-label={`Show image ${i + 1}: ${im.caption}`}
                  onClick={() => setShown(i)}
                >
                  <img src={im.src} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {expanded && (
        <Lightbox
          images={images}
          index={shown}
          setIndex={setShown}
          onClose={() => setExpanded(false)}
        />
      )}
    </div>
  );
}

function ProjectPanel({ project, index, id }) {
  // The main action: the live site, else the report, else the repo.
  const primary = project.live
    ? { href: project.live, label: "View project →", ext: true }
    : project.report
    ? { href: project.report, label: "View report →", ext: true }
    : project.github
    ? { href: project.github, label: "View on GitHub →", ext: true }
    : null;
  const showGithub = project.github && primary?.href !== project.github;

  return (
    <article className="panel framed" id={id} aria-labelledby={`${id}-title`}>
      <Brackets />
      <header className="panel-head">
        <h3 id={`${id}-title`} className="panel-title">{project.title}</h3>
        <span className="panel-meta">
          {pad(index + 1)} / {pad(PROJECTS.length)}
        </span>
      </header>

      <ul className="chips" aria-label="Tags">
        {project.tags.map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
      </ul>

      <p className="panel-desc">{project.desc}</p>

      <div className="panel-body">
        <Gallery key={project.title} project={project} />
        <div className="features">
          <h4 className="gold-label">Key features</h4>
          <ul>
            {project.features.map((f) => (
              <li key={f}>
                <span className="caret" aria-hidden="true">&gt;</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="panel-foot">
        <p className="result">
          <span className="result-label">Result</span>
          {project.result}
        </p>
        {(primary || showGithub) && (
          <div className="panel-actions">
            {showGithub && (
              <a className="text-link" href={project.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            )}
            {primary && (
              <a className="btn btn-secondary btn-sm" href={primary.href} target="_blank" rel="noreferrer">
                {primary.label}
              </a>
            )}
          </div>
        )}
      </footer>
    </article>
  );
}

export default function Projects() {
  const mobile = useMediaQuery(MOBILE_QUERY);
  const [selected, setSelected] = useState(0);
  // On mobile the selected panel can be collapsed.
  const [open, setOpen] = useState(true);
  const rowRefs = useRef([]);

  function choose(i) {
    if (mobile && i === selected) {
      setOpen((o) => !o);
    } else {
      setSelected(i);
      setOpen(true);
    }
  }

  // j / k and arrow keys, only while focus is inside the list.
  function onListKeyDown(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    let next = null;
    if (e.key === "j" || e.key === "ArrowDown") next = Math.min(selected + 1, PROJECTS.length - 1);
    if (e.key === "k" || e.key === "ArrowUp") next = Math.max(selected - 1, 0);
    if (next === null) return;
    e.preventDefault();
    setSelected(next);
    setOpen(true);
    rowRefs.current[next]?.focus();
  }

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap grid12">
        <div className="proj-side">
          <SectionLabel>Inventory</SectionLabel>
          <h2 id="projects-title" className="section-title">Projects</h2>
          <p className="proj-hint">Select a project to view details.</p>

          <ul className="proj-list" onKeyDown={onListKeyDown}>
            {PROJECTS.map((p, i) => {
              const on = i === selected && (!mobile || open);
              const panelId = `project-${i}`;
              return (
                <li key={p.title}>
                  <button
                    type="button"
                    ref={(el) => (rowRefs.current[i] = el)}
                    className={"proj-row" + (on ? " is-on" : "")}
                    onClick={() => choose(i)}
                    {...(mobile
                      ? { "aria-expanded": on, "aria-controls": panelId }
                      : { "aria-pressed": on, "aria-controls": "project-panel" })}
                  >
                    <span className="proj-num">{pad(i + 1)}</span>
                    <span className="proj-name">{p.title}</span>
                    <span className="caret proj-caret" aria-hidden="true">&gt;</span>
                  </button>
                  {mobile && on && (
                    <div className="proj-accordion">
                      <ProjectPanel project={p} index={i} id={panelId} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {!mobile && (
          <div className="proj-main">
            <ProjectPanel
              key={selected}
              project={PROJECTS[selected]}
              index={selected}
              id="project-panel"
            />
          </div>
        )}
      </div>
    </section>
  );
}
