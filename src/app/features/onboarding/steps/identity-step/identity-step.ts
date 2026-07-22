import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
  signal,
} from '@angular/core';
import { CaseService } from '../../../../core/services/case.service';
import { COUNTRIES, countryLabel } from '../../../../core/data/countries.const';
import { injectTexts } from '../../../../core/i18n/i18n';
import { LocaleService } from '../../../../core/i18n/locale.service';
import { STEPS_I18N } from '../steps.i18n';

@Component({
  selector: 'app-identity-step',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './identity-step.html',
  styleUrl: './identity-step.scss',
})
export class IdentityStep {
  private readonly caseSvc = inject(CaseService);

  protected readonly text = injectTexts(STEPS_I18N);
  protected readonly locale = inject(LocaleService).locale;
  protected readonly countries = COUNTRIES;
  protected readonly countryLabel = countryLabel;

  protected readonly name = signal(this.caseSvc.fields().fullName.value);
  protected readonly email = signal(this.caseSvc.fields().email.value);
  /** ISO country code — the label is resolved per locale at render time. */
  protected readonly country = signal(this.caseSvc.fields().country.value);

  protected readonly valid = computed(
    () => this.name().trim().length > 2 && /.+@.+\..+/.test(this.email()) && this.country() !== '',
  );

  readonly next = output<void>();

  protected continueNext(): void {
    this.caseSvc.setHuman('fullName', this.name().trim());
    this.caseSvc.setHuman('email', this.email().trim());
    this.caseSvc.setHuman('country', this.country());
    this.next.emit();
  }
}
