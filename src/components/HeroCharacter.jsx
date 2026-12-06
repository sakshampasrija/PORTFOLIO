import React, { useEffect, useRef, useState } from 'react';

const POSE_FILES = [
  { key: 'left', src: '/assets/spiderman/left.png' },
  { key: 'left-center', src: '/assets/spiderman/left-center.png' },
  { key: 'center', src: '/assets/spiderman/center.png' },
  { key: 'right-center', src: '/assets/spiderman/right-center.png' },
  { key: 'right', src: '/assets/spiderman/right.png' },
];

const FALLBACK_SRC = '/assets/spiderman-hero.png';

function pickPoseIndex(x) {
  if (x < -0.6) return 0; // left
  if (x < -0.2) return 1; // left-center
  if (x <= 0.2) return 2; // center
  if (x <= 0.6) return 3; // right-center
  return 4; // right
}

export function HeroCharacter({ sectionRef }) {
  const stageRef = useRef(null);
  const glowRef = useRef(null);
  const tiltRef = useRef(null);
  const poseRefs = useRef([]);
  const [posesReady, setPosesReady] = useState(false);

  // Preload all Level B poses once; activate Level B only if all 5 succeed
  useEffect(() => {
    let cancelled = false;

    Promise.all(
      POSE_FILES.map(
        (pose) =>
          new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => reject(new Error(`Missing pose: ${pose.src}`));
            img.src = pose.src;
          })
      )
    )
      .then(() => {
        if (!cancelled) setPosesReady(true);
      })
      .catch(() => {
        if (!cancelled) setPosesReady(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Pointer-tracking lerp loop (zero React re-renders on move)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const isTouchOnly =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: none)').matches;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = null;
    let lastPoseIdx = 2;

    const strength = posesReady ? 0.5 : 1.0;

    const step = () => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.08;
      curY += dy * 0.08;

      if (tiltRef.current) {
        const rotY = (curX * 12 * strength).toFixed(3);
        const rotX = (-curY * 8 * strength).toFixed(3);
        const tx = (curX * 10 * strength).toFixed(2);
        const ty = (curY * 6 * strength).toFixed(2);
        tiltRef.current.style.transform = `perspective(900px) rotateY(${rotY}deg) rotateX(${rotX}deg) translate3d(${tx}px, ${ty}px, 0)`;
      }

      if (glowRef.current) {
        const gx = (curX * -16).toFixed(2);
        const gy = (curY * -8).toFixed(2);
        glowRef.current.style.transform = `translate(-50%, -50%) translate3d(${gx}px, ${gy}px, 0)`;
      }

      if (posesReady) {
        const nextPoseIdx = pickPoseIndex(curX);
        if (nextPoseIdx !== lastPoseIdx) {
          lastPoseIdx = nextPoseIdx;
          poseRefs.current.forEach((imgEl, idx) => {
            if (imgEl) {
              imgEl.style.opacity = idx === nextPoseIdx ? '1' : '0';
            }
          });
        }
      }

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        rafId = requestAnimationFrame(step);
      } else {
        curX = targetX;
        curY = targetY;
        rafId = null;
      }
    };

    const scheduleStep = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(step);
      }
    };

    const sectionEl = sectionRef?.current;

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch' || isTouchOnly) return;
      const anchor = stageRef.current || sectionEl;
      if (!anchor) return;

      const charRect = anchor.getBoundingClientRect();
      const hostRect = sectionEl ? sectionEl.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
      const cx = charRect.left + charRect.width / 2;
      const cy = charRect.top + charRect.height / 2;

      const spanLeft = Math.max(cx - hostRect.left, 180);
      const spanRight = Math.max(hostRect.right - cx, 180);
      const spanTop = Math.max(cy - hostRect.top, 160);
      const spanBottom = Math.max(hostRect.bottom - cy, 160);

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      targetX = Math.max(-1, Math.min(1, dx / (dx < 0 ? spanLeft : spanRight)));
      targetY = Math.max(-1, Math.min(1, dy / (dy < 0 ? spanTop : spanBottom)));
      scheduleStep();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleStep();
    };

    if (!isTouchOnly && sectionEl) {
      sectionEl.addEventListener('pointermove', handlePointerMove, { passive: true });
      sectionEl.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      if (sectionEl) {
        sectionEl.removeEventListener('pointermove', handlePointerMove);
        sectionEl.removeEventListener('pointerleave', handlePointerLeave);
      }
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [posesReady, sectionRef]);

  return (
    <div ref={stageRef} className="hero-char-col" aria-hidden="true">
      {/* Layer 1: Orange Spotlight Glow (moves opposite cursor) + Faint Ring */}
      <div ref={glowRef} className="hero-spotlight-glow" />
      <div className="hero-spotlight-ring" />

      {/* Layer 2: Entrance -> Outer Floating Loop -> Inner Tilt/Translate -> Stacked Pose / Fallback */}
      <div className="hero-char-entrance">
        <div className="hero-char-float">
          <div ref={tiltRef} className="hero-char-tilt">
            {posesReady ? (
              <div className="hero-pose-stack">
                {POSE_FILES.map((pose, idx) => (
                  <img
                    key={pose.key}
                    ref={(el) => {
                      poseRefs.current[idx] = el;
                    }}
                    src={pose.src}
                    alt=""
                    className="hero-pose-img"
                    style={{ opacity: idx === 2 ? 1 : 0 }}
                    decoding="async"
                  />
                ))}
              </div>
            ) : (
              <img
                src={FALLBACK_SRC}
                alt=""
                className="hero-char-img"
                decoding="async"
              />
            )}
          </div>
        </div>
        <div className="hero-ground-shadow" />
      </div>
    </div>
  );
}
