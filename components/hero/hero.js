/**
 * Hero
 * 1. Intro (after the preloader): photo settles, name lines rise, header fades in.
 * 2. Scroll: the hero pins while the wordmark lifts away and the BK monogram
 *    window shrinks from "bigger than the screen" down to its final size.
 */
import { $, $$ } from '../../scripts/utils/dom.js';
import { gsap, prefersReducedMotion, isPhone } from '../../scripts/utils/motion.js';

/* Point in the middle of the "B" stem, in the monogram's own coordinates
   (viewBox 0 0 214 130). Zooming around it means the screen starts fully
   inside the letter, so the whole photo is visible. */
const ZOOM_ORIGIN = '14 65';
const START_SCALE = 80;

export function playHeroIntro() {
  const hero = $('.hero');
  if (!hero || prefersReducedMotion) return;

  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero__photo', { scale: 1.18, duration: 2.2, ease: 'power2.out' }, 0)
    .from('.hero__name-text', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.25)
    .from('.hero__roles, .hero__scroll-hint', { opacity: 0, y: 20, duration: 1 }, 0.7)
    .from('.site-header', { opacity: 0, y: -20, duration: 1 }, 0.8);
}

export function initHeroScroll() {
  const hero = $('.hero');
  if (!hero || prefersReducedMotion) return;

  const letters = $$('.hero__mask-letters', hero);
  gsap.set(letters, { scale: START_SCALE, svgOrigin: ZOOM_ORIGIN });

  // Phones: the photo fills the screen height, so the face sits ~28% from the
  // top. Raise the letters so the B's upper bowl lands on the face.
  if (isPhone()) {
    $$('.hero__mask-position', hero).forEach((group) =>
      group.setAttribute('transform', 'translate(307.4 224) scale(1.8)'));
  }
  gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: '+=180%',
      pin: true,
      scrub: 1,
    },
  })
    .to('.hero__content, .hero__scroll-hint', { opacity: 0, y: -80, duration: 0.25, ease: 'none' }, 0)
    .to('.hero__shade', { opacity: 0.35, duration: 0.3, ease: 'none' }, 0)
    // Nudge the photo down a little so the face sits inside the B's top bowl
    .to('.hero__photo', { objectPosition: '50% 20%', duration: 1, ease: 'power1.inOut' }, 0.1)    // Scale shrinks fast at first (80 → ~5 looks like a small change) and
    // slowly at the end, so the zoom feels even to the eye.
    .to(letters, { scale: 1, svgOrigin: ZOOM_ORIGIN, duration: 1, ease: 'expo.out' }, 0.1)
    .to('.hero__mask-outline', { opacity: 1, duration: 0.15, ease: 'none' }, 0.95);
}
