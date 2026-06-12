import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollEntranceOptions {
  children?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  stagger?: number;
  duration?: number;
  threshold?: string;
  scale?: number;
  delay?: number;
}

export function useScrollEntrance(options: ScrollEntranceOptions = {}) {
  const {
    children,
    direction = 'up',
    distance = 20,
    stagger = 0.1,
    duration = 0.6,
    threshold = 'top 80%',
    scale,
    delay = 0,
  } = options;

  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const targets = children ? el.querySelectorAll(children) : el.children;
    if (targets.length === 0) return;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      duration,
      stagger,
      delay,
      ease: 'power2.out',
    };

    switch (direction) {
      case 'up':
        fromVars.y = distance;
        break;
      case 'down':
        fromVars.y = -distance;
        break;
      case 'left':
        fromVars.x = distance;
        break;
      case 'right':
        fromVars.x = -distance;
        break;
    }

    if (scale !== undefined) {
      fromVars.scale = scale;
    }

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        ...fromVars,
        scrollTrigger: {
          trigger: el,
          start: threshold,
          once: true,
        },
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, [children, direction, distance, stagger, duration, threshold, scale, delay]);

  return ref;
}
