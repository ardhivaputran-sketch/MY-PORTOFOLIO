import { useEffect, useRef, useState } from 'react';

interface BlobPoint {
  x: number;
  y: number;
}

const BLOB_SEGMENTS = 28;

/**
 * Builds an SVG quadratic-spline path string for an organic, velocity-reactive blob.
 */
function buildOrganicBlobPath(
  cx: number,
  cy: number,
  radius: number,
  time: number,
  vx: number,
  vy: number,
  seed: number
): string {
  if (radius <= 0.5) return '';

  const speed = Math.min(Math.hypot(vx, vy), 48);
  const pts: BlobPoint[] = new Array(BLOB_SEGMENTS);

  for (let i = 0; i < BLOB_SEGMENTS; i++) {
    const angle = (i / BLOB_SEGMENTS) * Math.PI * 2;
    const wobble =
      0.068 * Math.sin(angle * 3 + time * 2.1 + seed) +
      0.044 * Math.cos(angle * 5 - time * 1.6 + seed * 1.4) +
      0.028 * Math.sin(angle * 2 + time * 3.2);

    const dirX = Math.cos(angle);
    const dirY = Math.sin(angle);
    const stretch =
      speed > 0.6 ? ((dirX * vx + dirY * vy) / speed) * Math.min(speed * 0.0055, 0.22) : 0;

    const r = Math.max(0.5, radius * (1 + wobble + stretch));
    pts[i] = {
      x: cx + dirX * r,
      y: cy + dirY * r
    };
  }

  const last = pts[BLOB_SEGMENTS - 1];
  const first = pts[0];
  let d = `M ${((last.x + first.x) * 0.5).toFixed(2)} ${((last.y + first.y) * 0.5).toFixed(2)}`;

  for (let i = 0; i < BLOB_SEGMENTS; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % BLOB_SEGMENTS];
    const midX = (curr.x + next.x) * 0.5;
    const midY = (curr.y + next.y) * 0.5;
    d += ` Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }

  return d + ' Z';
}

export default function HeroPortrait() {
  const frameRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);
  const skullImgRef = useRef<HTMLImageElement>(null);
  const clipPathRef = useRef<SVGPathElement>(null);
  const glowStrokeRef = useRef<SVGPathElement>(null);
  const coreStrokeRef = useRef<SVGPathElement>(null);
  const reticleRef = useRef<SVGGElement>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [isLensActive, setIsLensActive] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const hoveringRef = useRef(false);
  const lensRef = useRef(false);
  const lockedRef = useRef(false);
  const isTouchingRef = useRef(false);
  const lastPointerTypeRef = useRef('mouse');
  const touchMovedRef = useRef(false);
  const kickLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    lockedRef.current = isLocked;
    kickLoopRef.current();
  }, [isLocked]);

  useEffect(() => {
    lensRef.current = isLensActive;
    kickLoopRef.current();
  }, [isLensActive]);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchMq = window.matchMedia('(hover: none), (pointer: coarse)');

    setReducedMotion(motionMq.matches);
    setIsTouchDevice(touchMq.matches);

    if (motionMq.matches) return;

    const stage = stageRef.current;
    if (!stage) return;

    let width = stage.clientWidth;
    let height = stage.clientHeight;

    const syncStageSize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
    };

    syncStageSize();

    // Pointer and spring physics state
    let px = width * 0.5;
    let py = height * 0.34;
    let cx = px;
    let cy = py;
    let prevCx = cx;
    let prevCy = cy;
    let radius = 0;

    // Normalized depth/tilt state (-1 .. 1)
    let targetNx = 0;
    let targetNy = 0;
    let nx = 0;
    let ny = 0;
    let hoverMix = 0;

    // Trailing liquid wake positions
    const wake: BlobPoint[] = [
      { x: cx, y: cy },
      { x: cx, y: cy },
      { x: cx, y: cy }
    ];

    let rafId = 0;
    let active = false;
    let inView = true;
    const startTime = performance.now();

    const clearRevealGraphics = () => {
      if (skullImgRef.current) skullImgRef.current.style.visibility = 'hidden';
      clipPathRef.current?.setAttribute('d', '');
      glowStrokeRef.current?.setAttribute('d', '');
      coreStrokeRef.current?.setAttribute('d', '');
      reticleRef.current?.setAttribute('opacity', '0');
    };

    const drawFrame = (now: number) => {
      if (!inView) {
        active = false;
        rafId = 0;
        return;
      }

      const time = (now - startTime) * 0.001;
      const isHover = hoveringRef.current;
      const isLock = lockedRef.current;
      const isLens = lensRef.current && !isLock;
      const isSpotlight = isHover || isLens;

      if (isLens && !isTouchingRef.current && width > 0 && height > 0) {
        px = width * 0.5 + Math.sin(time * 1.15) * width * 0.21;
        py = height * 0.36 + Math.sin(time * 0.85 + 0.7) * height * 0.15;
        targetNx = (px / width - 0.5) * 2;
        targetNy = (py / height - 0.5) * 2;
      }

      const diag = Math.hypot(width, height);
      const baseSpotRadius = Math.min(width, height) * 0.27;
      const targetRadius = isLock ? diag * 1.15 : isSpotlight ? baseSpotRadius : 0;

      // Smooth spring interpolation
      const posEase = isSpotlight ? 0.19 : 0.12;
      cx += (px - cx) * posEase;
      cy += (py - cy) * posEase;

      const vx = cx - prevCx;
      const vy = cy - prevCy;
      prevCx = cx;
      prevCy = cy;

      const speedBoost = isSpotlight && !isLock ? Math.min(Math.hypot(vx, vy) * 1.3, 28) : 0;
      const radEase = isLock ? 0.11 : isSpotlight ? 0.16 : 0.14;
      radius += (targetRadius + speedBoost - radius) * radEase;

      // Update trailing liquid droplets
      wake[0].x += (cx - wake[0].x) * 0.26;
      wake[0].y += (cy - wake[0].y) * 0.26;
      for (let i = 1; i < wake.length; i++) {
        wake[i].x += (wake[i - 1].x - wake[i].x) * 0.24;
        wake[i].y += (wake[i - 1].y - wake[i].y) * 0.24;
      }

      // Depth & 3D perspective tilt interpolation
      const goalNx = isSpotlight ? targetNx : 0;
      const goalNy = isSpotlight ? targetNy : 0;
      nx += (goalNx - nx) * 0.12;
      ny += (goalNy - ny) * 0.12;
      hoverMix += ((isSpotlight ? 1 : 0) - hoverMix) * 0.12;

      if (frameRef.current) {
        frameRef.current.style.transform = `perspective(1100px) rotateX(${(-ny * 2.4).toFixed(
          3
        )}deg) rotateY(${(nx * 2.4).toFixed(3)}deg)`;
      }
      if (backdropRef.current) {
        const bx = -nx * 9;
        const by = -ny * 9;
        const bScale = 1.04 + hoverMix * 0.015;
        backdropRef.current.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(
          2
        )}px, 0) scale(${bScale.toFixed(4)})`;
      }
      if (subjectRef.current) {
        const sx = nx * 4.5;
        const sy = ny * 4.5;
        const sScale = 1 + hoverMix * 0.022;
        subjectRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(
          2
        )}px, 0) scale(${sScale.toFixed(4)})`;
      }

      if (radius > 0.6) {
        const mainPath = buildOrganicBlobPath(cx, cy, radius, time, vx, vy, 0);
        let clipD = mainPath;

        if (!isLock && radius < diag * 0.7) {
          const speed = Math.hypot(vx, vy);
          if (speed > 0.4) {
            clipD +=
              ' ' +
              buildOrganicBlobPath(wake[1].x, wake[1].y, radius * 0.38, time, vx, vy, 2.1) +
              ' ' +
              buildOrganicBlobPath(wake[2].x, wake[2].y, radius * 0.21, time, vx, vy, 4.3);
          }
        }

        if (skullImgRef.current) skullImgRef.current.style.visibility = 'visible';
        clipPathRef.current?.setAttribute('d', clipD);

        if (!isLock && radius < diag * 0.85) {
          glowStrokeRef.current?.setAttribute('d', mainPath);
          coreStrokeRef.current?.setAttribute('d', mainPath);
        } else {
          glowStrokeRef.current?.setAttribute('d', '');
          coreStrokeRef.current?.setAttribute('d', '');
        }
      } else {
        clearRevealGraphics();
      }

      if (reticleRef.current) {
        if (isSpotlight && hoverMix > 0.05) {
          reticleRef.current.setAttribute('opacity', hoverMix.toFixed(3));
          reticleRef.current.setAttribute(
            'transform',
            `translate(${px.toFixed(2)}, ${py.toFixed(2)})`
          );
        } else {
          reticleRef.current.setAttribute('opacity', '0');
        }
      }

      const settledToIdle =
        !isSpotlight &&
        !isLock &&
        radius < 0.5 &&
        Math.abs(nx) < 0.005 &&
        Math.abs(ny) < 0.005 &&
        hoverMix < 0.01;

      const settledToLock =
        !isSpotlight &&
        isLock &&
        Math.abs(targetRadius - radius) < 1 &&
        Math.abs(nx) < 0.005 &&
        Math.abs(ny) < 0.005 &&
        hoverMix < 0.01;

      if (settledToIdle || settledToLock) {
        active = false;
        rafId = 0;
        if (frameRef.current) frameRef.current.style.transform = '';
        if (backdropRef.current) backdropRef.current.style.transform = '';
        if (subjectRef.current) subjectRef.current.style.transform = '';
        if (settledToIdle) {
          clearRevealGraphics();
        }
        return;
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (!active && inView) {
        active = true;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    kickLoopRef.current = startLoop;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      px = Math.max(0, Math.min(rect.width, clientX - rect.left));
      py = Math.max(0, Math.min(rect.height, clientY - rect.top));
      targetNx = (px / Math.max(rect.width, 1) - 0.5) * 2;
      targetNy = (py / Math.max(rect.height, 1) - 0.5) * 2;
    };

    let touchStartX = 0;
    let touchStartY = 0;

    const activateSpotlightAt = (clientX: number, clientY: number) => {
      updatePointer(clientX, clientY);
      if (radius < 1 && !lockedRef.current && !lensRef.current) {
        cx = px;
        cy = py;
        prevCx = px;
        prevCy = py;
        wake.forEach((w) => {
          w.x = px;
          w.y = py;
        });
      }
      hoveringRef.current = true;
      setIsHovering(true);
      startLoop();
    };

    const onPointerEnter = (e: PointerEvent) => {
      lastPointerTypeRef.current = e.pointerType;
      if (e.pointerType === 'touch') return;
      activateSpotlightAt(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      lastPointerTypeRef.current = e.pointerType;
      if (e.pointerType !== 'touch') return;
      touchStartX = e.clientX;
      touchStartY = e.clientY;
      touchMovedRef.current = false;
      isTouchingRef.current = true;
      activateSpotlightAt(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      lastPointerTypeRef.current = e.pointerType;
      if (e.pointerType === 'touch') {
        if (!isTouchingRef.current) return;
        if (Math.hypot(e.clientX - touchStartX, e.clientY - touchStartY) > 10) {
          touchMovedRef.current = true;
        }
        updatePointer(e.clientX, e.clientY);
        startLoop();
        return;
      }
      updatePointer(e.clientX, e.clientY);
      if (!hoveringRef.current) {
        hoveringRef.current = true;
        setIsHovering(true);
      }
      startLoop();
    };

    const onPointerLeave = () => {
      hoveringRef.current = false;
      setIsHovering(false);
      startLoop();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      isTouchingRef.current = false;
      onPointerLeave();
    };

    const onPointerCancel = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      isTouchingRef.current = false;
      touchMovedRef.current = true;
      onPointerLeave();
    };

    const ro = new ResizeObserver(() => {
      syncStageSize();
      if (hoveringRef.current || lensRef.current || lockedRef.current) {
        startLoop();
      }
    });
    ro.observe(stage);

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          inView = entry.isIntersecting;
          if (inView && (hoveringRef.current || lensRef.current || lockedRef.current)) {
            startLoop();
          }
        },
        { threshold: 0.01 }
      );
      io.observe(stage);
    }

    stage.addEventListener('pointerenter', onPointerEnter);
    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerCancel);

    if (lockedRef.current || lensRef.current) {
      startLoop();
    }

    return () => {
      ro.disconnect();
      io?.disconnect();
      stage.removeEventListener('pointerenter', onPointerEnter);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerCancel);
      if (rafId) window.cancelAnimationFrame(rafId);
      kickLoopRef.current = () => {};
    };
  }, []);

  const handleToggleLock = () => {
    setIsLensActive(false);
    setIsLocked((prev) => !prev);
  };

  const handleStageClick = () => {
    if (lastPointerTypeRef.current === 'touch') {
      if (touchMovedRef.current) {
        touchMovedRef.current = false;
        return;
      }
      if (!isLensActive && !isLocked) {
        setIsLensActive(true);
        return;
      }
      if (isLensActive) {
        setIsLensActive(false);
        setIsLocked(true);
        return;
      }
      setIsLocked(false);
      return;
    }
    handleToggleLock();
  };

  const hintText = isLocked
    ? isTouchDevice
      ? 'Alter Ego · Tap to Reset'
      : 'Alter Ego · Click to Reset'
    : isLensActive
      ? 'X-Ray Lens · Drag or Tap to Lock'
      : isHovering
        ? isTouchDevice
          ? 'X-Ray Active'
          : 'X-Ray Active · Click to Lock'
        : isTouchDevice
          ? 'Tap to X-Ray'
          : 'Hover to Reveal';

  return (
    <figure ref={frameRef} className="hero-artwork-frame">
      <div
        ref={stageRef}
        className={`hero-portrait-stage ${isHovering ? 'is-hovering' : ''} ${
          isLensActive ? 'is-lens' : ''
        } ${isLocked ? 'is-locked' : ''} ${reducedMotion ? 'is-reduced' : ''}`}
        data-cursor-hide="true"
        role="button"
        tabIndex={0}
        aria-pressed={isLocked || isLensActive}
        aria-label="Interactive portrait of Ardhiva Dwi Putra Narendra. Hover, drag, or tap to reveal animated monochrome skull alter-ego."
        onClick={handleStageClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggleLock();
          }
        }}
      >
        {/* Layer 0: Editorial studio backdrop with crisp layered circles & lime cutouts */}
        <div ref={backdropRef} className="hero-portrait-backdrop" aria-hidden="true">
          <svg
            className="portrait-backdrop-grid"
            viewBox="0 0 400 500"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="portraitCreamGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5f5ed" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#e3e2d7" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="portraitLimeSharp" x1="0.85" y1="0.1" x2="0.15" y2="0.9">
                <stop offset="0%" stopColor="#d2ff00" stopOpacity="0.86" />
                <stop offset="65%" stopColor="#dcff4d" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#ebf7a6" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="portraitLimeSweeping" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
                <stop offset="0%" stopColor="#d5ff1a" stopOpacity="0.78" />
                <stop offset="70%" stopColor="#e2fa7a" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#eff4cb" stopOpacity="0.12" />
              </linearGradient>
            </defs>

            <circle
              cx="92"
              cy="128"
              r="166"
              fill="url(#portraitCreamGlass)"
              stroke="rgba(31, 35, 25, 0.08)"
              strokeWidth="1"
            />
            <circle cx="66" cy="462" r="192" fill="url(#portraitLimeSweeping)" />
            <circle cx="308" cy="285" r="136" fill="url(#portraitLimeSharp)" />
            <circle cx="176" cy="252" r="168" stroke="rgba(31, 35, 25, 0.09)" strokeWidth="1" />
            <circle cx="315" cy="148" r="120" stroke="rgba(31, 35, 25, 0.06)" strokeWidth="0.9" />
          </svg>
        </div>

        {/* Layer 1 & 2: Locked foreground subject wrapper so color portrait and animated skull play in sync */}
        <div ref={subjectRef} className="hero-portrait-subject">
          <img
            src="/assets/images/hero-portrait-color.webp"
            alt="Portrait of Ardhiva Dwi Putra Narendra wearing a white button-down shirt"
            className="hero-portrait-color"
            loading="eager"
            decoding="sync"
            draggable={false}
          />

          {reducedMotion ? (
            <img
              src="/assets/images/hero-portrait-skull.webp"
              alt=""
              className="hero-portrait-skull-reduced"
              aria-hidden="true"
              draggable={false}
            />
          ) : (
            <>
              <img
                ref={skullImgRef}
                src="/assets/images/hero-portrait-skull.webp"
                alt=""
                className="hero-portrait-skull-live"
                style={{ clipPath: 'url(#hero-blob-clip)', visibility: 'hidden' }}
                loading="eager"
                decoding="async"
                aria-hidden="true"
                draggable={false}
              />
              <svg className="hero-portrait-svg-overlay" aria-hidden="true">
                <defs>
                  <clipPath id="hero-blob-clip" clipPathUnits="userSpaceOnUse">
                    <path ref={clipPathRef} d="" />
                  </clipPath>
                </defs>
                <path ref={glowStrokeRef} className="blob-glow-stroke" d="" />
                <path ref={coreStrokeRef} className="blob-core-stroke" d="" />
                <g ref={reticleRef} className="portrait-reticle" opacity="0">
                  <circle cx="0" cy="0" r="16" />
                  <line x1="-20" y1="0" x2="-14" y2="0" />
                  <line x1="14" y1="0" x2="20" y2="0" />
                  <line x1="0" y1="-20" x2="0" y2="-14" />
                  <line x1="0" y1="14" x2="0" y2="20" />
                  <circle cx="0" cy="0" r="1.8" className="reticle-dot" />
                </g>
              </svg>
            </>
          )}
        </div>

        <span className="hero-portrait-hint" aria-hidden="true">
          <span className="hint-dot" />
          <span>{hintText}</span>
        </span>
      </div>

      <figcaption className="hero-art-caption">
        <span>01 / Visual Direction</span>
        <span className="caption-year">2026</span>
      </figcaption>
    </figure>
  );
}
