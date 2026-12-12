import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { prefersReducedMotion } from '../core/env';
import { SectionBase } from '../core/section';
import { UiState } from '../core/ui-state.service';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './hero.scss',
  template: `
  <section class="hero" id="top" [class.hero--fb]="!ui.gl()">
    @if (ui.gl()) {
      <div class="hero-ui ui">
        <div class="hero-bottom">
          <div class="hero-stack">
            <div class="hero-loc hero-meta">
              <span class="loc-live">
                <i class="fa-solid fa-globe loc-icon" aria-hidden="true"></i>
                <span>{{ t(T.about.status) }}</span>
              </span>
              <span class="loc-sep" aria-hidden="true"></span>
              <span class="loc-city">
                <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                <span>{{ t(T.hero.city) }}</span>
              </span>
            </div>

            <h1 class="hero-name"><span class="mask"><span>{{ t(T.hero.name) }}</span></span></h1>

            <p class="hero-tag hero-meta">{{ t(T.hero.tag) }}</p>

            <div class="hero-actions hero-meta">
              <button type="button" class="hero-cta primary" (click)="go('work')">
                <span>{{ t(T.hero.ctaWork) }}</span>
                <span class="cta-arrow" aria-hidden="true">↓</span>
              </button>
              <button type="button" class="hero-cta ghost" (click)="go('contact')">
                <span>{{ t(T.hero.ctaContact) }}</span>
              </button>
            </div>
          </div>

          <div class="hero-rail">
            <div class="hint">{{ t(T.hero.hint) }}</div>

            <button type="button" class="hero-scroll" (click)="go('work')">
              <span>{{ t(T.hero.scroll) }}</span>
              <span class="scroll-line" aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </div>
    } @else {
      <div class="hero-fb">
        <div class="fb-photo"><img src="img/me.jpg" [alt]="t(T.hero.name)" /></div>
        <div class="hero-text">
          <div class="hero-loc">
            <span class="loc-live">
              <i class="fa-solid fa-globe loc-icon" aria-hidden="true"></i>
              <span>{{ t(T.about.status) }}</span>
            </span>
            <span class="loc-sep" aria-hidden="true"></span>
            <span class="loc-city">
              <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
              <span>{{ t(T.hero.city) }}</span>
            </span>
          </div>
          <h1>{{ t(T.hero.name) }}</h1>
          <p>{{ t(T.hero.tag) }}</p>
          <div class="hero-actions">
            <button type="button" class="hero-cta primary" (click)="go('work')">
              <span>{{ t(T.hero.ctaWork) }}</span>
              <span class="cta-arrow" aria-hidden="true">↓</span>
            </button>
            <button type="button" class="hero-cta ghost" (click)="go('contact')">
              <span>{{ t(T.hero.ctaContact) }}</span>
            </button>
          </div>
        </div>
      </div>
    }
  </section>`,
})
export class Hero extends SectionBase {
  ui = inject(UiState);

  go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}
