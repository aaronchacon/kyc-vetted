import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { LOCALES, Locale } from './locale.model';

const STORAGE_KEY = 'kyc-vetted-locale';
const DEFAULT_LOCALE: Locale = Locale.English;

/** Client-side locale switching. English default, choice persisted. */
@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly doc = inject(DOCUMENT);

  readonly locale = signal<Locale>(this.restore());

  /** The language the toggle would switch to. */
  readonly nextLocale = computed<Locale>(() =>
    this.locale() === Locale.English ? Locale.Spanish : Locale.English,
  );

  constructor() {
    effect(() => (this.doc.documentElement.lang = this.locale()));
  }

  toggle(): void {
    const next = this.nextLocale();
    this.locale.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable — the toggle still works in-session.
    }
  }

  private restore(): Locale {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return (LOCALES as readonly string[]).includes(stored ?? '')
        ? (stored as Locale)
        : DEFAULT_LOCALE;
    } catch {
      return DEFAULT_LOCALE;
    }
  }
}
