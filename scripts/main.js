/**
 * Entry point - starts every interactive component on the page.
 * Each component lives in its own folder under /components.
 *
 * Order matters:
 *  1. smooth scroll (Lenis) must exist before any ScrollTrigger is created
 *  2. scroll animations are set up while the preloader is still showing
 *  3. once the preloader finishes, the hero intro plays
 */
import { initSmoothScroll, setScrollLocked } from './smooth-scroll.js';
import { initReveal } from './reveal.js';
import { runPreloader } from '../components/preloader/preloader.js';
import { initMenu } from '../components/menu/menu.js';
import { playHeroIntro, initHeroScroll } from '../components/hero/hero.js';
import { initTagline } from '../components/tagline/tagline.js';
import { initScenes } from '../components/scene/scene.js';
import { initChapters } from '../components/chapter/chapter.js';
import { initCity } from '../components/city/city.js';
import { initScrollCue } from '../components/scroll-cue/scroll-cue.js';

// If the animation libraries failed to load (offline, CDN blocked), show the
// page plainly instead of leaving it stuck behind the preloader.
if (!window.gsap || !window.ScrollTrigger) {
  document.documentElement.classList.add('no-motion');
  document.querySelector('.preloader')?.remove();
  document.body.classList.remove('is-loading');
} else {
  start();
}

// Works with or without the animation libraries
initScrollCue();

function start() {
  // Always open at the top so the preloader → hero intro plays in order
  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  initSmoothScroll()?.scrollTo(0, { immediate: true });
  setScrollLocked(true);

  initMenu();
  initHeroScroll();
  initTagline();
  initScenes();
  initChapters();
  initCity();
  initReveal();

  runPreloader().then(() => {
    setScrollLocked(false);
    window.ScrollTrigger.refresh();
    playHeroIntro();
  });
}
