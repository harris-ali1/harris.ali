import { useState } from "react";
import { SectionLabel, Brackets } from "./ui.jsx";
import { LINKS } from "../data.js";

const ROWS = [
  { label: "email", value: LINKS.email, href: `mailto:${LINKS.email}` },
  { label: "github", value: "github.com/harris-ali1", href: LINKS.github, ext: true },
  { label: "linkedin", value: "linkedin.com/in/harris-ali1", href: LINKS.linkedin, ext: true },
];

export default function Contact() {
  const [status, setStatus] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("Sending…");
    const form = e.currentTarget;
    try {
      const res = await fetch("https://formspree.io/f/xbdbjove", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Formspree returned ${res.status}`);
      setStatus("Message sent. I'll get back to you soon.");
      form.reset();
    } catch {
      setStatus(`Couldn't send. Please email me directly at ${LINKS.email}.`);
    }
    setTimeout(() => setStatus(""), 5500);
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap grid12">
        <div className="contact-side">
          <SectionLabel>Get in touch</SectionLabel>
          <h2 id="contact-title" className="section-title">Contact</h2>
          <p className="section-intro">
            Let&apos;s connect, whether it&apos;s a role, a project, or just to talk tech.
          </p>

          <ul className="link-rows">
            {ROWS.map((r) => (
              <li key={r.label}>
                <a
                  className="link-row"
                  href={r.href}
                  {...(r.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <span className="link-label">{r.label}</span>
                  <span className="link-value">{r.value}</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>

          <form className="form" onSubmit={onSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">name</label>
                <input id="name" name="name" required autoComplete="name" placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="email">email</label>
                <input id="email" type="email" name="email" required autoComplete="email" placeholder="you@company.com" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">message</label>
              <textarea id="message" name="message" required rows={5} placeholder="What's the role or project?" />
            </div>
            <div className="form-foot">
              <p className={"form-msg" + (status.startsWith("Couldn't") ? " is-error" : "")} role="status">
                {status}
              </p>
              <button className="btn btn-primary" type="submit">&gt; Send message</button>
            </div>
          </form>
        </div>

        <div className="contact-term-col">
          <div className="panel framed term">
            <Brackets />
            <div className="term-lines">
              <p className="term-cmd">$ status --harris</p>
              <p><span className="caret">&gt;</span> open to SWE / ML roles</p>
              <p><span className="caret">&gt;</span> based in houston, tx</p>
              <p><span className="caret">&gt;</span> building taskiq.dev</p>
              <p className="term-cmd">
                $ <span className="term-cursor" aria-hidden="true" />
              </p>
            </div>
            <p className="term-thanks">Commit Pending</p>
          </div>
        </div>
      </div>
    </section>
  );
}
