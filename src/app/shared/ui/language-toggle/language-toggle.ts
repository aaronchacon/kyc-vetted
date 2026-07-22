import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Locale, type Localized } from '../../../core/i18n/i18n';
import { LocaleService } from '../../../core/i18n/locale.service';

/** What the button shows/announces for each TARGET language. */
const TARGET_LABELS: Localized<{ code: string; ariaLabel: string }> = {
  [Locale.English]: { code: 'EN', ariaLabel: 'Switch to English' },
  [Locale.Spanish]: { code: 'ES', ariaLabel: 'Cambiar a español' },
};

/** Shows the TARGET language (like the theme toggle shows the target icon). */
@Component({
  selector: 'app-language-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './language-toggle.html',
  styleUrl: './language-toggle.scss',
})
export class LanguageToggle {
  private readonly localeService = inject(LocaleService);

  protected readonly target = computed(() => TARGET_LABELS[this.localeService.nextLocale()]);

  protected toggle(): void {
    this.localeService.toggle();
  }
}
