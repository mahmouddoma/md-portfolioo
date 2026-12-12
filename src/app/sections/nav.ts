import { ChangeDetectionStrategy, Component, HostListener, NgZone, OnDestroy, ViewEncapsulation, inject, signal } from '@angular/core';
import { prefersReducedMotion } from '../core/env';
import { SectionBase } from '../core/section';

@Component({
  selector: 'app-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './nav.scss',
  template: `
  <header class="nav ui" [class.scrolled]="scrolled()" [class.menu-open]="menuOpen()">
    <a class="logo" href="#top" (click)="go($event, 'top')">M<b>.</b>DOMA</a>
    <nav [attr.aria-label]="t(T.nav.primaryNav)">
      <a href="#work" (click)="go($event, 'work')">{{ t(T.nav.work) }}</a>
      <a href="#sys" (click)="go($event, 'sys')">{{ t(T.sys.title) }}</a>
      <a href="#about" (click)="go($event, 'about')">{{ t(T.nav.about) }}</a>
      <a href="#contact" (click)="go($event, 'contact')">{{ t(T.nav.contact) }}</a>
      <button
        type="button"
        class="lang"
        [attr.aria-label]="t(T.nav.toggleAria)"
        (click)="i18n.toggle()">
        {{ t(T.nav.toggle) }}
      </button>
      <button
        type="button"
        class="menu-btn"
        [attr.aria-expanded]="menuOpen()"
        aria-controls="mobile-nav-menu"
        [attr.aria-label]="menuOpen() ? t(T.nav.menuClose) : t(T.nav.menuOpen)"
        (click)="toggleMenu()">
        <span class="menu-bars" aria-hidden="true"><i></i><i></i></span>
      </button>
    </nav>
  </header>

  @if (menuOpen()) {
    <div class="nav-backdrop" (click)="closeMenu()" role="presentation"></div>
    <nav
      id="mobile-nav-menu"
      class="mobile-menu ui"
      [attr.aria-label]="t(T.nav.primaryNav)">
      <a href="#work" (click)="go($event, 'work')">{{ t(T.nav.work) }}</a>
      <a href="#sys" (click)="go($event, 'sys')">{{ t(T.sys.title) }}</a>
      <a href="#about" (click)="go($event, 'about')">{{ t(T.nav.about) }}</a>
      <a href="#contact" (click)="go($event, 'contact')">{{ t(T.nav.contact) }}</a>
    </nav>
  }`,
})
export class Nav extends SectionBase implements OnDestroy {
  scrolled = signal(false);
  menuOpen = signal(false);
  private zone = inject(NgZone);

  private readonly onScroll = () => {
    const isScrolled = window.scrollY >= window.innerHeight * 0.1;
    if (isScrolled !== this.scrolled()) {
      this.zone.run(() => this.scrolled.set(isScrolled));
    }
    if (window.innerWidth > 700 && this.menuOpen()) {
      this.zone.run(() => this.menuOpen.set(false));
    }
  };

  constructor() {
    super();
    if (typeof window !== 'undefined') {
      this.zone.runOutsideAngular(() => {
        this.onScroll();
        window.addEventListener('scroll', this.onScroll, { passive: true });
        window.addEventListener('resize', this.onScroll, { passive: true });
      });
    }
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  go(event: Event, id: string) {
    event.preventDefault();
    this.menuOpen.set(false);
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.menuOpen()) this.menuOpen.set(false);
  }

  ngOnDestroy() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.onScroll);
    }
  }
}
