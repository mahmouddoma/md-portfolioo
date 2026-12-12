/** Environment helpers: WebGL support, motion preference, accent colour. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}
export function webglSupported(): boolean {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
/** WebGL experience is used only when supported, motion is allowed and ?nogl is absent. */
export function glEnabled(): boolean {
  return webglSupported() && !prefersReducedMotion() && !location.search.includes('nogl');
}
/** Accent colour from the single CSS variable --accent (see src/styles.scss). */
export function accent(): string {
  return getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#c9a66b';
}
