import { inject } from '@angular/core';
import { I18n } from './i18n.service';
import { T } from '../data';

/** Shared helpers for section components. */
export abstract class SectionBase {
  protected i18n = inject(I18n);
  protected T = T;
  protected t = (o: Record<'en' | 'ar', string>) => this.i18n.t(o);
  protected pad = (n: number) => String(n + 1).padStart(2, '0');
}
