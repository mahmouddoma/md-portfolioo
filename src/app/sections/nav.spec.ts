import { TestBed } from '@angular/core/testing';
import { I18n } from '../core/i18n.service';
import { Nav } from './nav';

describe('Nav', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nav],
    }).compileComponents();
  });

  it('renders native anchor links with href attributes for keyboard navigation', () => {
    const fixture = TestBed.createComponent(Nav);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    const hrefs = Array.from(el.querySelectorAll('header a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['#top', '#work', '#sys', '#about', '#contact']);
  });

  it('opens and closes the mobile navigation menu and responds to Escape', () => {
    const fixture = TestBed.createComponent(Nav);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const menuBtn = el.querySelector<HTMLButtonElement>('.menu-btn')!;

    expect(menuBtn.getAttribute('aria-expanded')).toBe('false');
    expect(el.querySelector('#mobile-nav-menu')).toBeNull();

    menuBtn.click();
    fixture.detectChanges();
    expect(menuBtn.getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelector('#mobile-nav-menu')).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(menuBtn.getAttribute('aria-expanded')).toBe('false');
    expect(el.querySelector('#mobile-nav-menu')).toBeNull();
  });

  it('toggles language via the language button', () => {
    const fixture = TestBed.createComponent(Nav);
    const i18n = TestBed.inject(I18n);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const langBtn = el.querySelector<HTMLButtonElement>('.lang')!;

    expect(i18n.lang()).toBe('en');
    langBtn.click();
    fixture.detectChanges();
    expect(i18n.lang()).toBe('ar');
  });
});
