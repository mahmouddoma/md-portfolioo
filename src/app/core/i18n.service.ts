import { Injectable, effect, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lang, T } from '../data';
import { prefersReducedMotion } from './env';

@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>('en');
  constructor() {
    effect(() => {
      const l = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = l;
        document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
        document.title = T.nav.pageTitle[l];
      }
    });
  }
  t(o: Record<Lang, string>): string { return o[this.lang()]; }
  /** Switch EN/AR with a wipe transition (no animation when reduced motion is on). */
  toggle() {
    const next: Lang = this.lang() === 'en' ? 'ar' : 'en';
    const wipe = typeof document !== 'undefined' ? (document.querySelector('.wipe') as HTMLElement | null) : null;
    if (!wipe || prefersReducedMotion()) { this.lang.set(next); return; }
    gsap.timeline().set(wipe, { xPercent: -100, autoAlpha: 1 })
      .to(wipe, { xPercent: 0, duration: 0.35, ease: 'power3.inOut', onComplete: () => this.lang.set(next) })
      .to(wipe, { xPercent: 100, duration: 0.35, ease: 'power3.inOut', delay: 0.05, onComplete: () => ScrollTrigger.refresh() })
      .set(wipe, { autoAlpha: 0 });
  }
}
