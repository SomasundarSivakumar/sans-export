import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollRevealText({
  text,
  as: Tag = 'p',
  tone = 'dark',
  className = '',
  id,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.srt-word');
      if (!words.length) return;

      const startColor = tone === 'light' ? 'rgba(240, 239, 233, 0.35)' : '#dcd9cf';
      const endColor = tone === 'light' ? '#f0efe9' : '#292929';

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          end: 'bottom 50%',
          scrub: 0.55,
        },
      });

      tl.fromTo(
        words,
        { color: startColor, opacity: 0.35 },
        {
          color: '#ffc200',
          opacity: 0.88,
          stagger: 0.035,
          duration: 0.35,
          ease: 'none',
        }
      ).to(
        words,
        {
          color: endColor,
          opacity: 1,
          stagger: 0.035,
          duration: 0.45,
          ease: 'none',
        },
        0.18
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, tone]);

  return (
    <Tag ref={containerRef} id={id} className={className}>
      {text.split(' ').map((word, index) => (
        <span key={index} className="srt-word mr-[0.26em] inline-block">
          {word}
        </span>
      ))}
    </Tag>
  );
}
