export default function About() {
  return (
    <section className="section about-section" id="about" data-theme-section="light">
      <div className="container">
        <div className="section-top-meta reveal-up">
          <span className="eyebrow text-lime">01 — About Me</span>
          <span className="eyebrow text-muted-light">Technology Meets Art Direction</span>
        </div>

        <h2 className="about-statement reveal-up">
          At the intersection of <strong>Information Technology</strong>, editorial design, and{' '}
          <strong>digital multimedia</strong> — building work that feels deliberate, structured, and
          alive.
        </h2>

        <div className="about-grid">
          <div className="about-photo-col" data-parallax="-0.05">
            <figure className="about-frame reveal-mask">
              <img
                src="/assets/images/work-uiux-systems.webp"
                alt="Architectural design studio flat-lay with warm paper, grid blocks, and lime swatch"
                loading="lazy"
              />
              <figcaption>Precision &amp; Visual Systems</figcaption>
            </figure>
          </div>

          <div className="about-text-col reveal-up">
            <p className="lead-para">
              My work grows from a dual discipline: the analytical structure of engineering and
              Information Technology, paired with the visual rhythm of graphic design, motion
              graphics, and video storytelling.
            </p>
            <p className="body-para">
              Whether architecting full-stack web and mobile interfaces, producing commercial
              hospitality visuals during my multimedia internship at Aston Jember Hotel &amp;
              Conference Center, or mentoring freshmen and designing event systems at IoT UB, I
              focus on clarity, tactile typography, and purposeful interaction.
            </p>

            <div className="about-pillars">
              <div className="pillar-item">
                <span className="eyebrow text-lime">Systems</span>
                <p>Structured UI/UX, responsive frontend code, and clean component logic.</p>
              </div>
              <div className="pillar-item">
                <span className="eyebrow text-lime">Visuals</span>
                <p>Editorial graphic direction, brand collateral, and high-contrast typography.</p>
              </div>
              <div className="pillar-item">
                <span className="eyebrow text-lime">Motion</span>
                <p>Rhythmic video editing, 60 FPS product demos, and fluid web transitions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
