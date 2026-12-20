import Icon from "./Icon.jsx";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="wrap">
        <div className="reveal" data-reveal>
          <span className="eyebrow">01</span>
          <h2 className="section-title">About</h2>
        </div>

        <div className="about-grid">
          <div className="portrait-wrap reveal" data-reveal>
            <img className="portrait" src="assets/portrait.jpg" alt="Harris Ali" />
            <div className="portrait-frame" />
            <div className="portrait-tag">
              <Icon.Pin className="pin" />
              Houston, TX
            </div>
          </div>

          <div className="about-copy reveal" data-reveal>
            <p>
              I&apos;m a <strong>Computer Science master&apos;s student</strong> at the
              University of Houston. Most of what I build is full-stack with an AI piece
              in it. During a summer research fellowship I built a <strong>RAG system</strong>{" "}
              over 2,000+ offshore crane incident reports, and since then I&apos;ve worked on
              ML models, numerical optimization, and my own product.
            </p>
            <p>
              I&apos;m currently working on <strong>TaskIQ</strong>, which helps local
              businesses answer customer messages faster. It scores each incoming lead,
              figures out what the customer wants and how urgent it is, and drafts a reply
              the team can send.
            </p>
            <p>
              I&apos;m also <strong>Director of Tutoring at CougarCS</strong>, where I
              coordinate the tutors and workshops for core CS courses. In 2024 I was{" "}
              <strong>President of Coog Esports</strong>, the largest student org on campus
              with 1,000+ members. We ran CougarCon for 2,100 attendees and brought in
              sponsors like <strong>Red Bull, Gen.G, TDECU, and Monster</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
