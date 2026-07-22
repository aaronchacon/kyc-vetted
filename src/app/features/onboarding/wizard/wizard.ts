import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AgtChat, AgtSidebar, injectAgent } from '@ng-agentic/core';
import { ASSISTANT_SUGGESTIONS } from '../../../core/agent/fixtures/assistant.fixture';
import { ASSISTANT_TRANSPORT, EXTRACTION_TRANSPORT } from '../../../core/agent/transports';
import { injectTexts } from '../../../core/i18n/i18n';
import { Theme, ThemeService } from '../../../core/services/theme.service';
import { LanguageToggle } from '../../../shared/ui/language-toggle/language-toggle';
import { ThemeToggle } from '../../../shared/ui/theme-toggle/theme-toggle';
import { IdentityStep } from '../steps/identity-step/identity-step';
import { DocumentStep } from '../steps/document-step/document-step';
import { VerificationStep } from '../steps/verification-step/verification-step';
import { ReviewStep } from '../steps/review-step/review-step';
import { WIZARD_I18N } from './wizard.i18n';

/**
 * Onboarding wizard. Owns the agent stores (assistant + extraction) so their
 * state survives step changes; steps receive them as inputs.
 */
@Component({
  selector: 'app-wizard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    AgtChat,
    AgtSidebar,
    LanguageToggle,
    ThemeToggle,
    IdentityStep,
    DocumentStep,
    VerificationStep,
    ReviewStep,
  ],
  templateUrl: './wizard.html',
  styleUrl: './wizard.scss',
})
export class WizardPage {
  protected readonly text = injectTexts(WIZARD_I18N);
  protected readonly assistantSuggestions = injectTexts(ASSISTANT_SUGGESTIONS);

  protected readonly step = signal(0);
  protected readonly done = signal(false);
  protected readonly assistantOpen = signal(false);

  /** Wizard-owned stores: persist across step mount/unmount. */
  protected readonly assistant = injectAgent({
    transport: inject(ASSISTANT_TRANSPORT),
  });
  protected readonly extraction = injectAgent({
    transport: inject(EXTRACTION_TRANSPORT),
  });

  constructor() {
    inject(ThemeService).surfaceDefault.set(Theme.Light);
  }

  protected next(): void {
    if (this.step() < 3) this.step.update((s) => s + 1);
  }

  protected back(): void {
    if (this.step() > 0) this.step.update((s) => s - 1);
  }

  protected finish(): void {
    this.done.set(true);
  }
}
