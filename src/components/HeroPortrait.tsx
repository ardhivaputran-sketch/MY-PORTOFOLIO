import { useEffect, useRef, useState } from 'react';

interface BlobPoint {
  x: number;
  y: number;
}

const BLOB_SEGMENTS = 28;

/**
 * Traces a smooth closed quadratic spline forming an organic, velocity-reactive blob.
 */
function traceOrganicBlob(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  time: number,
  vx: number,
  vy: number,
  seed: number,
  closeSubpath = true
) {
  if (radius <= 0.5) return;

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
  ctx.moveTo((last.x + first.x) * 0.5, (last.y + first.y) * 0.5);

  for (let i = 0; i < BLOB_SEGMENTS; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % BLOB_SEGMENTS];
    const midX = (curr.x + next.x) * 0.5;
    const midY = (curr.y + next.y) * 0.5;
    ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
  }

  if (closeSubpath) {
    ctx.closePath();
  }
}

export default function HeroPortrait() {
  const frameRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const hoveringRef = useRef(false);
  const lockedRef = useRef(false);
  const kickLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    lockedRef.current = isLocked;
    kickLoopRef.current();
  }, [isLocked]);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchMq = window.matchMedia('(hover: none), (pointer: coarse)');

    setReducedMotion(motionMq.matches);
    setIsTouchDevice(touchMq.matches);

    if (motionMq.matches) return;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const skullImg = new Image();
    skullImg.src = '/assets/images/hero-portrait-skull.webp';

    let width = stage.clientWidth;
    let height = stage.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    };

    syncCanvasSize();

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
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const time = (now - startTime) * 0.001;
      const isHover = hoveringRef.current;
      const isLock = lockedRef.current;

      // Determine target blob radius
      const diag = Math.hypot(width, height);
      const baseSpotRadius = Math.min(width, height) * 0.27;
      const targetRadius = isLock ? diag * 1.15 : isHover ? baseSpotRadius : 0;

      // Smooth spring interpolation
      const posEase = isHover ? 0.19 : 0.12;
      cx += (px - cx) * posEase;
      cy += (py - cy) * posEase;

      const vx = cx - prevCx;
      const vy = cy - prevCy;
      prevCx = cx;
      prevCy = cy;

      const speedBoost = isHover && !isLock ? Math.min(Math.hypot(vx, vy) * 1.3, 28) : 0;
      const radEase = isLock ? 0.11 : isHover ? 0.16 : 0.14;
      radius += (targetRadius + speedBoost - radius) * radEase;

      // Update trailing liquid droplets
      wake[0].x += (cx - wake[0].x) * 0.26;
      wake[0].y += (cy - wake[0].y) * 0.26;
      for (let i = 1; i < wake.length; i++) {
        wake[i].x += (wake[i - 1].x - wake[i].x) * 0.24;
        wake[i].y += (wake[i - 1].y - wake[i].y) * 0.24;
      }

      // Depth & 3D perspective tilt interpolation
      const goalNx = isHover ? targetNx : 0;
      const goalNy = isHover ? targetNy : 0;
      nx += (goalNx - nx) * 0.12;
      ny += (goalNy - ny) * 0.12;
      hoverMix += ((isHover ? 1 : 0) - hoverMix) * 0.12;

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

      // Clear & render canvas
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const canDrawSkull = skullImg.complete && skullImg.naturalWidth > 0 && radius > 0.6;
      if (canDrawSkull) {
        // Compute exact object-fit: cover; object-position: 50% 15% geometry
        const imgScale = Math.max(width / skullImg.naturalWidth, height / skullImg.naturalHeight);
        const dw = skullImg.naturalWidth * imgScale;
        const dh = skullImg.naturalHeight * imgScale;
        const dx = (width - dw) * 0.5;
        const dy = (height - dh) * 0.15;

        ctx.save();
        ctx.beginPath();
        traceOrganicBlob(ctx, cx, cy, radius, time, vx, vy, 0);

        if (!isLock && radius < diag * 0.7) {
          const speed = Math.hypot(vx, vy);
          if (speed > 0.4) {
            traceOrganicBlob(ctx, wake[1].x, wake[1].y, radius * 0.38, time, vx, vy, 2.1);
            traceOrganicBlob(ctx, wake[2].x, wake[2].y, radius * 0.21, time, vx, vy, 4.3);
          }
        }

        ctx.clip();
        ctx.drawImage(skullImg, dx, dy, dw, dh);
        ctx.restore();

        // Subtle electric-lime contour along the organic reveal edge
        if (!isLock && radius < diag * 0.85) {
          ctx.save();
          ctx.beginPath();
          traceOrganicBlob(ctx, cx, cy, radius, time, vx, vy, 0);
          ctx.strokeStyle = 'rgba(210, 255, 0, 0.32)';
          ctx.lineWidth = 4.5;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(210, 255, 0, 0.9)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Draw hollow precision optical reticle at direct pointer position (never blocks skull)
      if (isHover && !touchMq.matches && hoverMix > 0.05) {
        ctx.save();
        ctx.globalAlpha = hoverMix;
        const retR = 16;

        ctx.beginPath();
        ctx.arc(px, py, retR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(210, 255, 0, 0.78)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Crosshair ticks outside ring
        ctx.beginPath();
        const tIn = retR - 2;
        const tOut = retR + 4;
        ctx.moveTo(px - tOut, py);
        ctx.lineTo(px - tIn, py);
        ctx.moveTo(px + tIn, py);
        ctx.lineTo(px + tOut, py);
        ctx.moveTo(px, py - tOut);
        ctx.lineTo(px, py - tIn);
        ctx.moveTo(px, py + tIn);
        ctx.lineTo(px, py + tOut);
        ctx.stroke();

        // Center pinpoint dot
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = '#d2ff00';
        ctx.fill();
        ctx.restore();
      }

      // Keep running while active or settling back to rest
      const settledToIdle =
        !isHover &&
        !isLock &&
        radius < 0.5 &&
        Math.abs(nx) < 0.005 &&
        Math.abs(ny) < 0.005 &&
        hoverMix < 0.01;

      const settledToLock =
        !isHover &&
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
          ctx.clearRect(0, 0, width, height);
        }
        return;
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (!active) {
        active = true;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    kickLoopRef.current = startLoop;

    skullImg.onload = () => {
      if (hoveringRef.current || lockedRef.current) {
        startLoop();
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      px = Math.max(0, Math.min(rect.width, clientX - rect.left));
      py = Math.max(0, Math.min(rect.height, clientY - rect.top));
      targetNx = (px / Math.max(rect.width, 1) - 0.5) * 2;
      targetNy = (py / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updatePointer(e.clientX, e.clientY);
      if (radius < 1 && !lockedRef.current) {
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

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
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

    const ro = new ResizeObserver(() => {
      syncCanvasSize();
      if (hoveringRef.current || lockedRef.current) {
        startLoop();
      }
    });
    ro.observe(stage);

    stage.addEventListener('pointerenter', onPointerEnter);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);

    if (lockedRef.current) {
      startLoop();
    }

    return () => {
      ro.disconnect();
      stage.removeEventListener('pointerenter', onPointerEnter);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      kickLoopRef.current = () => {};
    };
  }, []);

  const handleToggleLock = () => {
    setIsLocked((prev) => !prev);
  };

  const hintText = isLocked
    ? 'Alter Ego · Click to Reset'
    : isHovering
      ? 'X-Ray Active · Click to Lock'
      : isTouchDevice
        ? 'Tap to Reveal'
        : 'Hover to Reveal';

  return (
    <figure ref={frameRef} className="hero-artwork-frame">
      <div
        ref={stageRef}
        className={`hero-portrait-stage ${isHovering ? 'is-hovering' : ''} ${
          isLocked ? 'is-locked' : ''
        } ${reducedMotion ? 'is-reduced' : ''}`}
        data-cursor-hide="true"
        role="button"
        tabIndex={0}
        aria-pressed={isLocked}
        aria-label="Interactive portrait of Ardhiva Dwi Putra Narendra. Hover or click to reveal monochrome skull alter-ego."
        onClick={handleToggleLock}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggleLock();
          }
        }}
      >
        {/* Layer 0: Editorial studio backdrop with soft lime circles & subtle geometry */}
        <div ref={backdropRef} className="hero-portrait-backdrop" aria-hidden="true">
          <svg
            className="portrait-backdrop-grid"
            viewBox="0 0 400 500"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="portraitLimeRight" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#d2ff00" stopOpacity="0.65" />
                <stop offset="68%" stopColor="#d2ff00" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#d2ff00" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="portraitLimeLeft" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#d2ff00" stopOpacity="0.54" />
                <stop offset="72%" stopColor="#d2ff00" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#d2ff00" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="315" cy="315" r="145" fill="url(#portraitLimeRight)" />
            <circle cx="70" cy="425" r="118" fill="url(#portraitLimeLeft)" />
            <circle cx="192" cy="215" r="144" stroke="rgba(31, 35, 25, 0.11)" strokeWidth="1" />
            <circle cx="292" cy="145" r="118" stroke="rgba(31, 35, 25, 0.08)" strokeWidth="0.9" />
          </svg>
        </div>

        {/* Layer 1 & 2: Locked foreground subject wrapper so color portrait and skull mask move together */}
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
            <canvas ref={canvasRef} className="hero-portrait-canvas" aria-hidden="true" />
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
