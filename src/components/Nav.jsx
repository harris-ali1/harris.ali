import { useEffect, useState } from "react";
import { getTheme, onThemeChange, setTheme } from "../theme.js";
import { onIntroDone } from "../intro.js";

// tmux-style status bar with scroll-spy.
export default function Nav({ sections }) {
  const [active, setActive] = useState(sections[0].id);
  const [theme, setThemeState] = useState(getTheme);
  useEffect(() => onThemeChange(setThemeState), []);
  const reign = theme === "reign";

  // One red glitch-flicker on the toggle once the name has landed.
  const [flicker, setFlicker] = useState(false);
  useEffect(() => {
    let t1 = 0;
    let t2 = 0;
    const off = onIntroDone(() => {
      t1 = window.setTimeout(() => setFlicker(true), 700);
      t2 = window.setTimeout(() => setFlicker(false), 700 + 1400);
    });
    return () => {
      off();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      () => {
        // The observer fires whenever a section enters or leaves the band;
        // the active one is the last section whose top has passed the band's
        // lower edge (40% down the viewport).
        const line = window.innerHeight * 0.4;
        let current = sections[0];
        for (const s of sections) {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= line) current = s;
        }
        // At the very bottom of the page the last section wins.
        const atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) current = sections[sections.length - 1];
        setActive(current.id);
      },
      // A band across the upper part of the viewport, below the 36px bar.
      { rootMargin: "-36px 0px -60% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="topbar-prompt" href="#home">
          <span aria-hidden="true">&gt;_ </span>[harris@uh] ~
        </a>
        <nav className="topbar-tabs" aria-label="Sections">
          {sections.map((s, i) => {
            const on = s.id === active;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={"tab" + (on ? " is-active" : "")}
                aria-current={on ? "location" : undefined}
              >
                {i + 1}:{s.label}
                <span className="tab-flag" aria-hidden="true">{on ? "*" : " "}</span>
              </a>
            );
          })}
        </nav>
        <button
          type="button"
          className={"theme-toggle" + (reign ? " is-on" : "") + (flicker ? " is-flicker" : "")}
          aria-pressed={reign}
          title={reign ? "Back to the mist" : "Switch to the Revenant Reign theme"}
          onClick={() => setTheme(reign ? "mist" : "reign")}
        >
          <span className="tt-dot" aria-hidden="true" />
          <span aria-hidden="true">[{reign ? "x" : " "}]</span> revenant reign
        </button>
        <span className="topbar-right">// code. learn. repeat.</span>
      </div>
    </header>
  );
}