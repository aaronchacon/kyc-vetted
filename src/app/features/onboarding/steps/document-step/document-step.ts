import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  type WritableSignal,
} from '@angular/core';
import { AgtPlan, AgtSuggestion, type AgentStore } from '@ng-agentic/core';
import { CaseService } from '../../../../core/services/case.service';
import { injectTexts } from '../../../../core/i18n/i18n';
import { EXTRACTED, type ExtractedKey } from '../../../../core/agent/fixtures/extraction.fixture';
import { STEPS_I18N } from '../steps.i18n';

interface FieldState {
  key: ExtractedKey;
  suggestion: string;
  confidence: number;
  value: WritableSignal<string>;
  accepted: WritableSignal<boolean>;
}

@Component({
  selector: 'app-document-step',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgtPlan, AgtSuggestion],
  templateUrl: './document-step.html',
  styleUrl: './document-step.scss',
})
export class DocumentStep {
  private readonly caseSvc = inject(CaseService);

  protected readonly text = injectTexts(STEPS_I18N);

  /** Wizard-owned store, so the trace survives step changes. */
  readonly extraction = input.required<AgentStore>();
  readonly next = output<void>();
  readonly back = output<void>();

  protected readonly started = signal(false);

  protected readonly suggestionsReady = computed(
    () => this.started() && !this.extraction().isRunning() && this.extraction().plan().length > 0,
  );

  /** Every field must be explicitly resolved — accepted or typed by hand. */
  protected readonly allFieldsResolved = computed(() =>
    this.fieldStates.every((field) => field.accepted() || field.value().trim().length > 0),
  );

  protected readonly canContinue = computed(
    () => this.suggestionsReady() && this.allFieldsResolved(),
  );

  protected readonly fieldStates: FieldState[] = (Object.keys(EXTRACTED) as ExtractedKey[]).map(
    (key) => ({
      key,
      suggestion: EXTRACTED[key].value,
      confidence: EXTRACTED[key].confidence,
      value: signal(''),
      accepted: signal(false),
    }),
  );

  constructor() {
    // Sync each suggestion's state into the case record: accepting an AI
    // value marks it 'ai'; editing it afterwards flips provenance to 'human'.
    for (const f of this.fieldStates) {
      let wasAccepted = false;
      effect(() => {
        const accepted = f.accepted();
        const value = f.value();
        if (accepted) {
          wasAccepted = true;
          if (value === f.suggestion) {
            this.caseSvc.applyAi(f.key, value, f.confidence);
          } else {
            this.caseSvc.setHuman(f.key, value);
          }
        } else if (wasAccepted) {
          this.caseSvc.setHuman(f.key, '');
        }
      });
    }
  }

  protected start(): void {
    this.started.set(true);
    this.extraction().send('Extract fields from the uploaded document');
  }
}
