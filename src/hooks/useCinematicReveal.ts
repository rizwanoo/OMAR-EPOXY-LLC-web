import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicReveal(scopeRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero immediate entrance
      const heroItems = el.querySelectorAll('.hero-reveal');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // Subtle hero parallax
      const parallaxEls = el.querySelectorAll('.hero-parallax');
      parallaxEls.forEach((target) => {
        gsap.to(target, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: target,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Editorial section reveals (compositor-only opacity + transform)
      const revealBlocks = el.querySelectorAll('.scroll-reveal');
      revealBlocks.forEach((block) => {
        gsap.from(block, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
