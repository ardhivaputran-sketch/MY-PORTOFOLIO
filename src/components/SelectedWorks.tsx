import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { WORKS, type WorkFilter, type WorkItem } from '../data/portfolioData';

const FILTERS: Array<{ value: WorkFilter; label: string }> = [
  { value: 'all', label: 'All Works' },
  { value: 'product', label: 'Product & UI/UX' },
  { value: 'design', label: 'Graphic & Brand' },
  { value: 'motion', label: 'Motion & Video' }
];

export default function SelectedWorks() {
  const [filter, setFilter] = useState<WorkFilter>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [visibleCards, setVisibleCards] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const visibleWorks = WORKS.filter((w) => filter === 'all' || w.filter === filter);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const allVisible: Record<string, boolean> = {};
      WORKS.forEach((w) => {
        allVisible[w.id] = true;
      });
      setVisibleCards(allVisible);
      return;
    }

    setVisibleCards({});

    let lastScrollY = window.scrollY;
    let ticking = false;
    let initRaf = 0;

    const evaluateCards = () => {
      ticking = false;
      const currentY = window.scrollY;
      const scrollingUp = currentY < lastScrollY - 1;
      lastScrollY = currentY;

      const vh = window.innerHeight;
      const enterLine = vh * 0.9;
      const exitLine = vh * 0.8;

      setVisibleCards((prev) => {
        let changed = false;
        const next: Record<string, boolean> = { ...prev };

        for (const work of visibleWorks) {
          const el = cardRefs.current[work.id];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const wasVisible = Boolean(prev[work.id]);

          if (!wasVisible && rect.top <= enterLine) {
            next[work.id] = true;
            changed = true;
          } else if (wasVisible && scrollingUp && rect.top > exitLine) {
            next[work.id] = false;
            changed = true;
          }
        }

        return changed ? next : prev;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluateCards);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    initRaf = window.requestAnimationFrame(evaluateCards);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (initRaf) window.cancelAnimationFrame(initRaf);
    };
  }, [filter]);

  useEffect(() => {
    if (!selectedWork) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedWork]);

  return (
    <section className="section works-section" id="works" data-theme-section="light">
      <div className="container">
        <div className="works-header reveal-up">
          <div>
            <span className="eyebrow text-lime">03 — Portfolio Archive</span>
            <h2 className="section-heading text-light">
              <span>Selected</span>
              <strong className="text-lime">Works</strong>
            </h2>
          </div>
          <p className="section-intro-right text-muted-light">
            Verified digital products, branding systems, and multimedia productions built across
            engineering and creative design.
          </p>
        </div>

        <div className="works-filters reveal-up" role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={filter === f.value}
              className={`filter-chip ${filter === f.value ? 'is-active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="works-grid">
          {visibleWorks.map((work, idx) => (
            <article
              key={work.id}
              ref={(el) => {
                cardRefs.current[work.id] = el;
              }}
              className={`work-card work-reveal ${idx === 0 && filter === 'all' ? 'is-hero-feature' : ''} ${
                visibleCards[work.id] ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${(idx % 2) * 85}ms` }}
            >
              <div
                className="work-media"
                data-parallax={idx % 2 === 0 ? '-0.025' : '0.025'}
                data-cursor="VIEW"
                onClick={() => setSelectedWork(work)}
              >
                <img src={work.image} alt={work.title} loading="lazy" />
              </div>
              <div className="work-body">
                <div className="work-meta-row">
                  <span className="eyebrow text-lime">{work.category}</span>
                  <span className="eyebrow text-muted-light">{work.year}</span>
                </div>
                <h3 className="work-title">{work.title}</h3>
                <p className="work-desc">{work.shortDesc}</p>
                <button
                  type="button"
                  className="work-action-btn"
                  onClick={() => setSelectedWork(work)}
                >
                  <span>View Project</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Case-Study Modal */}
      <div
        className={`modal-overlay ${selectedWork ? 'is-open' : ''}`}
        aria-hidden={!selectedWork}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedWork(null);
        }}
      >
        {selectedWork && (
          <div className="modal-sheet">
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close project details"
              onClick={() => setSelectedWork(null)}
            >
              <X size={18} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <div className="pm-meta">
              <span className="eyebrow text-lime">{selectedWork.category}</span>
              <span className="eyebrow text-muted-light">{selectedWork.year}</span>
            </div>
            <h3 className="pm-title" id="pm-title">
              {selectedWork.title}
            </h3>
            <div className="pm-image-wrap">
              <img src={selectedWork.image} alt={selectedWork.title} />
            </div>
            <p className="pm-desc">{selectedWork.fullDesc}</p>
            <div className="pm-tags">
              {selectedWork.tags.map((tag) => (
                <span key={tag} className="pm-tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="pm-links">
              {selectedWork.links.length > 0 ? (
                selectedWork.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial is-lime"
                  >
                    {link.label}
                  </a>
                ))
              ) : (
                <span className="eyebrow text-muted-light">
                  Local &amp; Internal Deliverable · Preview Mode
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
