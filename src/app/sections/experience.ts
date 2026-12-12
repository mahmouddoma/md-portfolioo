import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, ViewEncapsulation, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../core/env';
import { SectionBase } from '../core/section';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './experience.scss',
  template: `
  <section class="exp" id="exp">
    <div class="exp-head">
      <div class="exp-copy">
        <div class="exp-label">{{ t(T.exp.label) }}</div>
        <h2 class="sec-title">{{ t(T.exp.title) }}</h2>
        <p class="exp-sub">{{ t(T.exp.sub) }}</p>
      </div>
      <div class="exp-badge">
        <span class="badge-dot" aria-hidden="true"></span>
        <span>{{ t(T.exp.badge) }}</span>
      </div>
    </div>

    <div class="journey">
      <div class="journey-rail" aria-hidden="true">
        <div class="journey-track"></div>
        <div class="journey-progress"></div>
      </div>

      <ol class="journey-list">
        @for (x of T.exp.items; track x.id; let i = $index; let last = $last) {
          <li class="stop" [class.is-alt]="i % 2 === 1" [class.is-active]="x.active" [class.is-current]="last">
            <div class="stop-era" aria-hidden="true">
              <span class="era-year" dir="ltr">{{ x.year }}</span>
              <span class="era-when">{{ t(x.when) }}</span>
            </div>

            <div class="stop-node" aria-hidden="true">
              <span class="node-ring">
                <span class="node-core"></span>
              </span>
            </div>

            <article class="stop-card">
              <div class="card-top">
                <div class="card-meta">
                  <i [class]="x.icon + ' card-icon'" aria-hidden="true"></i>
                  <span class="card-when">{{ t(x.when) }}</span>
                </div>
                <span class="card-status" [class.live]="x.active">
                  @if (x.active) { <span class="live-dot" aria-hidden="true"></span> }
                  <span>{{ t(x.status) }}</span>
                </span>
              </div>

              <h3 class="card-role">{{ t(x.role) }}</h3>
              <div class="card-org">{{ t(x.org) }}</div>
              <p class="card-desc">{{ t(x.d) }}</p>

              <div class="chips card-tags">
                @for (tag of x.tags; track tag) {
                  <span>{{ tag }}</span>
                }
              </div>
            </article>
          </li>
        }
      </ol>
    </div>
  </section>`,
})
export class Experience extends SectionBase implements AfterViewInit, OnDestroy {
  private host = inject(ElementRef<HTMLElement>);
  private mm?: gsap.MatchMedia;

  ngAfterViewInit() {
    const el = this.host.nativeElement as HTMLElement;
    const stops = el.querySelectorAll<HTMLElement>('.stop');
    const progress = el.querySelector<HTMLElement>('.journey-progress');

    this.mm = gsap.matchMedia();
    this.mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top',
            scrollTrigger: {
              trigger: el.querySelector('.journey'),
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: true,
            },
          }
        );
      }

      stops.forEach((stop) => {
        const card = stop.querySelector('.stop-card');
        const era = stop.querySelector('.stop-era');

        if (card) {
          gsap.from(card, {
            y: 28,
            autoAlpha: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: { trigger: stop, start: 'top 84%', once: true },
          });
        }

        if (era) {
          gsap.from(era, {
            y: 16,
            autoAlpha: 0,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: { trigger: stop, start: 'top 84%', once: true },
          });
        }

        ScrollTrigger.create({
          trigger: stop,
          start: 'top 74%',
          onEnter: () => stop.classList.add('is-reached'),
          onLeaveBack: () => stop.classList.remove('is-reached'),
        });
      });
    });

    if (prefersReducedMotion()) {
      stops.forEach((s) => s.classList.add('is-reached'));
    }
  }

  ngOnDestroy() {
    this.mm?.revert();
  }
}
