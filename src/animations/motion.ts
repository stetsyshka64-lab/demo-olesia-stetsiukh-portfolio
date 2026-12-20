/**
 * Умови для gsap.matchMedia(). Анімації йдуть в обох випадках; коли увімкнено `reduce`
 * («зменшення руху» в системі), лишається тільки проявлення: без зсувів, масштабу й розкриття.
 */
export const MOTION = {
  full: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
};
