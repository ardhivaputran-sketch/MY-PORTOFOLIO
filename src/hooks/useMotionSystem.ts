import { useEffect, useState } from 'react';

export interface ScrollState {
  progress: number;
  isScrolled: boolean;
  navTheme: 'dark' | 'light';
  activeSection: string;
}

export function useMotionSystem(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    isScrolled: false,
    navTheme: 'dark',
    activeSection: ''
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    // 1. IntersectionObserver for scroll-triggered reveals
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>('.reveal-up, .reveal-mask'));
    let io: IntersectionObserver | null = null;

    if (!prefersReduced && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io?.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // 2. rAF scroll listener for progress bar, theme switching, and multi-layer parallax
    let ticking = false;

    const updateFrame = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      const headerEl = document.getElementById('site-header');
      const probeY = (headerEl?.offsetHeight ?? 72) + 16;
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme-section]'));

      let navTheme: 'dark' | 'light' = 'dark';
      let activeSection = '';

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          navTheme = (sec.getAttribute('data-theme-section') as 'dark' | 'light') || 'dark';
          activeSection = sec.id || '';
          break;
        }
      }

      setState({
        progress,
        isScrolled: scrollY > 24,
        navTheme,
        activeSection
      });

      const parallaxNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
      if (!prefersReduced && window.innerWidth > 768) {
        const vh = window.innerHeight;
        for (const el of parallaxNodes) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) continue;
          const speed = parseFloat(el.getAttribute('data-parallax') || '0');
          const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
          const shift = Math.max(-48, Math.min(48, centerOffset * speed));
          el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      } else {
        for (const el of parallaxNodes) {
          el.style.transform = '';
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateFrame);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateFrame();

    // 3. Magnetic hover micro-interaction on desktop
    const cleanups: Array<() => void> = [];
    if (!prefersReduced && !isTouchDevice) {
      const magnetics = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'));
      magnetics.forEach((el) => {
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const y = (e.clientY - (r.top + r.height / 2)) * 0.16;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        };
        const onLeave = () => {
          el.style.transform = '';
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return state;
}
