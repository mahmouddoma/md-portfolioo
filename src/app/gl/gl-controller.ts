import { NgZone } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Scene } from '../core/scene';
import { accent } from '../core/env';
import { I18n } from '../core/i18n.service';
import { UiState } from '../core/ui-state.service';
import { Project } from '../data';

/**
 * Drives the WebGL hero portrait spotlight. Three.js is loaded on demand
 * (separate chunk) so the first paint does not wait for it.
 */
export class GlController {
  private scene?: Scene; private mm = gsap.matchMedia();
  private cleanup: Array<() => void> = [];
  private heroP = 0; private rendering = true; private disposed = false;

  constructor(private canvas: HTMLCanvasElement, _projects: Project[], private zone: NgZone, _ui: UiState, private i18n: I18n) {}

  async start(): Promise<boolean> {
    let SceneCls: typeof Scene;
    try { SceneCls = (await import('../core/scene')).Scene; } catch { return false; }
    if (this.disposed) return true;
    const cv = this.canvas;
    let sc: Scene;
    try { sc = new SceneCls(cv, [], accent()); } catch { return false; }
    this.scene = sc;
    const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(t, f as EventListener, o); this.cleanup.push(() => window.removeEventListener(t, f as EventListener)); };

    const size = () => sc.resize(window.innerWidth, window.innerHeight);
    size(); on('resize', size);
    const pm = (e: PointerEvent) => sc.setPointer(e.clientX, e.clientY);
    on('pointermove', pm); on('pointerdown', pm);

    const tick = () => { if (this.rendering) { sc.camZ = 6.5 - this.heroP * 1.5; sc.render(0, this.i18n.lang() === 'ar' ? -1 : 1); } };
    this.zone.runOutsideAngular(() => gsap.ticker.add(tick)); this.cleanup.push(() => gsap.ticker.remove(tick));
    // pause rendering while the tab is hidden or scrolled past the hero
    const vis = () => (this.rendering = !document.hidden && !this.pastHero); document.addEventListener('visibilitychange', vis); this.cleanup.push(() => document.removeEventListener('visibilitychange', vis));

    // intro: the light finds the face, then the name appears
    gsap.set('.hero-name .mask > span', { yPercent: 115 });
    gsap.timeline({ delay: 0.15 }).call(() => sc.startIntro())
      .to('.hero-name .mask > span', { yPercent: 0, duration: 1.0, ease: 'power4.out', stagger: 0.1 }, 0.95)
      .to('.hero-meta', { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 1.25)
      .to('.hint', { autoAlpha: 1, duration: 0.7 }, 1.65)
      .to('.hero-scroll', { autoAlpha: 1, duration: 0.7 }, 1.85);
    on('pointermove', () => gsap.to('.hint', { autoAlpha: 0, duration: 0.6 }), { once: true });

    this.mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => { this.heroP = s.progress; gsap.set('.hero-ui', { autoAlpha: 1 - s.progress * 1.6 }); } });
      // the canvas is not needed once the work section covers it
      ScrollTrigger.create({ trigger: '#work', start: 'top top', onEnter: () => { this.pastHero = true; this.rendering = false; }, onLeaveBack: () => { this.pastHero = false; this.rendering = !document.hidden; } });
    });
    ScrollTrigger.refresh();
    return true;
  }
  private pastHero = false;
  dispose() { this.disposed = true; this.mm.revert(); this.scene?.dispose(); this.cleanup.forEach((f) => f()); }
}
