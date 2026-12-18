import { useCallback, useEffect, useRef, useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const layerImgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const progressFillRef = useRef<HTMLDivElement | null>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollStage, setScrollStage] = useState<number | null>(null); // null above runway, 0 -> 1 -> 2 while scrolling
  const [scrollSlideIdx, setScrollSlideIdx] = useState(0);
  const [manualSlide, setManualSlide] = useState(0);

  const scrollFloatRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const lastStageRef = useRef<number | null>(null);
  const lastSlideIdxRef = useRef(0);
  const manualSlideRef = useRef(0);

  const ongoingItem = EXPERIENCES[2];
  const ongoingSlides = ongoingItem.slides ?? [];
  const slideCount = ongoingSlides.length;

  const applyDeckTransforms = useCallback(
    (floatPos: number, progressRatio: number) => {
      for (let sIdx = 0; sIdx < slideCount; sIdx++) {
        const layerEl = layerRefs.current[sIdx];
        const imgEl = layerImgRefs.current[sIdx];
        const delta = sIdx - floatPos;
        const clampedDelta = Math.max(-1.1, Math.min(1.1, delta));
        const isVisible = Math.abs(delta) <= 1.05;

        const outerY = clampedDelta > 0 ? clampedDelta * 100 : clampedDelta * 18;
        const outerScale = clampedDelta < 0 ? 1 + clampedDelta * 0.06 : 1;
        const brightness = clampedDelta < 0 ? 1 + clampedDelta * 0.38 : 1;
        const innerY = clampedDelta > 0 ? -clampedDelta * 22 : clampedDelta * 10;
        const innerScale = clampedDelta > 0 ? 1 + clampedDelta * 0.08 : 1;

        if (layerEl) {
          layerEl.style.opacity = isVisible ? '1' : '0';
          layerEl.style.transform = `translate3d(0, ${outerY.toFixed(2)}%, 0) scale(${outerScale.toFixed(4)})`;
          layerEl.style.filter =
            isVisible && clampedDelta < -0.005 ? `brightness(${brightness.toFixed(3)})` : '';
        }

        if (imgEl) {
          imgEl.style.transform = `translate3d(0, ${innerY.toFixed(2)}%, 0) scale(${innerScale.toFixed(4)})`;
        }
      }

      if (progressFillRef.current) {
        const safeRatio = Math.max(0, Math.min(1, progressRatio));
        progressFillRef.current.style.transform = `scaleX(${safeRatio.toFixed(4)})`;
      }
    },
    [slideCount]
  );

  useEffect(() => {
    manualSlideRef.current = manualSlide;
    if (lastStageRef.current !== 2) {
      applyDeckTransforms(manualSlide, (manualSlide + 1) / Math.max(1, slideCount));
    }
  }, [manualSlide, slideCount, applyDeckTransforms]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;

    const updateFromScroll = () => {
      ticking = false;
      const runway = runwayRef.current;
      if (!runway || slideCount < 2) {
        if (lastStageRef.current !== null) {
          lastStageRef.current = null;
          setScrollStage(null);
        }
        scrollFloatRef.current = 0;
        scrollProgressRef.current = 0;
        return;
      }

      const rect = runway.getBoundingClientRect();
      const stickyHeight = stickyRef.current?.offsetHeight || window.innerHeight;
      const maxTravel = runway.offsetHeight - stickyHeight;
      if (maxTravel <= 0) {
        if (lastStageRef.current !== null) {
          lastStageRef.current = null;
          setScrollStage(null);
        }
        scrollFloatRef.current = 0;
        scrollProgressRef.current = 0;
        return;
      }

      const raw = -rect.top / maxTravel;
      const clamped = Math.max(0, Math.min(1, raw));

      let nextStage: number | null = null;
      let nextFloat = manualSlideRef.current;
      let nextProgress = (manualSlideRef.current + 1) / Math.max(1, slideCount);

      if (raw <= 0) {
        nextStage = null;
        nextFloat = manualSlideRef.current;
        nextProgress = (manualSlideRef.current + 1) / Math.max(1, slideCount);
      } else if (clamped < 0.16) {
        nextStage = 0;
        nextFloat = 0;
        nextProgress = 0;
      } else if (clamped < 0.34) {
        nextStage = 1;
        nextFloat = 0;
        nextProgress = 0;
      } else {
        const norm = Math.max(0, Math.min(1, (clamped - 0.34) / 0.62));
        nextStage = 2;
        nextFloat = norm * (slideCount - 1);
        nextProgress = norm;
      }

      scrollFloatRef.current = nextFloat;
      scrollProgressRef.current = nextProgress;

      if (nextStage !== lastStageRef.current) {
        if (lastStageRef.current !== null && nextStage === null) {
          setSelectedIndex(0);
        }
        lastStageRef.current = nextStage;
        setScrollStage(nextStage);
      }

      const roundedSlide = Math.max(0, Math.min(slideCount - 1, Math.round(nextFloat)));
      if (nextStage === 2 && roundedSlide !== lastSlideIdxRef.current) {
        lastSlideIdxRef.current = roundedSlide;
        setScrollSlideIdx(roundedSlide);
      }

      applyDeckTransforms(nextFloat, nextProgress);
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
  }, [slideCount, applyDeckTransforms]);

  const activeIndex = scrollStage !== null ? scrollStage : selectedIndex;
  const isOngoingActive = activeIndex === 2 && slideCount > 0;
  const inOngoingScroll = scrollStage === 2;
  const currentSlideIdx = inOngoingScroll
    ? scrollSlideIdx
    : Math.max(0, Math.min(slideCount - 1, manualSlide));
  const activeSlide = isOngoingActive ? ongoingSlides[currentSlideIdx] : EXPERIENCES[activeIndex];

  useEffect(() => {
    if (isOngoingActive) {
      const floatPos = inOngoingScroll ? scrollFloatRef.current : manualSlideRef.current;
      const ratio = inOngoingScroll
        ? scrollProgressRef.current
        : (currentSlideIdx + 1) / Math.max(1, slideCount);
      applyDeckTransforms(floatPos, ratio);
    }
  }, [isOngoingActive, inOngoingScroll, currentSlideIdx, slideCount, applyDeckTransforms]);

  const scrollToNormalized = (clampedTarget: number) => {
    const runway = runwayRef.current;
    if (runway) {
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
      const stickyHeight = stickyRef.current?.offsetHeight || window.innerHeight;
      const maxTravel = runway.offsetHeight - stickyHeight;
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
    if (index === 0) {
      scrollToNormalized(0.04);
    } else if (index === 1) {
      scrollToNormalized(0.24);
    } else if (index === 2) {
      const nextSlide = activeIndex === 2 ? (currentSlideIdx + 1) % Math.max(1, slideCount) : 0;
      scrollToSlide(nextSlide);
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
        <div ref={stickyRef} className="experience-sticky-viewport">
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
                      <div className="timeline-details">
                        <div className="timeline-details-inner">
                          <p className="timeline-org">{item.org}</p>
                          <p className="timeline-desc">{item.desc}</p>
                        </div>
                      </div>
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
                      const slideStateClass = isActive
                        ? 'is-active'
                        : activeIndex > index
                          ? 'is-past'
                          : 'is-upcoming';
                      const isContain = item.imageFit === 'contain';
                      return (
                        <div
                          key={item.image + item.badge}
                          className={`experience-slide-wrap ${slideStateClass}`}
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
                      {ongoingSlides.map((slide, sIdx) => (
                        <div
                          key={slide.image}
                          ref={(el) => {
                            layerRefs.current[sIdx] = el;
                          }}
                          className={`parallax-card-layer ${
                            inOngoingScroll ? 'is-scrubbing' : 'is-snapped'
                          }`}
                          style={{
                            zIndex: 10 + sIdx,
                            pointerEvents: 'none'
                          }}
                        >
                          <img
                            ref={(el) => {
                              layerImgRefs.current[sIdx] = el;
                            }}
                            src={slide.image}
                            alt={slide.imageAlt}
                            className="parallax-card-img"
                            style={{
                              objectPosition: slide.imagePosition || 'center center'
                            }}
                            loading="eager"
                            decoding="async"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Ongoing HUD: slide dots & scroll progress bar */}
                    <div
                      className={`experience-ongoing-hud ${isOngoingActive ? 'is-active' : ''}`}
                      aria-hidden={!isOngoingActive}
                    >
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
                              tabIndex={isOngoingActive ? 0 : -1}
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
                          ref={progressFillRef}
                          className={`ongoing-progress-fill ${
                            inOngoingScroll ? 'is-scrubbing' : ''
                          }`}
                        />
                      </div>
                    </div>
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
