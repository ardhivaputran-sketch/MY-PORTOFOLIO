import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" data-theme-section="dark">
      <div className="container">
        <div className="experience-header reveal-up">
          <span className="eyebrow text-muted-dark">04 — Journey &amp; Roles</span>
          <h2 className="section-heading">
            <span>Experience</span>
            <strong>&amp; Practice</strong>
          </h2>
        </div>

        <div className="experience-layout">
          <div className="timeline-col">
            {EXPERIENCES.map((item) => (
              <article
                key={item.role}
                className={`timeline-item ${item.featured ? 'is-featured' : ''} reveal-up`}
              >
                <div className="timeline-meta">
                  <span className={`timeline-badge ${item.featured ? '' : 'is-subtle'}`}>
                    {item.badge}
                  </span>
                  <span className="eyebrow text-muted-dark">{item.division}</span>
                </div>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-org">{item.org}</p>
                <p className="timeline-desc">{item.desc}</p>
              </article>
            ))}
          </div>

          <aside className="experience-visual-col" data-parallax="0.06">
            <figure className="experience-photo-frame reveal-mask">
              <img
                src="/assets/images/experience-hospitality.webp"
                alt="Minimalist contemporary conference hotel atrium architectural photography"
                loading="lazy"
              />
              <figcaption>
                <span>Hospitality &amp; Editorial Visual Production</span>
                <span>Aston Jember · Sales &amp; Marketing</span>
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}
