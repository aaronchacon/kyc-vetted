import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { injectTexts } from '../../../core/i18n/i18n';
import { Theme, ThemeService } from '../../../core/services/theme.service';
import { LanguageToggle } from '../../../shared/ui/language-toggle/language-toggle';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';
import { CONSOLE_I18N, type ConsoleNavKey } from '../console.i18n';

interface ConsoleNavItem {
  key: ConsoleNavKey;
  icon: string;
  /** Cases and the audit log are functional; the rest set the scene. */
  link: string | null;
  /** Match the route exactly when highlighting (for the index route). */
  exact: boolean;
}

const CONSOLE_NAV: ConsoleNavItem[] = [
  { key: 'cases', icon: '▤', link: '/admin', exact: true },
  { key: 'screening', icon: '◎', link: null, exact: false },
  { key: 'reports', icon: '▥', link: null, exact: false },
  { key: 'audit', icon: '≡', link: '/admin/audit', exact: false },
  { key: 'settings', icon: '⚙', link: null, exact: false },
];

/**
 * Compliance console shell: dark surface with a left navigation rail.
 * The console's design default is dark; a user toggle preference wins.
 */
@Component({
  selector: 'app-console-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LanguageToggle, ThemeToggle],
  templateUrl: './console-layout.html',
  styleUrl: './console-layout.scss',
})
export class ConsoleLayout {
  protected readonly text = injectTexts(CONSOLE_I18N);

  protected readonly navItems = CONSOLE_NAV;

  constructor() {
    const theme = inject(ThemeService);
    theme.surfaceDefault.set(Theme.Dark);
    inject(DestroyRef).onDestroy(() => theme.surfaceDefault.set(Theme.Light));
  }
}
