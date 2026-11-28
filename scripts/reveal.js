/**
 * Fade-up on scroll for any element with the data-reveal attribute.
 * Optional data-reveal-delay="0.2" (seconds) staggers neighbours.
 */
import { gsap, ScrollTrigger, prefersReducedMotion } from './utils/motion.js';

export function initReveal() {
  if (prefersReducedMotion) return;

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (elements) =>
      gsap.to(elements, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.12,
        delay: (i, el) => Number(el.dataset.revealDelay || 0),
      }),
  });
}
