/**
 * Scroll cue
 * - Visible after the visitor leaves the hero, hidden near the end of the page.
 * - "Nudges" (stronger bounce + label) once scrolling has paused for a moment.
 * - Click/tap glides to the next section below the fold.
 */
import { $, $$ } from '../../scripts/utils/dom.js';
import { getLenis } from '../../scripts/smooth-scroll.js';

const SHOW_AFTER_PX = 0.6;      // × viewport height scrolled before showing
const HIDE_BEFORE_END_PX = 1.2; // × viewport height from the bottom where it hides
const NUDGE_AFTER_MS = 1400;    // pause length that triggers the nudge

export function initScrollCue() {
  const cue = $('.scroll-cue');
  if (!cue) return;

  let idleTimer = null;

  function update() {
    const vh = window.innerHeight;
    const y = window.scrollY;
    const remaining = document.documentElement.scrollHeight - (y + vh);
    const visible = y > vh * SHOW_AFTER_PX && remaining > vh * HIDE_BEFORE_END_PX;

    cue.classList.toggle('is-visible', visible);
    cue.classList.remove('is-nudging');

    clearTimeout(idleTimer);
    if (visible) {
      idleTimer = setTimeout(() => cue.classList.add('is-nudging'), NUDGE_AFTER_MS);
    }
  }

  // Glide to the first section whose top is still below the fold
  cue.addEventListener('click', () => {
    const fold = window.innerHeight * 0.9;
    const next = $$('main > section, main > div').find((el) => el.getBoundingClientRect().top > fold);
    const target = next ?? document.querySelector('#contact');
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  });

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
