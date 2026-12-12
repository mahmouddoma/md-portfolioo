import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, NgZone, OnDestroy, ViewEncapsulation, inject, signal, viewChild } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, T } from './data';
import { prefersReducedMotion } from './core/env';
import { UiState } from './core/ui-state.service';
import { I18n } from './core/i18n.service';
import { GlController } from './gl/gl-controller';
import { Nav } from './sections/nav';
import { Hero } from './sections/hero';
import { Showcase } from './sections/showcase';
import { Systems } from './sections/systems';
import { About } from './sections/about';
import { Experience } from './sections/experience';
import { Contact } from './sections/contact';

gsap.registerPlugin(ScrollTrigger);

/** App shell: global chrome (progress bar, cursor, wipe), the WebGL canvas and cross-section scroll effects. */
@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [Nav, Hero, Showcase, Systems, About, Experience, Contact],
  styleUrl: './app.scss',
  template: `
  <div #root class="root" [class.gl]="ui.gl()">
    <a class="skip-link" href="#main-content">{{ i18n.t(T.nav.skip) }}</a>
    <div class="progress" aria-hidden="true"></div><div class="cursor" aria-hidden="true"></div><div class="wipe" aria-hidden="true"></div>
    @if (ui.gl()) { <div class="glwrap"><canvas #glc aria-hidden="true"></canvas></div> }
    <app-nav />
    <main id="main-content" tabindex="-1">
      <app-hero /><app-showcase /><app-systems /><app-about /><app-experience /><app-contact />
    </main>
    <button
      type="button"
      class="to-top"
      [class.is-visible]="showTop()"
      [attr.tabindex]="showTop() ? 0 : -1"
      [attr.aria-hidden]="!showTop()"
      (click)="goTop()"
      [attr.aria-label]="T.contact.top[i18n.lang()]"
      [attr.title]="T.contact.top[i18n.lang()]">
      <svg class="top-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  </div>`,
})
export class App implements AfterViewInit, OnDestroy {
  ui = inject(UiState); i18n = inject(I18n); T = T; showTop = signal(false); private zone = inject(NgZone);
  private root = viewChild.required<ElementRef<HTMLElement>>('root');
  private canvas = viewChild<ElementRef<HTMLCanvasElement>>('glc');
  private gl?: GlController; private mm = gsap.matchMedia(); private cleanup: Array<() => void> = [];

  ngAfterViewInit() {
    const el = this.root().nativeElement;
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const bar = el.querySelector('.progress') as HTMLElement;
    const cur = el.querySelector('.cursor') as HTMLElement;

    this.zone.runOutsideAngular(() => {
      let refreshTimer: ReturnType<typeof setTimeout> | undefined;
      const scheduleRefresh = () => {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
      };
      const mainEl = el.querySelector('main');
      if (mainEl && typeof ResizeObserver !== 'undefined') {
        let lastH = mainEl.scrollHeight;
        const ro = new ResizeObserver(() => {
          if (Math.abs(mainEl.scrollHeight - lastH) > 4) {
            lastH = mainEl.scrollHeight;
            scheduleRefresh();
          }
        });
        ro.observe(mainEl);
        this.cleanup.push(() => { clearTimeout(refreshTimer); ro.disconnect(); });
      }
      const onLoad = () => scheduleRefresh();
      window.addEventListener('load', onLoad, { once: true });
      this.cleanup.push(() => window.removeEventListener('load', onLoad));

      const onScroll = () => {
        const h = document.documentElement;
        bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
        const shouldShow = h.scrollTop > window.innerHeight * 0.65;
        if (shouldShow !== this.showTop()) {
          this.zone.run(() => this.showTop.set(shouldShow));
        }
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      this.cleanup.push(() => window.removeEventListener('scroll', onScroll));

      const qx = gsap.quickTo(cur, 'x', { duration: 0.2, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: 0.2, ease: 'power3' });
      const onMove = (e: PointerEvent) => { qx(e.clientX); qy(e.clientY); cur.style.opacity = '1'; };
      const onOver = (e: MouseEvent) => cur.classList.toggle('big', !!(e.target as HTMLElement)?.closest('a,button,.btn,.lang,.row,.bento-card'));
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('mouseover', onOver, { passive: true });
      this.cleanup.push(() => { window.removeEventListener('pointermove', onMove); document.removeEventListener('mouseover', onOver); });

      this.mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.sec-title').forEach((t) => gsap.from(t, { y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 88%' } }));
        const magnetCleanups: Array<() => void> = [];
        el.querySelectorAll<HTMLElement>('.magnet').forEach((b) => {
          const mx = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3' });
          const onMagnetMove = (e: MouseEvent) => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.25); my((e.clientY - r.top - r.height / 2) * 0.35); };
          const onMagnetLeave = () => { mx(0); my(0); };
          b.addEventListener('mousemove', onMagnetMove);
          b.addEventListener('mouseleave', onMagnetLeave);
          magnetCleanups.push(() => { b.removeEventListener('mousemove', onMagnetMove); b.removeEventListener('mouseleave', onMagnetLeave); });
        });
        return () => magnetCleanups.forEach((fn) => fn());
      });
    });

    if (this.ui.gl()) {
      const show = PROJECTS.filter((p) => p.kind !== 'enterprise');
      this.gl = new GlController(this.canvas()!.nativeElement, show, this.zone, this.ui, this.i18n);
      this.gl.start().then((ok) => { if (!ok) { this.ui.gl.set(false); setTimeout(() => this.fallbackIntro()); } });
    } else this.fallbackIntro();
  }
  private fallbackIntro() {
    if (prefersReducedMotion()) return;
    gsap.from('.hero-text > *', { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', delay: 0.2 });
    gsap.utils.toArray<HTMLElement>('.fb-card').forEach((c) => gsap.from(c, { y: 60, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 88%' } }));
  }
  goTop() { window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }); }
  ngOnDestroy() { this.gl?.dispose(); this.mm.revert(); this.cleanup.forEach((f) => f()); }
}
