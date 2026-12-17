import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';

export default function Gallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [visibleTiles, setVisibleTiles] = useState<boolean[]>(() =>
    GALLERY_ITEMS.map(() => false)
  );
  const tileRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleTiles(GALLERY_ITEMS.map(() => true));
      return;
    }

    let lastScrollY = window.scrollY;
    let ticking = false;

    const evaluateTiles = () => {
      ticking = false;
      const currentY = window.scrollY;
      const scrollingUp = currentY < lastScrollY - 1;
      lastScrollY = currentY;

      const vh = window.innerHeight;
      const enterLine = vh * 0.88;
      const exitLine = vh * 0.76;

      setVisibleTiles((prev) => {
        let changed = false;
        const next = prev.map((wasVisible, idx) => {
          const el = tileRefs.current[idx];
          if (!el) return wasVisible;
          const rect = el.getBoundingClientRect();

          // Float up and stay when entering or already scrolled past top
          if (!wasVisible && rect.top <= enterLine) {
            changed = true;
            return true;
          }
          // Drop down & fade out when scrolling from bottom to top as tile exits downward
          if (wasVisible && scrollingUp && rect.top > exitLine) {
            changed = true;
            return false;
          }
          return wasVisible;
        });
        return changed ? next : prev;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluateTiles);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    evaluateTiles();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') {
        setActiveIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIdx((i) =>
          i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIdx]);

  const currentItem = activeIdx !== null ? GALLERY_ITEMS[activeIdx] : null;

  return (
    <section className="section gallery-section" id="gallery" data-theme-section="light">
      <div className="container">
        <div className="gallery-header reveal-up">
          <div>
            <span className="eyebrow text-lime">05 — Visual Archive</span>
            <h2 className="section-heading text-light">
              <span>Creative</span>
              <strong className="text-lime">Gallery</strong>
            </h2>
          </div>
          <p className="section-intro-right text-muted-light">
            Selected frames exploring studio light, editorial typography, product compositions, and
            architectural space. Click any frame to inspect.
          </p>
        </div>

        <div className="gallery-asymmetric">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.shortCaption}
              ref={(el) => {
                tileRefs.current[idx] = el;
              }}
              className={`gallery-reveal ${item.tileClass} ${
                visibleTiles[idx] ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${(idx % 3) * 85}ms` }}
            >
              <button
                type="button"
                className="gallery-tile"
                data-parallax={item.parallax}
                data-cursor="VIEW"
                aria-label={`Inspect ${item.fullCaption}`}
                onClick={() => setActiveIdx(idx)}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span className="gallery-caption">{item.shortCaption}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Lightbox Modal */}
      <div
        className={`modal-overlay ${currentItem ? 'is-open' : ''}`}
        aria-hidden={!currentItem}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lb-caption"
        onClick={(e) => {
          if (e.target === e.currentTarget) setActiveIdx(null);
        }}
      >
        {currentItem && (
          <div className="modal-sheet modal-lightbox">
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close gallery preview"
              onClick={() => setActiveIdx(null)}
            >
              <X size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <div className="lb-media">
              <img src={currentItem.src} alt={currentItem.alt} />
            </div>
            <div className="lb-footer">
              <p id="lb-caption">{currentItem.fullCaption}</p>
              <div className="lb-controls">
                <button
                  type="button"
                  className="btn-editorial is-outline-light"
                  onClick={() =>
                    setActiveIdx((i) =>
                      i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="btn-editorial is-lime"
                  onClick={() =>
                    setActiveIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length))
                  }
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
