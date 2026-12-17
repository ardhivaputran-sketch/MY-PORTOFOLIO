import { ArrowRight } from 'lucide-react';
import HeroPortrait from './HeroPortrait';

export default function Hero() {
  return (
    <section className="section hero-section" id="hero" data-theme-section="dark">
      <div className="hero-bg-wrap" data-parallax="0.06" aria-hidden="true">
        <img
          src="/assets/images/hero-bg.webp"
          alt=""
          className="hero-bg-art"
          loading="eager"
          decoding="sync"
        />
      </div>

      <div className="container hero-layout">
        <div className="hero-copy-col">
          <h1 className="hero-display" data-parallax="-0.05">
            <span className="display-line display-brier">Live it.</span>
            <span className="display-line display-brier display-underline">Love it.</span>
            <span className="display-line">Let&rsquo;s build</span>
            <span className="display-line">something</span>
            <span className="display-line display-brier display-great">
              Great
              <svg className="hero-sparkle" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient
                    id="sparkleLime"
                    x1="2"
                    y1="2"
                    x2="22"
                    y2="22"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#d2ff00" />
                    <stop offset="100%" stopColor="#77ae00" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 1.5L14.3 9.7L22.5 12L14.3 14.3L12 22.5L9.7 14.3L1.5 12L9.7 9.7L12 1.5Z"
                  fill="url(#sparkleLime)"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-intro reveal-up">
            I&rsquo;m <strong>Ardhiva Dwi Putra Narendra</strong> — Blending Information Technology,
            UI/UX Systems, Graphic Design, and Motion Production into cohesive, tactile digital
            experiences.
          </p>

          <div className="hero-cta-row reveal-up">
            <a href="#works" className="btn-editorial is-dark is-pill magnetic" data-magnetic>
              <span>Selected Works</span>
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a href="#about" className="btn-editorial is-outline is-pill">
              <span>About Me</span>
            </a>
          </div>

          <div className="hero-meta-strip reveal-up">
            <div className="meta-cell">
              <span className="eyebrow text-muted-dark">Location</span>
              <strong>Malang, East Java, ID</strong>
            </div>
            <div className="meta-cell">
              <span className="eyebrow text-muted-dark">Focus</span>
              <strong>Graphic Design, UI/UX, Frontend Developer</strong>
            </div>
            <div className="meta-cell">
              <span className="eyebrow text-muted-dark">Current</span>
              <strong>Technology Information - University of Brawijaya</strong>
            </div>
          </div>

          <a href="#about" className="scroll-indicator" aria-label="Scroll to About Me">
            <span className="eyebrow">Scroll</span>
            <span className="scroll-track" aria-hidden="true">
              <span className="scroll-bar" />
              <span className="scroll-dot" />
            </span>
          </a>
        </div>

        <div className="hero-visual-col" data-parallax="0.06">
          <HeroPortrait />
        </div>
      </div>

      {/* Foreground depth bokeh orbs matching bottom-right reference framing */}
      <div className="hero-fg-bokeh" data-parallax="-0.08" aria-hidden="true">
        <span className="bokeh-orb bokeh-dark" />
        <span className="bokeh-orb bokeh-lime" />
      </div>
    </section>
  );
}
