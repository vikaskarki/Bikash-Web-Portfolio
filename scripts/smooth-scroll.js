/**
 * Smooth scrolling (Lenis) wired into GSAP ScrollTrigger, so every
 * scroll-driven animation stays in sync with the eased scroll position.
 * Exposes the Lenis instance so other components (menu, links) can use it.
 */
import { gsap, ScrollTrigger, prefersReducedMotion } from './utils/motion.js';

let lenis = null;

export function initSmoothScroll() {
  gsap.registerPlugin(ScrollTrigger);
  if (prefersReducedMotion || !window.Lenis) return null;

  lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page links (#section) glide instead of jumping
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: 0, duration: 1.6 });
  });

  return lenis;
}

/** Pause / resume page scrolling (used by the menu and preloader). */
export function setScrollLocked(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start();
  document.body.classList.toggle('is-scroll-locked', locked);
}

export const getLenis = () => lenis;
