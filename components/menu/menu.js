/**
 * Full-screen menu
 * Opens/closes from the header button, staggers the links in, locks page
 * scrolling while open, and closes on Escape or when a link is clicked.
 */
import { $, $$ } from '../../scripts/utils/dom.js';
import { gsap, prefersReducedMotion } from '../../scripts/utils/motion.js';
import { setScrollLocked } from '../../scripts/smooth-scroll.js';

export function initMenu() {
  const menu = $('#menu');
  const button = $('.site-header__menu-button');
  if (!menu || !button) return;

  const links = $$('.menu__link', menu);

  function setOpen(open) {
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    setScrollLocked(open);

    if (open && !prefersReducedMotion) {
      gsap.fromTo(links,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.06, delay: 0.1 }
      );
    }
    if (open) links[0]?.focus({ preventScroll: true });
  }

  button.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });
}
