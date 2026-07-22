import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { AgenticThemeService } from '@ng-agentic/core';

/** Visual themes. Use these members — never raw 'light'/'dark' literals. */
export const Theme = {
  Light: 'light',
  Dark: 'dark',
} as const;
export type Theme = (typeof Theme)[keyof typeof Theme];

export const THEMES: readonly Theme[] = Object.values(Theme);

const STORAGE_KEY = 'kyc-vetted-theme';

/**
 * App theme with per-surface defaults and a global user override.
 *
 * Each layout declares its design default (wizard/landing → light, console →
 * dark). If the user ever touches the toggle, their preference wins
 * everywhere and persists across sessions.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly agenticTheme = inject(AgenticThemeService);

  /** Explicit user choice; `null` until the toggle is first used. */
  private readonly preference = signal<Theme | null>(this.restore());

  /** Design default of the currently active surface. */
  readonly surfaceDefault = signal<Theme>(Theme.Light);

  readonly effective = computed<Theme>(() => this.preference() ?? this.surfaceDefault());

  readonly isDark = computed(() => this.effective() === Theme.Dark);

  /** The theme the toggle would switch to. */
  readonly nextTheme = computed<Theme>(() => (this.isDark() ? Theme.Light : Theme.Dark));

  constructor() {
    effect(() => this.agenticTheme.toggleDarkMode(this.isDark()));
  }

  toggle(): void {
    const next = this.nextTheme();
    this.preference.set(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable — the toggle still works in-session.
    }
  }

  private restore(): Theme | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return (THEMES as readonly string[]).includes(stored ?? '') ? (stored as Theme) : null;
    } catch {
      return null;
    }
  }
}
