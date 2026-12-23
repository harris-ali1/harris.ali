import { LINKS } from "../data.js";

export default function Footer() {
  return (
    <footer className="footbar">
      <div className="wrap footbar-inner">
        <span>© 2026 Harris Adnan</span>
        <span>
          houston, tx ·{" "}
          <a href={LINKS.github} target="_blank" rel="noreferrer">github</a> ·{" "}
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">linkedin</a>
        </span>
      </div>
    </footer>
  );
}