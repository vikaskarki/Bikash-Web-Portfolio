/**
 * City parallax
 * Layers marked data-depth="0.3" (etc.) rise at different speeds as the sky
 * scrolls past - far hills slowly, the nearest temples fastest.
 * The sun sinks a little at the same time.
 */
import { $, $$ } from '../../scripts/utils/dom.js';
import { gsap, prefersReducedMotion } from '../../scripts/utils/motion.js';

export function initCity() {
  const sky = $('.city__sky');
  if (!sky || prefersReducedMotion) return;

  const trigger = { trigger: sky, start: 'top bottom', end: 'bottom top', scrub: true };

  $$('[data-depth]', sky).forEach((layer) => {
    const depth = Number(layer.dataset.depth);
    gsap.fromTo(layer, { yPercent: depth * 40 }, { yPercent: 0, ease: 'none', scrollTrigger: trigger });
  });

  gsap.fromTo('.city__sun', { yPercent: -40 }, { yPercent: 25, ease: 'none', scrollTrigger: trigger });
}
