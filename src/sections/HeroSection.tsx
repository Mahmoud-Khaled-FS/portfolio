import { useEffect, useRef, useCallback, useState } from 'react';
import { useHeroCanvas } from '@/hooks/useHeroCanvas';
import portfolio from '@/content/portfolio.json';
import gsap from 'gsap';

function GlitchLine({ text, baseDelay }: { text: string; baseDelay: number }) {
  const elRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<number[]>([]);
  const hasAnimatedRef = useRef(false);
  const [subtitleReady, setSubtitleReady] = useState(false);

  const animate = useCallback(() => {
    const el = elRef.current;
    if (!el || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const chars = text.split('');
    el.innerHTML = '';

    chars.forEach((char, i) => {
      const span = document.createElement('span');
      span.innerHTML = char === ' ' ? '&nbsp;' : char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(8px)';
      span.style.transition = 'opacity 0.1s ease, transform 0.1s ease';
      span.style.whiteSpace = 'pre';
      span.style.setProperty('--char-index', String(i));
      span.style.setProperty('--random-delay', `${Math.random() * 3}s`);
      el.appendChild(span);

      const tid = window.setTimeout(() => {
        span.style.opacity = '1';
        span.style.transform = 'translateY(0)';
      }, baseDelay + i * 50);
      timeoutsRef.current.push(tid);
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalEntrance = baseDelay + chars.length * 50 + 200;

    const glitchTid = window.setTimeout(() => {
      if (!prefersReducedMotion) {
        Array.from(el.children).forEach((child) => {
          (child as HTMLElement).classList.add('char-glitch');
        });
      }
      setSubtitleReady(true);
    }, totalEntrance);
    timeoutsRef.current.push(glitchTid);
  }, [text, baseDelay]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elRef.current) {
      observer.observe(elRef.current);
    }

    return () => {
      observer.disconnect();
      timeoutsRef.current.forEach((tid) => clearTimeout(tid));
      timeoutsRef.current = [];
    };
  }, [animate]);

  return { elRef, subtitleReady };
}

export function HeroSection() {
  const canvasRef = useHeroCanvas();
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const { eyebrow, lines, subtitle, cta, command, status, metrics, signals, scrollHint } = portfolio.hero;

  const line1 = GlitchLine({ text: lines[0], baseDelay: 0 });
  const line2 = GlitchLine({ text: lines[1], baseDelay: 300 });
  const line3 = GlitchLine({ text: lines[2], baseDelay: 600 });

  const allReady = line1.subtitleReady && line2.subtitleReady && line3.subtitleReady;

  useEffect(() => {
    if (!allReady) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      if (subtitleRef.current) {
        subtitleRef.current.style.opacity = '1';
        subtitleRef.current.style.transform = 'translateY(0)';
      }
      if (ctaRef.current) {
        ctaRef.current.style.opacity = '1';
        ctaRef.current.style.transform = 'translateY(0)';
      }
      return;
    }

    const tl = gsap.timeline();
    tl.to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
    });
    tl.to(
      ctaRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
      },
      '-=0.6'
    );

    return () => {
      tl.kill();
    };
  }, [allReady]);

  const handleWorkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector(cta.href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollHintClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector(scrollHint.target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        role="presentation"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex h-full items-end px-6 md:px-12 pb-[12vh]"
        style={{ paddingBottom: '12vh' }}
      >
        <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <div className="min-w-0">
            <p className="font-mono text-base tracking-[0.12em] uppercase text-amber-grey opacity-80 mb-4">
              {eyebrow}
            </p>

            <h1 className="font-pixel text-[13vw] sm:text-[11vw] md:text-[9vw] uppercase leading-[1.02] tracking-[0.05em] text-parchment">
              <div ref={line1.elRef}>{lines[0]}</div>
              <div ref={line2.elRef}>{lines[1]}</div>
              <div ref={line3.elRef}>{lines[2]}</div>
            </h1>

            <p
              ref={subtitleRef}
              className="font-body text-lg md:text-xl text-amber-grey max-w-[640px] mt-6 leading-relaxed"
              style={{ opacity: 0, transform: 'translateY(10px)' }}
            >
              {subtitle}
            </p>

            <div
              ref={ctaRef}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ opacity: 0, transform: 'translateY(10px)' }}
            >
              <a
                href={cta.href}
                onClick={handleWorkClick}
                className="inline-block font-body text-base uppercase tracking-[0.08em] text-amber border-b-2 border-amber pb-1 hover:bg-amber/[0.12] transition-all duration-300 px-1"
              >
                {cta.label}
              </a>

              <a
                href={scrollHint.target}
                onClick={handleScrollHintClick}
                className="font-mono text-sm uppercase tracking-[0.12em] text-amber-grey hover:text-parchment transition-colors duration-300"
              >
                {scrollHint.label}
              </a>
            </div>
          </div>

          <aside className="border border-amber/20 bg-charcoal/70 backdrop-blur-sm p-5 lg:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-amber/15 pb-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-amber">
                {status}
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-amber shadow-[0_0_12px_rgba(253,146,0,0.9)]" />
            </div>

            <div className="mt-4 border border-amber/15 bg-charcoal-dark/80 p-4">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-amber-grey">
                terminal
              </div>
              <p className="mt-3 font-mono text-sm md:text-base text-parchment break-words">
                <span className="text-amber">$</span> {command}
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-start justify-between gap-4 border-b border-amber/10 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-amber-grey">
                    {metric.label}
                  </span>
                  <span className="font-mono text-sm md:text-base uppercase text-parchment text-right">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {signals.map((signal) => (
                <span
                  key={signal}
                  className="border border-amber/15 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-amber-grey"
                >
                  {signal}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
