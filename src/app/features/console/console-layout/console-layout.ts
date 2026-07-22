import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { injectTexts } from '../../../core/i18n/i18n';
import { Theme, ThemeService } from '../../../core/services/theme.service';
import { LanguageToggle } from '../../../shared/ui/language-toggle/language-toggle';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';
import { CONSOLE_I18N, type ConsoleNavKey } from '../console.i18n';

interface ConsoleNavItem {
  key: ConsoleNavKey;
  icon: string;
  /** Only "Cases" is functional in the demo; the rest set the scene. */
  enabled: boolean;
}

const CONSOLE_NAV: ConsoleNavItem[] = [
  { key: 'cases', icon: '▤', enabled: true },
  { key: 'screening', icon: '◎', enabled: false },
  { key: 'reports', icon: '▥', enabled: false },
  { key: 'audit', icon: '≡', enabled: false },
  { key: 'settings', icon: '⚙', enabled: false },
];

/**
 * Compliance console shell: dark surface with a left navigation rail.
 * The console's design default is dark; a user toggle preference wins.
 */
@Component({
  selector: 'app-console-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, LanguageToggle, ThemeToggle],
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
