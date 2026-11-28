/**
 * Tagline
 * As the section scrolls through, the headline grows from slightly small and
 * dim to full size, while the sunset gradient slides through the letters.
 */
import { $ } from '../../scripts/utils/dom.js';
import { gsap, prefersReducedMotion } from '../../scripts/utils/motion.js';

export function initTagline() {
  const section = $('.tagline');
  if (!section || prefersReducedMotion) return;

  const headline = $('.tagline__headline', section);

  gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top 85%', end: 'bottom 30%', scrub: 1 },
  })
    .fromTo(headline,
      { scale: 0.82, opacity: 0.15 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'none' })
    .fromTo(headline,
      { backgroundPosition: '50% 0%' },
      { backgroundPosition: '50% 100%', duration: 1, ease: 'none' }, 0);
}
