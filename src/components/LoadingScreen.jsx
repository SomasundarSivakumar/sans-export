import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function LoadingScreen({ onComplete }) {
  const rootRef = useRef(null);
  const topCurtainRef = useRef(null);
  const bottomCurtainRef = useRef(null);
  const centerWrapRef = useRef(null);
  const dotRef = useRef(null);
  const routePathRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const pathEl = routePathRef.current;
      const dotEl = dotRef.current;

      // Animate dot gliding along the curved line
      if (pathEl && dotEl) {
        const len = pathEl.getTotalLength();
        const tracker = { p: 0 };
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: 'power2.inOut',
        });
        gsap.to(tracker, {
          p: 1,
          duration: 1.05,
          ease: 'power2.inOut',
          onUpdate: () => {
            const pt = pathEl.getPointAtLength(tracker.p * len);
            dotEl.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
          },
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          onComplete?.();
        },
      });

      // 1. Slanted brand bars shoot in
      tl.from('.loader-bar', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.45,
        stagger: 0.08,
        ease: 'power3.out',
      })
        // 2. Brand letters rise out of masked line
        .from(
          '.loader-char',
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.5,
            stagger: 0.03,
            ease: 'power3.out',
          },
          '-=0.25'
        )
        // 3. Subtitle fades in
        .from(
          '.loader-sub',
          {
            y: 10,
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out',
          },
          '-=0.2'
        )
        // 4. Center content fades gently before curtains split
        .to(centerWrapRef.current, {
          opacity: 0,
          scale: 0.96,
          duration: 0.35,
          delay: 0.25,
          ease: 'power2.in',
        })
        // 5. Dual split curtains part open (top up, bottom down)
        .to(topCurtainRef.current, {
          yPercent: -100,
          duration: 0.7,
          ease: 'power4.inOut',
        })
        .to(
          bottomCurtainRef.current,
          {
            yPercent: 100,
            duration: 0.7,
            ease: 'power4.inOut',
          },
          '<'
        );
    }, rootRef);

    return () => {
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, [onComplete]);

  const title = 'SANS EXPORT';

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Sans Export"
      className="pointer-events-auto fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Top & Bottom Split Curtains */}
      <div
        ref={topCurtainRef}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-[#1a1916]"
      />
      <div
        ref={bottomCurtainRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#1a1916]"
      />

      {/* Center Kinetic Brand Lockup */}
      <div
        ref={centerWrapRef}
        className="relative z-10 flex flex-col items-center px-6 text-center text-[#f0efe9]"
      >
        {/* 3 Slanted Sticks Mark */}
        <div className="mb-5 flex flex-col items-center gap-1.5" aria-hidden="true">
          <span className="loader-bar block h-1.5 w-12 -skew-x-12 rounded-full bg-[#ffc200]" />
          <span className="loader-bar block h-1.5 w-9 -skew-x-12 rounded-full bg-[#ffc200]/85" />
          <span className="loader-bar block h-1.5 w-6 -skew-x-12 rounded-full bg-[#ffc200]/70" />
        </div>

        {/* Masked Kinetic Wordmark */}
        <div className="overflow-hidden py-1">
          <p className="text-3xl font-bold tracking-[0.16em] text-[#f0efe9] sm:text-5xl">
            {title.split('').map((char, idx) => (
              <span key={idx} className="loader-char inline-block">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
        </div>

        {/* Curved Route + Moving Dot */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 44"
          overflow="visible"
          className="mt-4 h-10 w-56 sm:w-64"
        >
          <path
            ref={routePathRef}
            d="M 8 32 C 64 32, 92 10, 136 16 C 178 22, 204 8, 252 10"
            fill="none"
            stroke="#ffc200"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <g ref={dotRef}>
            <circle cx="0" cy="0" r="8" fill="rgba(255, 194, 0, 0.28)" />
            <circle cx="0" cy="0" r="4" fill="#ffc200" />
          </g>
        </svg>

        <p className="loader-sub mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#a8a69e]">
          Processed Coco Broom Sticks &middot; India &amp; Overseas
        </p>
      </div>
    </div>
  );
}
