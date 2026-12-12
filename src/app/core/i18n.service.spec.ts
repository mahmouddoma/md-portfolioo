import { TestBed } from '@angular/core/testing';
import { I18n } from './i18n.service';
import { T } from '../data';

describe('I18n', () => {
  let service: I18n;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(I18n);
    TestBed.flushEffects();
  });

  it('defaults to English LTR and sets document metadata', () => {
    expect(service.lang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dir).toBe('ltr');
    expect(document.title).toBe(T.nav.pageTitle.en);
  });

  it('switches to Arabic RTL and updates document metadata on toggle', () => {
    service.toggle();
    TestBed.flushEffects();

    expect(service.lang()).toBe('ar');
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.title).toBe(T.nav.pageTitle.ar);
    expect(service.t(T.nav.work)).toBe(T.nav.work.ar);
  });
});
