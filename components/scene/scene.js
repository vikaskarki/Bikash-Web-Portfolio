/**
 * Scene
 * For each .scene: zoom the photo out, darken it and fade the caption in,
 * all tied to scroll position.
 */
import { $, $$ } from '../../scripts/utils/dom.js';
import { gsap, prefersReducedMotion } from '../../scripts/utils/motion.js';

export function initScenes() {
  if (prefersReducedMotion) return;

  $$('.scene').forEach((scene) => {
    gsap.timeline({
      scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom bottom', scrub: 1 },
    })
      .fromTo($('.scene__photo', scene), { scale: 1.3 }, { scale: 1, duration: 1, ease: 'none' }, 0)
      .fromTo($('.scene__shade', scene), { opacity: 0.2 }, { opacity: 1, duration: 1, ease: 'none' }, 0)
      .fromTo($('.scene__caption', scene), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.35, ease: 'none' }, 0.55);
  });
}
