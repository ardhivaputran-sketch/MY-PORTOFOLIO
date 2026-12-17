import { useState } from 'react';
import { DISCIPLINES } from '../data/portfolioData';

export default function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = DISCIPLINES[activeIndex];

  return (
    <section className="section expertise-section" id="expertise" data-theme-section="dark">
      <div className="container">
        <div className="expertise-header reveal-up">
          <div>
            <span className="eyebrow text-muted-dark">02 — Capabilities</span>
            <h2 className="section-heading">
              <span>Expertise</span>
              <strong>&amp; Craft</strong>
            </h2>
          </div>
          <p className="section-intro-right">
            Six core disciplines spanning interface design, visual branding, motion production, and
            frontend engineering.
          </p>
        </div>

        <div className="expertise-layout">
          <div className="expertise-list" role="list">
            {DISCIPLINES.map((item, index) => (
              <article
                key={item.num}
                className={`expertise-row ${activeIndex === index ? 'is-active' : ''}`}
                role="listitem"
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <span className="exp-num">{item.num}</span>
                <div className="exp-main">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className="exp-tag">{item.tag}</span>
              </article>
            ))}
          </div>

          <aside className="expertise-preview-col" aria-label="Selected discipline visual">
            <div className="expertise-preview-sticky">
              <div className="expertise-preview-frame">
                <img src={activeItem.image} alt={activeItem.caption} loading="lazy" />
              </div>
              <p className="eyebrow text-muted-dark">{activeItem.caption}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
