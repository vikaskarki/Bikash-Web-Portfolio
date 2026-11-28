/**
 * Preloader
 * Counts progress as fonts and the photos marked loading="eager" finish
 * downloading, then fades out and resolves the returned promise so the hero
 * intro can start.
 */
import { $, $$ } from '../../scripts/utils/dom.js';
import { gsap } from '../../scripts/utils/motion.js';

const MIN_DURATION_MS = 1200; // keep the loader on screen long enough to read
const MAX_WAIT_MS = 8000;     // never block the page longer than this

export function runPreloader() {
  const preloader = $('.preloader');
  if (!preloader) return Promise.resolve();

  const label = $('.preloader__percent', preloader);
  const images = $$('img[loading="eager"]');
  const tasks = [document.fonts.ready, ...images.map(waitForImage)];

  let done = 0;
  const started = performance.now();

  const setProgress = (value) => {
    preloader.style.setProperty('--progress', value);
    label.textContent = `${Math.round(value * 100)}%`;
  };
  setProgress(0);

  tasks.forEach((task) =>
    task.then(() => setProgress(++done / tasks.length))
  );

  const allLoaded = Promise.all(tasks);
  const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));

  return Promise.race([allLoaded, timeout])
    .then(() => wait(Math.max(0, MIN_DURATION_MS - (performance.now() - started))))
    .then(() => {
      setProgress(1);
      return gsap.to(preloader, { opacity: 0, duration: 0.7, delay: 0.25, ease: 'power2.out' });
    })
    .then(() => {
      preloader.remove();
      document.body.classList.remove('is-loading');
    });
}

function waitForImage(img) {
  if (img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    img.addEventListener('load', resolve, { once: true });
    img.addEventListener('error', resolve, { once: true });
  });
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
