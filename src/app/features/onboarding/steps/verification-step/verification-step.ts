import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { AgtPlan, type AgentStore } from '@ng-agentic/core';
import { CaseService } from '../../../../core/services/case.service';
import { injectTexts } from '../../../../core/i18n/i18n';
import { STEPS_I18N } from '../steps.i18n';

@Component({
  selector: 'app-verification-step',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgtPlan],
  templateUrl: './verification-step.html',
  styleUrl: './verification-step.scss',
})
export class VerificationStep {
  protected readonly text = injectTexts(STEPS_I18N);

  readonly extraction = input.required<AgentStore>();
  readonly next = output<void>();
  readonly back = output<void>();

  constructor() {
    inject(CaseService).riskScore.set(18);
  }
}
