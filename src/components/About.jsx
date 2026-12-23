import { SectionLabel } from "./ui.jsx";
import { SHOW_TAGLINE } from "../data.js";

// Moved out of the hero: intro paragraph, tagline and the framed photo.
export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap grid12">
        <div className="about-text">
          <SectionLabel>Whoami</SectionLabel>
          <h2 id="about-title" className="section-title">About</h2>
          <div className="about-body">
            <p className="about-lede">
              Hey, I&apos;m Harris, also known as Axe or Mist Bringer (which explains the
              intro). I&apos;m pursuing an MS in Computer Science at the University of
              Houston, and I excel at full-stack development and at creating AI/ML tools that solve
              real-world problems, like TaskIQ, which answers customer leads for local
              businesses in minutes instead of days.
            </p>
            <p>
              I&apos;ve also led on campus. I served as Director of Tutoring at CougarCS, the
              largest computer science organization at UH, and as President of Coog Esports,
              the largest student org on campus, where I got us sponsored by Red Bull, Monster
              Energy and Gen.G. I&apos;m a combination of a developer and a leader. I believe
              you can only help the world with your skills if you care about making a
              difference and taking the lead.
            </p>
            <p>
              When I&apos;m not coding, you can find me playing video games, working out, or
              playing the guitar.
            </p>
          </div>
          {SHOW_TAGLINE && (
            <p className="about-tagline">// powered by linux. caffeine. questionable decisions.</p>
          )}
        </div>

        <figure className="about-photo">
          <div className="chamfer frame-outer">
            <div className="chamfer frame-gap">
              <div className="chamfer frame-inner">
                <div className="chamfer frame-photo">
                  <img
                    src="assets/portrait.jpg"
                    loading="lazy"
                    decoding="async"
                    alt="Harris Adnan in graduation gown, leaning on the cougar statue at the University of Houston"
                  />
                </div>
              </div>
            </div>
          </div>
          <figcaption className="about-photo-cap">
            <span>University of Houston</span>
            <span>Houston, TX</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}