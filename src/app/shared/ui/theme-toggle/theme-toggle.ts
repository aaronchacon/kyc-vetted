import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Theme, ThemeService } from '../../../core/services/theme.service';

const TARGET_ARIA_LABELS: Record<Theme, string> = {
  [Theme.Light]: 'Switch to light theme',
  [Theme.Dark]: 'Switch to dark theme',
};

/** Sun/moon button; sets the user's global theme preference. */
@Component({
  selector: 'app-theme-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.scss',
})
export class ThemeToggle {
  private readonly theme = inject(ThemeService);

  protected readonly isDark = this.theme.isDark;
  protected readonly ariaLabel = computed(() => TARGET_ARIA_LABELS[this.theme.nextTheme()]);

  protected toggle(): void {
    this.theme.toggle();
  }
}
