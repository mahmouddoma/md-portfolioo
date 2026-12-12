import { TestBed } from '@angular/core/testing';
import { I18n } from '../core/i18n.service';
import { Showcase } from './showcase';

describe('Showcase', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Showcase],
    }).compileComponents();
  });

  it('filters projects by category', () => {
    const fixture = TestBed.createComponent(Showcase);
    const comp = fixture.componentInstance;
    fixture.detectChanges();

    const allCount = comp.filtered().length;
    expect(allCount).toBeGreaterThan(0);

    comp.filter.set('product');
    fixture.detectChanges();
    expect(comp.filtered().every((p) => p.kind === 'product')).toBe(true);
    expect(comp.filtered().length).toBeLessThan(allCount);
  });

  it('uses metadata preloading for spotlight and archive videos instead of auto', () => {
    const fixture = TestBed.createComponent(Showcase);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const videos = Array.from(el.querySelectorAll<HTMLVideoElement>('.work-spread video, .archive-preview video'));

    expect(videos.length).toBeGreaterThan(0);
    expect(videos.every((v) => v.getAttribute('preload') === 'metadata')).toBe(true);
  });

  it('splits All view into flagship spotlights and archive index', () => {
    const fixture = TestBed.createComponent(Showcase);
    const comp = fixture.componentInstance;
    fixture.detectChanges();

    expect(comp.spotlight().length).toBe(4);
    expect(comp.archive().length).toBe(comp.show.length - 4);
    expect(comp.previewProject()?.id).toBe(comp.archive()[0].id);

    comp.setFilter('product');
    fixture.detectChanges();
    expect(comp.archive().length).toBe(0);
    expect(comp.spotlight().every((p) => p.kind === 'product')).toBe(true);
  });

  it('opens the modal drawer, navigates with arrows in LTR/RTL, and closes on Escape', () => {
    const fixture = TestBed.createComponent(Showcase);
    const comp = fixture.componentInstance;
    const i18n = TestBed.inject(I18n);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const first = comp.show[0];
    const second = comp.show[1];
    comp.open(first);
    fixture.detectChanges();

    const dialog = el.querySelector('[role="dialog"][aria-modal="true"]');
    expect(dialog).not.toBeNull();
    expect(comp.selected()?.id).toBe(first.id);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(comp.selected()?.id).toBe(second.id);

    i18n.lang.set('ar');
    fixture.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(comp.selected()?.id).toBe(first.id);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(comp.selected()).toBeNull();
    expect(el.querySelector('[role="dialog"]')).toBeNull();
  });
});
