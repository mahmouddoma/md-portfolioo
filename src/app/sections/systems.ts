import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewEncapsulation,
  computed,
  inject,
  signal,
} from '@angular/core';
import { gsap } from 'gsap';
import { SectionBase } from '../core/section';
import { PROJECTS, Project } from '../data';

/** NileTronix enterprise work: Interactive Architecture Blueprint (Desktop) + Accordion (Mobile). */
@Component({
  selector: 'app-systems',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: './systems.scss',
  template: `
  <section class="sys" id="sys">
    <div class="sys-head">
      <div class="sys-intro">
        <div class="sys-label" dir="ltr">{{ t(T.sys.label) }}</div>
        <h2 class="sec-title">{{ t(T.sys.title) }}</h2>
        <p class="sub">{{ t(T.sys.sub) }}</p>
      </div>
      <div class="sys-badge">
        <span class="badge-dot" aria-hidden="true"></span>
        <span>{{ t(T.sys.badge) }}</span>
      </div>
    </div>

    <div class="sys-split">
      <!-- Left: Interactive Index (and Mobile Accordion) -->
      <div class="sys-index" role="tablist" aria-orientation="vertical" [attr.aria-label]="t(T.sys.title)">
        @for (p of sys; track p.id; let i = $index) {
          <div class="sys-item" [class.is-active]="activeIndex() === i" [class.is-open]="mobileOpen() === i">
            <button
              type="button"
              role="tab"
              class="sys-tab"
              [id]="'sys-tab-' + p.id"
              [attr.aria-selected]="activeIndex() === i"
              [attr.aria-controls]="'sys-panel-' + p.id"
              (click)="select(i)"
              (keydown)="onKey($event, i)">
              <span class="tab-copy">
                <span class="tab-name">{{ t(p.name) }}</span>
                <span class="tab-role">{{ t(p.role) }}</span>
              </span>
              <span class="tab-ind" aria-hidden="true">
                <svg class="ind-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <svg class="ind-chev" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3.5 6L8 10.5L12.5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </button>

            <!-- Mobile inline accordion body -->
            @if (mobileOpen() === i) {
              <div class="sys-inline" [id]="'sys-panel-m-' + p.id">
                <p class="stage-desc">{{ t(p.desc) }}</p>

                @if (p.constraints) {
                  <div class="sys-constraints">
                    @for (c of p.constraints[lang()]; track c) {
                      <span class="constraint-tag">{{ c }}</span>
                    }
                  </div>
                }

                @if (p.arch) {
                  <div class="mobile-blueprint">
                    <div class="box-kicker">{{ t(T.sys.flow) }}</div>
                    <ol class="mobile-nodes">
                      @for (node of p.arch[lang()]; track node.step; let idx = $index) {
                        <li class="mobile-node">
                          @if (node.tag) {
                            <div class="m-node-top">
                              <span class="node-tag" dir="ltr">{{ node.tag }}</span>
                            </div>
                          }
                          <div class="node-step">{{ node.step }}</div>
                          <div class="node-sub">{{ node.sub }}</div>
                          @if (node.detail) {
                            <p class="m-node-detail">{{ node.detail }}</p>
                          }
                        </li>
                      }
                    </ol>
                  </div>
                }

                <div class="stack-box">
                  <div class="box-kicker">{{ t(T.sys.stack) }}</div>
                  <ul class="stack-list">
                    @for (s of p.stack; track s) { <li>{{ s }}</li> }
                  </ul>
                </div>

                <div class="nda-note m-nda">{{ t(T.sys.nda) }}</div>
              </div>
            }
          </div>
        }
      </div>

      <!-- Right: Sticky Interactive Architecture Blueprint Stage (Desktop) -->
      @if (active(); as p) {
        <div
          class="sys-stage"
          role="tabpanel"
          [id]="'sys-panel-' + p.id"
          [attr.aria-labelledby]="'sys-tab-' + p.id">
          @for (cur of [p]; track cur.id) {
            <div class="stage-inner">
              <div class="stage-top">
                <div class="stage-meta">
                  <i [class]="(cur.icon || 'fa-solid fa-layer-group') + ' stage-icon'" aria-hidden="true"></i>
                  <span class="stage-role">{{ t(cur.role) }}</span>
                </div>
                <span class="stage-org" dir="ltr">NILETRONIX</span>
              </div>

              <h3 class="stage-title">{{ t(cur.name) }}</h3>
              <p class="stage-desc">{{ t(cur.desc) }}</p>

              @if (cur.constraints) {
                <div class="sys-constraints" [attr.aria-label]="t(T.sys.constraints)">
                  @for (c of cur.constraints[lang()]; track c) {
                    <span class="constraint-tag">{{ c }}</span>
                  }
                </div>
              }

              @if (cur.arch) {
                <div class="blueprint-canvas">
                  <div class="bp-grid-bg" aria-hidden="true"></div>

                  <div class="bp-bar">
                    <div class="bp-bar-left">
                      <span class="bp-live-dot" aria-hidden="true"></span>
                      <span class="box-kicker">{{ t(T.sys.flow) }}</span>
                    </div>
                    <span class="bp-hint">{{ t(T.sys.inspectHint) }}</span>
                  </div>

                  <div class="bp-diagram" role="group" [attr.aria-label]="t(T.sys.flow)">
                    @for (node of cur.arch[lang()]; track node.step; let idx = $index; let last = $last) {
                      <button
                        type="button"
                        class="bp-node"
                        [class.is-selected]="selectedNode() === idx"
                        [attr.aria-pressed]="selectedNode() === idx"
                        (click)="selectNode(idx)">
                        @if (node.tag) {
                          <span class="bp-node-head">
                            <span class="node-tag" dir="ltr">{{ node.tag }}</span>
                          </span>
                        }
                        <span class="node-step">{{ node.step }}</span>
                        <span class="node-sub">{{ node.sub }}</span>
                      </button>

                      @if (!last) {
                        <div class="bp-conduit" aria-hidden="true">
                          <span class="conduit-track"></span>
                          <span class="conduit-pulse" [style.animationDelay]="idx * 0.9 + 's'"></span>
                          <svg class="conduit-arrow" width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M3 1.5L7 5L3 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                        </div>
                      }
                    }
                  </div>

                  @if (activeNode(); as node) {
                    <div class="bp-inspector" aria-live="polite">
                      <div class="inspector-head">
                        <span class="inspector-kicker">{{ t(T.sys.nodeFocus) }}</span>
                        <span class="inspector-step" dir="ltr">
                          {{ node.step }}
                        </span>
                      </div>
                      <p class="inspector-detail">{{ node.detail || node.sub }}</p>
                    </div>
                  }
                </div>
              }

              <div class="stage-foot">
                <div class="stack-box">
                  <div class="box-kicker">{{ t(T.sys.stack) }}</div>
                  <ul class="stack-list">
                    @for (s of cur.stack; track s) { <li>{{ s }}</li> }
                  </ul>
                </div>
                <div class="nda-note">{{ t(T.sys.nda) }}</div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  </section>`,
})
export class Systems extends SectionBase implements AfterViewInit, OnDestroy {
  lang = this.i18n.lang;
  sys: Project[] = PROJECTS.filter((p) => p.kind === 'enterprise');
  activeIndex = signal(0);
  selectedNode = signal(0);
  mobileOpen = signal<number | null>(0);

  active = computed(() => this.sys[this.activeIndex()]);
  activeNode = computed(() => {
    const p = this.active();
    const nodes = p?.arch?.[this.lang()];
    if (!nodes?.length) return null;
    return nodes[this.selectedNode()] ?? nodes[0];
  });

  private host = inject(ElementRef<HTMLElement>);
  private mm?: gsap.MatchMedia;

  select(i: number) {
    this.activeIndex.set(i);
    this.selectedNode.set(0);
    this.mobileOpen.update((cur) => (cur === i ? null : i));
  }

  selectNode(idx: number) {
    this.selectedNode.set(idx);
  }

  onKey(e: KeyboardEvent, i: number) {
    const len = this.sys.length;
    let next = -1;
    if (e.key === 'ArrowDown') next = (i + 1) % len;
    else if (e.key === 'ArrowUp') next = (i - 1 + len) % len;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = len - 1;
    if (next === -1) return;
    e.preventDefault();
    this.activeIndex.set(next);
    this.selectedNode.set(0);
    this.mobileOpen.set(next);
    const el = this.host.nativeElement as HTMLElement;
    const target = el.querySelector<HTMLButtonElement>(`#sys-tab-${this.sys[next].id}`);
    target?.focus();
  }

  ngAfterViewInit() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const el = this.host.nativeElement as HTMLElement;
    this.mm = gsap.matchMedia();
    this.mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(el.querySelectorAll('.sys-item'), {
        y: 22,
        autoAlpha: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: el.querySelector('.sys-split'), start: 'top 85%', once: true },
      });
    });
  }

  ngOnDestroy() {
    this.mm?.revert();
  }
}
