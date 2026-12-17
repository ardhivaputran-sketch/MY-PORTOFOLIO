import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const el = e.target as HTMLElement | null;
      const hidden = Boolean(el?.closest('[data-cursor-hide]'));
      setVisible(!hidden);
      const target = el?.closest<HTMLElement>('[data-cursor]');
      setLabel(!hidden && target ? target.getAttribute('data-cursor') || '' : '');
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${cx}px`;
        cursorRef.current.style.top = `${cy}px`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${visible ? 'is-visible' : ''} ${label ? 'is-expanded' : ''}`}
      aria-hidden="true"
    >
      <span className="cursor-label">{label}</span>
    </div>
  );
}
