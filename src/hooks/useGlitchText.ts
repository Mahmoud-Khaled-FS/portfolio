import { useEffect, useRef, useCallback } from 'react';

interface UseGlitchTextOptions {
  baseDelay?: number;
  charDelay?: number;
  onComplete?: () => void;
}

export function useGlitchText(options: UseGlitchTextOptions = {}) {
  const { baseDelay = 0, charDelay = 50, onComplete } = options;
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<number[]>([]);
  const hasAnimatedRef = useRef(false);

  const splitAndAnimate = useCallback(() => {
    const el = containerRef.current;
    if (!el || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const text = el.innerText;
    el.innerHTML = '';
    const chars: HTMLSpanElement[] = [];

    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      if (text[i] === ' ') {
        span.innerHTML = '&nbsp;';
      } else {
        span.innerText = text[i];
      }
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(8px)';
      span.style.transition = 'opacity 0.1s ease, transform 0.1s ease';
      span.style.whiteSpace = 'pre';
      span.style.setProperty('--char-index', String(i));
      span.style.setProperty('--random-delay', `${Math.random() * 3}s`);
      el.appendChild(span);
      chars.push(span);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    chars.forEach((char, i) => {
      const tid = window.setTimeout(() => {
        char.style.opacity = '1';
        char.style.transform = 'translateY(0)';
      }, baseDelay + i * charDelay);
      timeoutsRef.current.push(tid);
    });

    const totalEntranceTime = baseDelay + chars.length * charDelay + 200;
    const completeTid = window.setTimeout(() => {
      if (!prefersReducedMotion) {
        chars.forEach((char) => {
          char.classList.add('char-glitch');
        });
      }
      onComplete?.();
    }, totalEntranceTime);
    timeoutsRef.current.push(completeTid);
  }, [baseDelay, charDelay, onComplete]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          splitAndAnimate();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      timeoutsRef.current.forEach((tid) => clearTimeout(tid));
      timeoutsRef.current = [];
    };
  }, [splitAndAnimate]);

  return containerRef;
}
