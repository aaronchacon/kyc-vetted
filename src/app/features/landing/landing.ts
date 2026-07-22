import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injectTexts } from '../../core/i18n/i18n';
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
  protected readonly text = injectTexts(LANDING_I18N);

  constructor() {
    inject(ThemeService).surfaceDefault.set(Theme.Light);
  }
}
