/**
 * Scroll cue
 * Shows the thin glowing arrow only while the visitor is interacting:
 *   - mouse wheel / touchpad scroll   (wheel)
 *   - moving the mouse                (pointermove, mouse only)
 *   - touching or swiping on phones   (touchstart / touchmove)
 *   - keyboard scrolling              (arrow keys, Page Down, Space)
 * It fades out HIDE_AFTER_MS after the last interaction, never shows near
 * the end of the page, and a click/tap glides to the next section.
 */
import { $, $$ } from '../../scripts/utils/dom.js';
import { getLenis } from '../../scripts/smooth-scroll.js';

const HIDE_AFTER_MS = 1500;       // fade out this long after the last input
const HIDE_BEFORE_END = 1.2;      // × viewport height from the bottom: stay hidden
const SCROLL_KEYS = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'];

export function initScrollCue() {
  const cue = $('.scroll-cue');
  if (!cue) return;

  let hideTimer = null;

  const nearEnd = () => {
    const remaining = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    return remaining < window.innerHeight * HIDE_BEFORE_END;
  };

  function activate() {
    if (document.body.classList.contains('is-loading') || nearEnd()) {
      cue.classList.remove('is-active');
      return;
    }
    cue.classList.add('is-active');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => cue.classList.remove('is-active'), HIDE_AFTER_MS);
  }

  window.addEventListener('wheel', activate, { passive: true });
  window.addEventListener('touchstart', activate, { passive: true });
  window.addEventListener('touchmove', activate, { passive: true });
  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse') activate();
  }, { passive: true });
  window.addEventListener('keydown', (event) => {
    if (SCROLL_KEYS.includes(event.key)) activate();
  });

  // Reaching the end while active → hide straight away
  window.addEventListener('scroll', () => {
    if (nearEnd()) cue.classList.remove('is-active');
  }, { passive: true });

  // Glide to the first section whose top is still below the fold
  cue.addEventListener('click', () => {
    const fold = window.innerHeight * 0.9;
    const next = $$('main > section, main > div').find((el) => el.getBoundingClientRect().top > fold);
    const target = next ?? document.querySelector('#contact');
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  });
}
