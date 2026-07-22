import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injectTexts } from '../../core/i18n/i18n';
import { LocaleService } from '../../core/i18n/locale.service';
import { Theme, ThemeService } from '../../core/services/theme.service';
import { LanguageToggle } from '../../shared/ui/language-toggle/language-toggle';
import { ThemeToggle } from '../../shared/ui/theme-toggle/theme-toggle';
import { LANDING_I18N } from './landing.i18n';

@Component({
  selector: 'app-landing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LanguageToggle, ThemeToggle],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class LandingPage {
  private readonly localeService = inject(LocaleService);

  protected readonly text = injectTexts(LANDING_I18N);

  /** Today, in classic stamp format (DD MMM YYYY), localized. */
  protected readonly stampDate = computed(() => {
    const parts = new Intl.DateTimeFormat(this.localeService.locale(), {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).formatToParts(new Date());
    const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    const month = part('month').replace('.', '').toUpperCase();
    return `${part('day')} ${month} ${part('year')}`;
  });

  constructor() {
    inject(ThemeService).surfaceDefault.set(Theme.Light);
  }
}
