import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, ViewEncapsulation, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../core/env';
import { SectionBase } from '../core/section';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './contact.scss',
  template: `
  <section class="contact" id="contact">
    <div class="contact-grid">
      <div class="contact-lead">
        <div class="contact-kicker">
          <span class="kicker-label">{{ t(T.contact.label) }}</span>
          <span class="kicker-pill">
            <span class="pill-dot" aria-hidden="true"></span>
            <span>{{ t(T.about.status) }}</span>
          </span>
        </div>

        <h2 class="big">
          <span class="fill">{{ t(T.contact.big1) }}</span><br />
          <span class="fill">{{ t(T.contact.big2) }}</span>
        </h2>

        <p class="contact-sub">{{ t(T.contact.sub) }}</p>
      </div>

      <div class="contact-panel">
        <div class="panel-group">
          <div class="panel-kicker">{{ t(T.contact.direct) }}</div>

          <a class="channel channel-primary" [href]="wa" target="_blank" rel="noopener noreferrer">
            <div class="ch-copy">
              <span class="ch-label">{{ t(T.contact.wa) }} · {{ t(T.contact.waSub) }}</span>
              <span class="ch-val" dir="ltr">01093430526</span>
            </div>
            <span class="ch-arrow" aria-hidden="true">↗</span>
          </a>

          <div class="channel channel-mail">
            <a class="ch-main" [href]="mail">
              <div class="ch-copy">
                <span class="ch-label">{{ t(T.contact.mail) }}</span>
                <span class="ch-val" dir="ltr">{{ email }}</span>
              </div>
            </a>
            <button
              type="button"
              class="copy-btn"
              [class.is-copied]="copied()"
              (click)="copyEmail()"
              aria-live="polite"
              [attr.aria-label]="copied() ? t(T.contact.copied) : t(T.contact.copy)">
              {{ copied() ? t(T.contact.copied) : t(T.contact.copy) }}
            </button>
          </div>
        </div>

        <div class="panel-group">
          <div class="panel-kicker">{{ t(T.contact.profiles) }}</div>
          <div class="profile-grid">
            <a class="profile-link" [href]="linkedin" target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span>
              <span class="ch-arrow" aria-hidden="true">↗</span>
            </a>
            <a class="profile-link" [href]="github" target="_blank" rel="noopener noreferrer">
              <span>GitHub</span>
              <span class="ch-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="panel-foot">
          <span class="foot-loc">{{ t(T.contact.loc) }}</span>
        </div>
      </div>
    </div>

    <footer class="contact-foot">
      <span>© 2026 Mahmoud Doma</span>
    </footer>
  </section>`,
})
export class Contact extends SectionBase implements AfterViewInit, OnDestroy {
  readonly email = 'devdoma2002@gmail.com';
  readonly wa = 'https://wa.me/201093430526';
  readonly mail = 'mailto:devdoma2002@gmail.com';
  readonly linkedin = 'https://www.linkedin.com/in/mahmoud-doma-4520a222a/';
  readonly github = 'https://github.com/mahmouddoma';

  copied = signal(false);

  private host = inject(ElementRef<HTMLElement>);
  private mm?: gsap.MatchMedia;
  private copyTimer?: ReturnType<typeof setTimeout>;

  copyEmail() {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(this.email).then(() => this.markCopied()).catch(() => this.fallbackCopy());
    } else {
      this.fallbackCopy();
    }
  }

  private fallbackCopy() {
    const ta = document.createElement('textarea');
    ta.value = this.email;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); this.markCopied(); } catch { /* ignore */ }
    document.body.removeChild(ta);
  }

  private markCopied() {
    this.copied.set(true);
    clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => this.copied.set(false), 1800);
  }

  ngAfterViewInit() {
    const el = this.host.nativeElement as HTMLElement;
    this.mm = gsap.matchMedia();
    this.mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el.querySelectorAll('.fill'),
        { backgroundSize: '0% 100%' },
        {
          backgroundSize: '100% 100%',
          ease: 'none',
          scrollTrigger: { trigger: el.querySelector('.contact'), start: 'top 85%', end: 'top 20%', scrub: true },
        }
      );
      gsap.from(el.querySelector('.contact-panel'), {
        y: 26,
        autoAlpha: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: el.querySelector('.contact-panel'), start: 'top 86%', once: true },
      });
    });
    if (prefersReducedMotion()) {
      el.querySelectorAll<HTMLElement>('.fill').forEach((f) => (f.style.backgroundSize = '100% 100%'));
    }
  }

  ngOnDestroy() {
    this.mm?.revert();
    clearTimeout(this.copyTimer);
  }
}
