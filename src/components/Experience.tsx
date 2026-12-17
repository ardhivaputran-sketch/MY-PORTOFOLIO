import { useEffect, useRef, useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const runwayRef = useRef<HTMLDivElement>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollStage, setScrollStage] = useState<number | null>(null); // null above runway, 0 -> 1 -> 2 while scrolling
  const [scrollFloat, setScrollFloat] = useState(0); // continuous 0 .. (slides.length - 1)
  const [manualSlide, setManualSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const ongoingItem = EXPERIENCES[2];
  const ongoingSlides = ongoingItem.slides ?? [];
  const slideCount = ongoingSlides.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;

    const updateFromScroll = () => {
      ticking = false;
      const runway = runwayRef.current;
      if (!runway || window.innerWidth <= 1024 || slideCount < 2) {
        setScrollStage(null);
        setScrollFloat(0);
        setScrollProgress(0);
        return;
      }

      const rect = runway.getBoundingClientRect();
      const maxTravel = runway.offsetHeight - window.innerHeight;
      if (maxTravel <= 0) {
        setScrollStage(null);
        setScrollFloat(0);
        setScrollProgress(0);
        return;
      }

      const raw = -rect.top / maxTravel;
      const clamped = Math.max(0, Math.min(1, raw));

      if (raw <= 0) {
        setScrollStage(null);
        setScrollFloat(0);
        setScrollProgress(0);
      } else if (clamped < 0.16) {
        // Stage 0: 6-Month Internship
        setScrollStage(0);
        setScrollFloat(0);
        setScrollProgress(0);
      } else if (clamped < 0.34) {
        // Stage 1: Active Role
        setScrollStage(1);
        setScrollFloat(0);
        setScrollProgress(0);
      } else {
        // Stage 2: Ongoing + 6-photo continuous parallax scroll
        const norm = Math.max(0, Math.min(1, (clamped - 0.34) / 0.62));
        setScrollStage(2);
        setScrollFloat(norm * (slideCount - 1));
        setScrollProgress(norm);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateFromScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [slideCount]);

  const activeIndex = scrollStage !== null ? scrollStage : selectedIndex;
  const isOngoingActive = activeIndex === 2 && slideCount > 0;
  const inOngoingScroll = scrollStage === 2;
  const activeFloat = inOngoingScroll ? scrollFloat : manualSlide;
  const currentSlideIdx = Math.max(0, Math.min(slideCount - 1, Math.round(activeFloat)));
  const activeSlide = isOngoingActive ? ongoingSlides[currentSlideIdx] : EXPERIENCES[activeIndex];

  const scrollToNormalized = (clampedTarget: number) => {
    const runway = runwayRef.current;
    if (runway && window.innerWidth > 1024) {
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const maxTravel = runway.offsetHeight - window.innerHeight;
      if (maxTravel > 0) {
        window.scrollTo({ top: runwayTop + maxTravel * clampedTarget, behavior: 'smooth' });
        return true;
      }
    }
    return false;
  };

  const scrollToSlide = (sIdx: number) => {
    if (slideCount > 1) {
      const normTarget = sIdx / (slideCount - 1);
      const clampedTarget = 0.345 + normTarget * 0.615;
      if (scrollToNormalized(clampedTarget)) return;
    }
    setManualSlide(sIdx);
  };

  const handleCardClick = (index: number) => {
    setSelectedIndex(index);
    if (window.innerWidth > 1024) {
      if (index === 0) scrollToNormalized(0.04);
      else if (index === 1) scrollToNormalized(0.24);
      else if (index === 2) scrollToSlide(0);
    } else if (index === 2) {
      setManualSlide((s) => (s + 1) % Math.max(1, slideCount));
    }
  };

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
      </div>

      <div ref={runwayRef} className="experience-scroll-runway">
        <div className="experience-sticky-viewport">
          <div className="container experience-layout">
            <div className="timeline-col">
              {EXPERIENCES.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <div key={item.role} className="reveal-up">
                    <article
                      className={`timeline-item ${isActive ? 'is-active' : ''}`}
                      tabIndex={0}
                      onClick={() => handleCardClick(index)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleCardClick(index);
                        }
                      }}
                    >
                      <div className="timeline-meta">
                        <span className={`timeline-badge ${isActive ? '' : 'is-subtle'}`}>
                          {item.badge}
                        </span>
                        <span className="eyebrow text-muted-dark">{item.division}</span>
                        {index === 2 && isOngoingActive && (
                          <span className="ongoing-scroll-pill">
                            {inOngoingScroll ? 'Parallax Scroll' : `${slideCount} Moments`}
                          </span>
                        )}
                      </div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <p className="timeline-org">{item.org}</p>
                      <p className="timeline-desc">{item.desc}</p>
                    </article>
                  </div>
                );
              })}
            </div>

            <aside className="experience-visual-col">
              <div className="reveal-mask">
                <figure className="experience-photo-frame">
                  <div className="experience-media-stage">
                    {/* Cards 0 & 1 */}
                    {EXPERIENCES.slice(0, 2).map((item, index) => {
                      const isActive = activeIndex === index;
                      const isContain = item.imageFit === 'contain';
                      return (
                        <div
                          key={item.image + item.badge}
                          className={`experience-slide-wrap ${isActive ? 'is-active' : ''}`}
                        >
                          {isContain && (
                            <img
                              src={item.image}
                              alt=""
                              aria-hidden="true"
                              className="experience-slide-ambient"
                              loading="eager"
                              decoding="async"
                            />
                          )}
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className={`experience-slide-img ${
                              isContain ? 'is-contain-framed' : ''
                            }`}
                            style={
                              item.imagePosition
                                ? { objectPosition: item.imagePosition }
                                : undefined
                            }
                            loading="eager"
                            decoding="async"
                          />
                        </div>
                      );
                    })}

                    {/* Card 2 ("Ongoing") 6-Photo Scroll-Driven Parallax Deck */}
                    <div
                      className={`experience-parallax-deck ${isOngoingActive ? 'is-active' : ''}`}
                      aria-hidden={!isOngoingActive}
                    >
                      {ongoingSlides.map((slide, sIdx) => {
                        const delta = sIdx - activeFloat;
                        const clampedDelta = Math.max(-1.1, Math.min(1.1, delta));
                        const isVisible = Math.abs(delta) <= 1.05;

                        const outerY =
                          clampedDelta > 0 ? clampedDelta * 100 : clampedDelta * 18;
                        const outerScale = clampedDelta < 0 ? 1 + clampedDelta * 0.06 : 1;
                        const brightness = clampedDelta < 0 ? 1 + clampedDelta * 0.38 : 1;
                        const innerY =
                          clampedDelta > 0 ? -clampedDelta * 22 : clampedDelta * 10;
                        const innerScale = clampedDelta > 0 ? 1 + clampedDelta * 0.08 : 1;

                        return (
                          <div
                            key={slide.image}
                            className={`parallax-card-layer ${
                              inOngoingScroll ? 'is-scrubbing' : 'is-snapped'
                            }`}
                            style={{
                              zIndex: 10 + sIdx,
                              opacity: isVisible ? 1 : 0,
                              transform: `translate3d(0, ${outerY.toFixed(2)}%, 0) scale(${outerScale.toFixed(
                                4
                              )})`,
                              filter: `brightness(${brightness.toFixed(3)})`,
                              pointerEvents: 'none'
                            }}
                          >
                            <img
                              src={slide.image}
                              alt={slide.imageAlt}
                              className="parallax-card-img"
                              style={{
                                objectPosition: slide.imagePosition || 'center center',
                                transform: `translate3d(0, ${innerY.toFixed(
                                  2
                                )}%, 0) scale(${innerScale.toFixed(4)})`
                              }}
                              loading="eager"
                              decoding="async"
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Ongoing HUD: slide dots & scroll progress bar */}
                    {isOngoingActive && (
                      <div className="experience-ongoing-hud">
                        <div className="ongoing-hud-top">
                          <span className="ongoing-hud-counter">
                            ONGOING · 0{currentSlideIdx + 1} / 0{slideCount}
                          </span>
                          <div className="ongoing-dots" role="tablist" aria-label="Ongoing photos">
                            {ongoingSlides.map((slide, sIdx) => (
                              <button
                                key={slide.image}
                                type="button"
                                role="tab"
                                aria-selected={currentSlideIdx === sIdx}
                                aria-label={`Show Ongoing photo ${sIdx + 1}`}
                                className={`ongoing-dot ${
                                  currentSlideIdx === sIdx ? 'is-active' : ''
                                }`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedIndex(2);
                                  scrollToSlide(sIdx);
                                }}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="ongoing-progress-track" aria-hidden="true">
                          <div
                            className="ongoing-progress-fill"
                            style={{
                              transform: `scaleX(${
                                inOngoingScroll
                                  ? scrollProgress
                                  : (currentSlideIdx + 1) / Math.max(1, slideCount)
                              })`
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <figcaption>
                    <span>{activeSlide.captionTitle}</span>
                    <span>{activeSlide.captionSub}</span>
                  </figcaption>
                </figure>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
