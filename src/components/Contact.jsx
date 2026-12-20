import { useState } from "react";
import Icon from "./Icon.jsx";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("Sending…");
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/xbdbjove", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`Formspree returned ${res.status}`);
      setStatus("Message sent. I'll get back to you soon.");
      form.reset();
    } catch (err) {
      setStatus("Couldn't send. Please email me directly at harrisadnan12@gmail.com.");
    }
    setTimeout(() => setStatus(""), 5500);
  }

  function copy() {
    navigator.clipboard?.writeText("harrisadnan12@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="reveal" data-reveal>
          <span className="eyebrow">05</span>
          <h2 className="section-title">Get in touch</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-card reveal" data-reveal>
            <div>
              <div className="email-row">
                <div className="ic"><Icon.Mail /></div>
                <div>
                  <div className="lbl">email</div>
                  <div className="val">harrisadnan12@gmail.com</div>
                </div>
                <button className={"copy-btn " + (copied ? "copied" : "")} onClick={copy} aria-label="Copy email">
                  {copied ? <Icon.Check /> : <Icon.Copy />}
                </button>
              </div>
            </div>

            <div>
              <div className="contact-label">Find me</div>
              <div className="socials">
                <a className="social" href="https://github.com/harris-ali1" target="_blank" rel="noreferrer" aria-label="GitHub"><Icon.Github /></a>
                <a className="social" href="https://www.linkedin.com/in/harris-ali1/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon.LinkedIn /></a>
                <a className="social" href="https://www.instagram.com/harris.ali1/" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon.Instagram /></a>
              </div>
            </div>

            <div className="contact-resume">
              <a className="btn btn-ghost btn-block" href="assets/resume.pdf" download>
                <Icon.Download /> Download résumé (PDF)
              </a>
            </div>
          </div>

          <form className="form reveal" data-reveal onSubmit={onSubmit}>
            <div className="form-row">
              <div>
                <label htmlFor="name">Name</label>
                <input id="name" name="name" required className="input" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" required className="input" placeholder="you@company.com" />
              </div>
            </div>
            <div>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required className="textarea" placeholder="What's the role or project?" />
            </div>
            <div className="form-foot">
              <div className={"form-msg" + (status.startsWith("Couldn't") ? " error" : "")}>{status}</div>
              <button className="btn btn-primary" type="submit">
                <Icon.Send /> Send message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
