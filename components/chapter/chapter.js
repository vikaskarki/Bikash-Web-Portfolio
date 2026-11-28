/**
 * Chapter parallax
 * Every element with data-speed drifts vertically while its chapter scrolls
 * past. Positive = moves up faster than the page, negative = lags behind.
 * Example: <figure class="chapter__frame" data-speed="0.2">
 * The photo inside each frame also slides slightly, for depth.
 */
import { $$ } from '../../scripts/utils/dom.js';
import { gsap, prefersReducedMotion, isPhone } from '../../scripts/utils/motion.js';

export function initChapters() {
  if (prefersReducedMotion) return;

  $$('.chapter [data-speed]').forEach((element) => {
    const speed = Number(element.dataset.speed) * (isPhone() ? 0.4 : 1);

    gsap.fromTo(element,
      { yPercent: speed * 30 },
      {
        yPercent: speed * -30,
        ease: 'none',
        scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true },
      });

    const photo = element.querySelector('img');
    if (photo) {
      gsap.fromTo(photo,
        { scale: 1.15, yPercent: -6 },
        {
          scale: 1.15,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true },
        });
    }
  });
}
