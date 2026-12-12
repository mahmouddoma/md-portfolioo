import { ChangeDetectionStrategy, Component, ElementRef, HostListener, NgZone, OnDestroy, ViewEncapsulation, effect, inject, signal, viewChild } from '@angular/core';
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
        #menuBtn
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
      #mobileMenu
      id="mobile-nav-menu"
      class="mobile-menu ui"
      [attr.aria-label]="t(T.nav.primaryNav)">
      <ul class="mm-list">
        @for (l of mobileLinks; track l.id; let i = $index) {
          <li [style.--i]="i">
            <a [href]="'#' + l.id" (click)="go($event, l.id)">
              <span class="mm-label">{{ t(l.label) }}</span>
              <span class="mm-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        }
      </ul>
      <div class="mm-foot">
        <span class="mm-dot" aria-hidden="true"></span>
        <span>{{ t(T.about.status) }}</span>
      </div>
    </nav>
  }`,
})
export class Nav extends SectionBase implements OnDestroy {
  scrolled = signal(false);
  menuOpen = signal(false);
  private zone = inject(NgZone);
  private menuBtn = viewChild<ElementRef<HTMLButtonElement>>('menuBtn');
  private mobileMenu = viewChild<ElementRef<HTMLElement>>('mobileMenu');

  /** Phone menu lists every section: the page is much longer on a phone, so Experience gets a shortcut too. */
  readonly mobileLinks = [
    { id: 'work', label: this.T.nav.work },
    { id: 'sys', label: this.T.sys.title },
    { id: 'about', label: this.T.nav.about },
    { id: 'exp', label: this.T.exp.title },
    { id: 'contact', label: this.T.nav.contact },
  ];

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
    // Lock page scroll behind the open phone menu and move focus into it.
    effect(() => {
      const open = this.menuOpen();
      if (typeof document === 'undefined') return;
      document.documentElement.classList.toggle('nav-locked', open);
      if (open) queueMicrotask(() => this.mobileMenu()?.nativeElement.querySelector<HTMLElement>('a')?.focus());
    });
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
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    queueMicrotask(() => this.menuBtn()?.nativeElement.focus());
  }

  ngOnDestroy() {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('nav-locked');
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScroll);
      window.removeEventListener('resize', this.onScroll);
    }
  }
}
