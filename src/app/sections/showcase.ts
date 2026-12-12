import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewEncapsulation,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../core/env';
import { SectionBase } from '../core/section';
import { PROJECTS, Project } from '../data';

type WorkFilter = 'all' | 'product' | 'client' | 'company';

/** Editorial Flagship Spotlight + Interactive Archive Index + Slide-Over Case Study Drawer. */
@Component({
  selector: 'app-showcase',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './showcase.scss',
  template: `
  <section class="work-sec" id="work">
    <div class="work-head">
      <div class="work-intro">
        <div class="work-label" dir="ltr">{{ t(T.work.label) }}</div>
        <h2 class="sec-title">{{ t(T.work.title) }}</h2>
        <p class="work-sub">{{ t(T.work.sub) }}</p>
      </div>
      <div class="work-filters" role="tablist" [attr.aria-label]="t(T.work.title)">
        @for (f of filters; track f.id) {
          <button
            type="button"
            role="tab"
            class="filter-pill"
            [class.active]="filter() === f.id"
            [attr.aria-selected]="filter() === f.id"
            (click)="setFilter(f.id)">
            <span>{{ t(f.label) }}</span>
            <span class="f-count">{{ f.count }}</span>
          </button>
        }
      </div>
    </div>

    <!-- Tier 1: Flagship Editorial Spreads -->
    <div class="spotlight-list">
      @for (p of spotlight(); track p.id; let i = $index) {
        <article
          class="work-spread"
          [class.is-reversed]="i % 2 === 1"
          (click)="open(p)"
          (mouseenter)="playMedia($event)"
          (mouseleave)="pauseMedia($event)"
          (focusin)="playMedia($event)"
          (focusout)="pauseMedia($event)">

          <div class="spread-visual">
            <div class="cinema-frame">
              @if (p.video) {
                <video
                  [src]="p.video"
                  [poster]="p.img || ''"
                  [muted]="true"
                  muted
                  loop
                  playsinline
                  preload="metadata"
                  class="media-el"></video>
              } @else if (p.img) {
                <img [src]="p.img" [alt]="t(p.name)" loading="lazy" class="media-el" />
              } @else {
                <div class="art-stage">
                  <div class="art-grid" aria-hidden="true"></div>
                  <i [class]="kindIcon(p.kind) + ' art-icon'" aria-hidden="true"></i>
                  <div class="art-title">{{ t(p.name) }}</div>
                  <div class="art-role">{{ t(p.role) }}</div>
                </div>
              }

              @if (p.url || p.soon) {
                <div class="frame-overlay-top" dir="ltr">
                  @if (p.url) {
                    <span class="frame-domain">{{ p.url }}</span>
                  } @else if (p.soon) {
                    <span class="frame-domain">v3.0 · coming-soon</span>
                  }
                </div>
              }

              <div class="media-hover-pill">
                <span>{{ t(T.work.details) }}</span>
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </div>

          <div class="spread-copy">
            <div class="spread-kicker">
              <i [class]="kindIcon(p.kind) + ' card-kind-icon'" aria-hidden="true"></i>
              <span class="card-kind">{{ t(T.work[p.kind]) }}</span>
            </div>

            <h3 class="spread-title">{{ t(p.name) }}</h3>
            <div class="spread-role">{{ t(p.role) }}</div>
            <p class="spread-desc">{{ t(p.desc) }}</p>

            @if (p.did) {
              <ul class="spread-highlights">
                @for (point of p.did[lang()].slice(0, 2); track $index) {
                  <li>{{ point }}</li>
                }
              </ul>
            }

            @if (p.outcome) {
              <div class="spread-outcome">
                <span class="outcome-dot" aria-hidden="true"></span>
                <span>{{ t(p.outcome) }}</span>
              </div>
            }

            <ul class="spread-stack" aria-label="Tech stack">
              @for (s of p.stack.slice(0, 5); track s) {
                <li>{{ s }}</li>
              }
            </ul>

            <div class="spread-actions">
              <button
                type="button"
                class="act-case"
                [attr.aria-label]="t(p.name) + ' — ' + t(T.work.details)"
                (click)="$event.stopPropagation(); open(p)">
                <span>{{ t(T.work.details) }}</span>
                <span class="act-arrow" aria-hidden="true">↗</span>
              </button>
              @if (p.live) {
                <a class="act-live" [href]="p.live" target="_blank" rel="noopener noreferrer" (click)="$event.stopPropagation()">
                  <span>{{ t(T.work.live) }}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              } @else if (p.soon) {
                <span class="act-soon">{{ t(T.work.soon) }}</span>
              }
            </div>
          </div>
        </article>
      }
    </div>

    <!-- Tier 2: Interactive Archive Index (shown in All view) -->
    @if (archive().length > 0) {
      <div class="archive-wrap">
        <div class="archive-head">
          <h3 class="archive-title">{{ t(T.work.moreTitle) }}</h3>
          <span class="archive-sub">{{ t(T.work.moreSub) }}</span>
        </div>

        <div class="archive-split">
          <div class="archive-list">
            @for (p of archive(); track p.id; let i = $index) {
              <article
                class="archive-row"
                [class.is-active]="previewProject()?.id === p.id"
                tabindex="0"
                (mouseenter)="previewId.set(p.id)"
                (focus)="previewId.set(p.id)"
                (click)="open(p)"
                (keydown.enter)="open(p)"
                (keydown.space)="$event.preventDefault(); open(p)">
                <div class="row-main">
                  <div class="row-top">
                    <span class="row-name">{{ t(p.name) }}</span>
                    <span class="row-kind">
                      <i [class]="kindIcon(p.kind)" aria-hidden="true"></i>
                      <span>{{ t(T.work[p.kind]) }}</span>
                    </span>
                  </div>
                  <div class="row-role">{{ t(p.role) }}</div>
                </div>
                <div class="row-stack">
                  @for (s of p.stack.slice(0, 3); track s) {
                    <span>{{ s }}</span>
                  }
                </div>
                <span class="row-arrow" aria-hidden="true">↗</span>
              </article>
            }
          </div>

          @if (previewProject(); as pv) {
            <div class="archive-preview" (click)="open(pv)">
              <div class="preview-stage">
                @for (cur of [pv]; track cur.id) {
                  <div class="preview-media">
                    @if (cur.video) {
                      <video
                        [src]="cur.video"
                        [poster]="cur.img || ''"
                        [muted]="true"
                        muted
                        loop
                        playsinline
                        autoplay
                        preload="metadata"
                        class="media-el"></video>
                    } @else if (cur.img) {
                      <img [src]="cur.img" [alt]="t(cur.name)" loading="lazy" class="media-el" />
                    } @else {
                      <div class="art-stage compact">
                        <div class="art-grid" aria-hidden="true"></div>
                        <i [class]="kindIcon(cur.kind) + ' art-icon'" aria-hidden="true"></i>
                        <div class="art-title">{{ t(cur.name) }}</div>
                        <div class="art-role">{{ t(cur.role) }}</div>
                      </div>
                    }
                  </div>

                  <div class="preview-info">
                    <div class="preview-meta">
                      <span>{{ t(T.work[cur.kind]) }}</span>
                      @if (cur.url) {
                        <span dir="ltr">{{ cur.url }}</span>
                      } @else if (cur.soon) {
                        <span>{{ t(T.work.soon) }}</span>
                      }
                    </div>
                    <p class="preview-desc">{{ t(cur.desc) }}</p>
                    <div class="preview-foot">
                      <button
                        type="button"
                        class="act-details"
                        (click)="$event.stopPropagation(); open(cur)">
                        {{ t(T.work.details) }} ↗
                      </button>
                      @if (cur.live) {
                        <a class="preview-live" [href]="cur.live" target="_blank" rel="noopener noreferrer" (click)="$event.stopPropagation()">
                          {{ t(T.work.live) }} ↗
                        </a>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    }
  </section>

  @if (selected(); as p) {
    <div class="drawer-backdrop" (click)="close()" role="presentation">
      <aside
        #drawerEl
        class="drawer"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        [attr.aria-label]="t(p.name)"
        (click)="$event.stopPropagation()">

        <div class="drawer-top">
          <div class="drawer-meta">
            <i [class]="kindIcon(p.kind) + ' drawer-kind-icon'" aria-hidden="true"></i>
            <span class="drawer-kind">{{ t(T.work[p.kind]) }}</span>
          </div>
          <button type="button" class="drawer-close" (click)="close()" [attr.aria-label]="t(T.work.close)">
            <span>{{ t(T.work.close) }}</span>
            <span class="x" aria-hidden="true">✕</span>
          </button>
        </div>

        <div class="drawer-scroll">
          <div class="drawer-media">
            <div class="browser-bar" dir="ltr">
              <span class="dots"><i></i><i></i><i></i></span>
              <span class="url-pill">{{ p.url || (p.soon ? 'coming-soon' : p.id) }}</span>
            </div>
            <div class="media-stage">
              @if (p.video) {
                <video
                  [src]="p.video"
                  [poster]="p.img || ''"
                  [muted]="true"
                  muted
                  loop
                  playsinline
                  autoplay
                  controls
                  class="media-el"></video>
              } @else if (p.img) {
                <img [src]="p.img" [alt]="t(p.name)" class="media-el" />
              } @else {
                <div class="art-stage large">
                  <div class="art-grid" aria-hidden="true"></div>
                  <i [class]="kindIcon(p.kind) + ' art-icon'" aria-hidden="true"></i>
                  <div class="art-title">{{ t(p.name) }}</div>
                  <div class="art-role">{{ t(p.role) }}</div>
                </div>
              }
            </div>
          </div>

          <div class="drawer-head">
            <div>
              <h3>{{ t(p.name) }}</h3>
              <div class="drawer-role">{{ t(p.role) }}</div>
            </div>
            @if (p.live) {
              <a class="btn orange" [href]="p.live" target="_blank" rel="noopener noreferrer">{{ t(T.work.live) }} ↗</a>
            } @else if (p.soon) {
              <span class="soon-pill">{{ t(T.work.soon) }}</span>
            }
          </div>

          <div class="drawer-block">
            <div class="cs-label">{{ t(T.work.what) }}</div>
            <p class="drawer-p">{{ t(p.desc) }}</p>
          </div>

          @if (p.did) {
            <div class="drawer-block">
              <div class="cs-label">{{ t(T.work.did) }}</div>
              <ul class="cs-list">
                @for (x of p.did[lang()]; track $index) { <li>{{ x }}</li> }
              </ul>
            </div>
          } @else if (showGaps) {
            <div class="drawer-block">
              <div class="cs-label">{{ t(T.work.did) }}</div>
              <div class="gap">{{ t(T.work.gapRole) }}</div>
            </div>
          }

          @if (p.outcome) {
            <div class="drawer-outcome">
              <div class="cs-label">{{ t(T.work.outcome) }}</div>
              <p>{{ t(p.outcome) }}</p>
            </div>
          } @else if (showGaps) {
            <div class="drawer-block">
              <div class="cs-label">{{ t(T.work.outcome) }}</div>
              <div class="gap">{{ t(T.work.gapOutcome) }}</div>
            </div>
          }

          <div class="drawer-block">
            <div class="cs-label">{{ t(T.work.stack) }}</div>
            <div class="chips">
              @for (s of p.stack; track $index) { <span>{{ s }}</span> }
            </div>
          </div>
        </div>

        <div class="drawer-nav">
          <button type="button" class="dnav-btn" (click)="step(-1)">
            <span class="dnav-lbl">{{ t(T.work.prev) }}</span>
            <span class="dnav-name">{{ t(neighbor(-1).name) }}</span>
          </button>
          <button type="button" class="dnav-btn next" (click)="step(1)">
            <span class="dnav-lbl">{{ t(T.work.next) }}</span>
            <span class="dnav-name">{{ t(neighbor(1).name) }}</span>
          </button>
        </div>
      </aside>
    </div>
  }
  `,
})
export class Showcase extends SectionBase implements AfterViewInit, OnDestroy {
  /** show gap markers only when explicitly requested via ?gaps */
  showGaps = typeof location !== 'undefined' && location.search.includes('gaps');
  lang = this.i18n.lang;
  show = PROJECTS.filter((p) => p.kind !== 'enterprise');

  private readonly spotlightCount = 4;
  private host = inject(ElementRef<HTMLElement>);
  private mm?: gsap.MatchMedia;
  private videoObserver?: IntersectionObserver;

  filter = signal<WorkFilter>('all');
  selectedId = signal<string | null>(null);
  previewId = signal<string | null>(this.show[this.spotlightCount]?.id ?? null);
  private drawerEl = viewChild<ElementRef<HTMLElement>>('drawerEl');
  private lastFocused: HTMLElement | null = null;

  filters: Array<{ id: WorkFilter; label: { en: string; ar: string }; count: number }> = [
    { id: 'all', label: this.T.work.all, count: this.show.length },
    { id: 'product', label: this.T.work.products, count: this.show.filter((p) => p.kind === 'product').length },
    { id: 'client', label: this.T.work.clients, count: this.show.filter((p) => p.kind === 'client').length },
    { id: 'company', label: this.T.work.companies, count: this.show.filter((p) => p.kind === 'company').length },
  ];

  filtered = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.show : this.show.filter((p) => p.kind === f);
  });

  spotlight = computed(() => {
    const list = this.filtered();
    return this.filter() === 'all' ? list.slice(0, this.spotlightCount) : list;
  });

  archive = computed(() => {
    return this.filter() === 'all' ? this.show.slice(this.spotlightCount) : [];
  });

  previewProject = computed(() => {
    const list = this.archive();
    if (!list.length) return null;
    const id = this.previewId();
    return list.find((p) => p.id === id) ?? list[0];
  });

  selected = computed(() => {
    const id = this.selectedId();
    return id ? this.show.find((p) => p.id === id) ?? null : null;
  });

  selectedIndex = computed(() => {
    const id = this.selectedId();
    return id ? this.show.findIndex((p) => p.id === id) : -1;
  });

  constructor() {
    super();
    effect(() => {
      if (typeof document === 'undefined') return;
      document.body.style.overflow = this.selected() ? 'hidden' : '';
    });
  }

  setFilter(f: WorkFilter) {
    this.filter.set(f);
    queueMicrotask(() => this.observeSpotlightVideos());
  }

  kindIcon(kind: Project['kind']): string {
    if (kind === 'product') return 'fa-solid fa-cube';
    if (kind === 'company') return 'fa-solid fa-building';
    return 'fa-solid fa-briefcase';
  }

  open(p: Project) {
    if (typeof document !== 'undefined' && !this.selectedId()) {
      this.lastFocused = document.activeElement as HTMLElement | null;
    }
    this.selectedId.set(p.id);
    queueMicrotask(() => {
      const drawer = this.drawerEl()?.nativeElement;
      const closeBtn = drawer?.querySelector<HTMLElement>('.drawer-close');
      (closeBtn ?? drawer)?.focus();
    });
  }

  close() {
    this.selectedId.set(null);
    const restoreTarget = this.lastFocused;
    this.lastFocused = null;
    if (restoreTarget && typeof restoreTarget.focus === 'function') {
      queueMicrotask(() => restoreTarget.focus());
    }
  }

  neighbor(delta: number): Project {
    const idx = this.selectedIndex();
    const len = this.show.length;
    return this.show[(idx + delta + len) % len];
  }

  step(delta: number) {
    this.selectedId.set(this.neighbor(delta).id);
  }

  playMedia(e: Event) {
    const card = e.currentTarget as HTMLElement;
    const v = card.querySelector('video');
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    card.classList.add('is-playing');
    const p = v.play();
    if (p) p.catch(() => card.classList.remove('is-playing'));
  }

  pauseMedia(e: Event) {
    const card = e.currentTarget as HTMLElement;
    const v = card.querySelector('video');
    card.classList.remove('is-playing');
    if (v && !card.classList.contains('in-view')) v.pause();
  }

  ngAfterViewInit() {
    const el = this.host.nativeElement as HTMLElement;
    this.observeSpotlightVideos();

    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    this.mm = gsap.matchMedia();
    this.mm.add('(prefers-reduced-motion: no-preference)', () => {
      el.querySelectorAll('.work-spread').forEach((spread) => {
        gsap.from(spread, {
          y: 36,
          autoAlpha: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: { trigger: spread, start: 'top 84%', once: true },
        });
      });
    });
  }

  private observeSpotlightVideos() {
    this.videoObserver?.disconnect();
    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return;

    const el = this.host.nativeElement as HTMLElement;
    const spreads = Array.from(el.querySelectorAll<HTMLElement>('.work-spread'));
    if (!spreads.length) return;

    this.videoObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const card = entry.target as HTMLElement;
          const v = card.querySelector('video');
          if (!v) continue;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            card.classList.add('in-view', 'is-playing');
            v.muted = true;
            v.defaultMuted = true;
            v.playsInline = true;
            const p = v.play();
            if (p) p.catch(() => card.classList.remove('is-playing'));
          } else {
            card.classList.remove('in-view', 'is-playing');
            v.pause();
          }
        }
      },
      { threshold: [0.15, 0.45] }
    );

    spreads.forEach((s) => this.videoObserver?.observe(s));
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(e: KeyboardEvent) {
    if (!this.selected()) return;
    if (e.key === 'Escape') { this.close(); return; }
    if (e.key === 'Tab') {
      const drawer = this.drawerEl()?.nativeElement;
      if (!drawer) return;
      const focusables = Array.from(
        drawer.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"]),video[controls]')
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === drawer)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    const rtl = this.lang() === 'ar';
    if (e.key === 'ArrowRight') this.step(rtl ? -1 : 1);
    if (e.key === 'ArrowLeft') this.step(rtl ? 1 : -1);
  }

  ngOnDestroy() {
    this.videoObserver?.disconnect();
    this.mm?.revert();
    if (typeof document !== 'undefined') document.body.style.overflow = '';
  }
}
