/** Shared animation settings. */

/** True when the visitor asked their OS for reduced motion. */
export const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True on phone-sized screens (matches the 760px breakpoint in the CSS). */
export const isPhone = () => matchMedia('(max-width: 760px)').matches;

/**
 * GSAP and ScrollTrigger are loaded as classic <script> tags in index.html,
 * so they live on window. Components read them through these getters.
 */
export const gsap = window.gsap;
export const ScrollTrigger = window.ScrollTrigger;
