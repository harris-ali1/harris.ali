import { useEffect, useState, Fragment } from "react";
import Icon from "./Icon.jsx";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#stack" },
    { label: "Projects", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <Fragment>
      <header className={"nav " + (scrolled ? "scrolled" : "")}>
        <div className="nav-row">
          <a href="#top" className="brand">
            <div className="brand-mark">H</div>
            <span>harris.ali</span>
          </a>
          <nav className="nav-links">
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <Icon.Menu />
          </button>
        </div>
      </header>

      {open && (
        <div className="sheet" onClick={() => setOpen(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <button className="sheet-close" onClick={() => setOpen(false)} aria-label="Close">
              <Icon.Close />
            </button>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </Fragment>
  );
}
