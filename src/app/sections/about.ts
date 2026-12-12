import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewEncapsulation,
  computed,
  effect,
  inject,
} from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../core/env';
import { SectionBase } from '../core/section';
import { PROJECTS, SKILL_GROUPS } from '../data';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './about.scss',
  template: `
  <section class="about" id="about">
    <div class="about-inner">
      <header class="about-head">
        <div class="about-head-copy">
          <div class="about-label">{{ t(T.about.label) }}</div>
          <h2 class="sec-title">{{ t(T.about.title) }}</h2>
        </div>

        <div class="about-status">
          <span class="status-dot" aria-hidden="true"></span>
          <span>{{ t(T.about.status) }}</span>
        </div>
      </header>

      <div class="about-rule" aria-hidden="true"></div>

      <div class="about-lead">
        <p class="bio">@for (w of bioWords(); track $index) { <span class="w">{{ w }}</span>{{ ' ' }} }</p>

        <dl class="snap-ledger">
          @for (row of T.about.snap; track row.k.en) {
            <div class="snap-item">
              <dt>{{ t(row.k) }}</dt>
              <dd>{{ t(row.v) }}</dd>
            </div>
          }
        </dl>
      </div>

      <div class="about-rule" aria-hidden="true"></div>

      <div class="stats">
        <div class="stat-item">
          <div class="stat-val-mask">
            <div class="stat-val" dir="ltr">
              <b class="count" data-to="2">0</b><b class="accent-mark">+</b>
            </div>
          </div>
          <span class="stat-label">{{ t(T.about.years) }}</span>
        </div>

        <div class="stat-item">
          <div class="stat-val-mask">
            <div class="stat-val" dir="ltr">
              <b class="count" [attr.data-to]="total">0</b>
            </div>
          </div>
          <span class="stat-label">{{ t(T.about.projects) }}</span>
        </div>

        <div class="stat-item">
          <div class="stat-val-mask">
            <div class="stat-val" dir="ltr">
              <b>AR</b><b class="accent-mark">/</b><b>EN</b>
            </div>
          </div>
          <span class="stat-label">{{ t(T.about.langs) }}</span>
        </div>
      </div>

      <div class="about-rule" aria-hidden="true"></div>

      <div class="skills">
        <div class="skills-head">
          <h4>{{ t(T.about.skillsT) }}</h4>
          <span class="skills-meta" dir="ltr">{{ pad(totalSkills - 1) }}</span>
        </div>

        <div class="skill-rows">
          @for (g of groups; track g.title.en; let i = $index) {
            <div class="skill-row">
              <div class="skill-row-line" aria-hidden="true"></div>
              <div class="skill-row-title">
                <span class="skill-idx" dir="ltr">{{ pad(i) }}</span>
                <div class="skill-name-mask">
                  <h5>{{ t(g.title) }}</h5>
                </div>
              </div>
              <ul class="skill-items">
                @for (s of g.items; track s) {
                  <li class="skill-token">{{ s }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </div>
  </section>`,
})
export class About extends SectionBase implements AfterViewInit, OnDestroy {
  groups = SKILL_GROUPS;
  total = PROJECTS.length;
  totalSkills = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  bioWords = computed(() => this.T.about.bio[this.i18n.lang()].split(' '));

  private host = inject(ElementRef<HTMLElement>);
  private zone = inject(NgZone);
  private mm?: gsap.MatchMedia;
  private bioCtx?: gsap.Context;
  private bioTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    effect(() => {
      this.i18n.lang();
      queueMicrotask(() => {
        clearTimeout(this.bioTimer);
        this.bioTimer = setTimeout(() => {
          this.zone.runOutsideAngular(() => this.buildBio());
        }, 30);
      });
    });
  }

  private buildBio() {
    const el = this.host.nativeElement as HTMLElement;
    this.bioCtx?.revert();
    if (prefersReducedMotion()) return;

    this.bioCtx = gsap.context(() => {
      const words = el.querySelectorAll('.bio .w');
      const bioEl = el.querySelector('.bio');
      if (!words.length || !bioEl) return;

      gsap.fromTo(
        words,
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: bioEl,
            start: 'top 86%',
            end: 'bottom 52%',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );
    }, el);

    ScrollTrigger.refresh();
  }

  ngAfterViewInit() {
    const el = this.host.nativeElement as HTMLElement;

    this.zone.runOutsideAngular(() => {
      this.mm = gsap.matchMedia();
      this.mm.add('(prefers-reduced-motion: no-preference)', () => {
        const isRtl = document.documentElement.dir === 'rtl';

        // Hairline rules draw across on scroll
        el.querySelectorAll<HTMLElement>('.about-rule').forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: rule,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });

        // Header availability status
        const status = el.querySelector('.about-status');
        if (status) {
          gsap.from(status, {
            y: 14,
            autoAlpha: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el.querySelector('.about-head'),
              start: 'top 90%',
              once: true,
            },
          });
        }

        // Snapshot ledger items stagger in cleanly
        const snapItems = el.querySelectorAll('.snap-item');
        if (snapItems.length) {
          gsap.from(snapItems, {
            x: isRtl ? 20 : -20,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el.querySelector('.snap-ledger'),
              start: 'top 88%',
              once: true,
            },
          });
        }

        // Monumental metrics: masked slide-up + smooth count-up
        const statVals = el.querySelectorAll('.stat-val');
        const statLabels = el.querySelectorAll('.stat-label');
        if (statVals.length) {
          const statsTl = gsap.timeline({
            scrollTrigger: {
              trigger: el.querySelector('.stats'),
              start: 'top 90%',
              once: true,
            },
          });

          statsTl.from(statVals, {
            yPercent: 105,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power4.out',
          });

          if (statLabels.length) {
            statsTl.from(
              statLabels,
              {
                y: 12,
                autoAlpha: 0,
                duration: 0.55,
                stagger: 0.1,
                ease: 'power2.out',
              },
              '-=0.55'
            );
          }
        }

        el.querySelectorAll<HTMLElement>('.count').forEach((c) => {
          const to = +(c.dataset['to'] ?? '0');
          const counter = { v: 0 };
          gsap.to(counter, {
            v: to,
            duration: 1.4,
            ease: 'power3.out',
            onUpdate: () => {
              c.textContent = String(Math.round(counter.v));
            },
            scrollTrigger: {
              trigger: el.querySelector('.stats') || c,
              start: 'top 90%',
              once: true,
            },
          });
        });

        // Toolbox editorial rows: hairline draw + masked title + token cascade
        el.querySelectorAll<HTMLElement>('.skill-row').forEach((row) => {
          const line = row.querySelector('.skill-row-line');
          const title = row.querySelector('h5');
          const idx = row.querySelector('.skill-idx');
          const tokens = row.querySelectorAll('.skill-token');

          const rowTl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              once: true,
            },
          });

          if (line) {
            rowTl.fromTo(
              line,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.8, ease: 'power3.inOut' },
              0
            );
          }
          if (idx) {
            rowTl.from(idx, { autoAlpha: 0, y: 10, duration: 0.45, ease: 'power2.out' }, 0.1);
          }
          if (title) {
            rowTl.from(title, { yPercent: 105, duration: 0.65, ease: 'power3.out' }, 0.12);
          }
          if (tokens.length) {
            rowTl.from(
              tokens,
              {
                y: 14,
                autoAlpha: 0,
                stagger: 0.045,
                duration: 0.45,
                ease: 'power2.out',
              },
              0.2
            );
          }
        });
      });
    });

    if (prefersReducedMotion()) {
      el.querySelectorAll<HTMLElement>('.count').forEach((c) => {
        c.textContent = c.dataset['to'] ?? '0';
      });
    }
  }

  ngOnDestroy() {
    clearTimeout(this.bioTimer);
    this.mm?.revert();
    this.bioCtx?.revert();
  }
}
