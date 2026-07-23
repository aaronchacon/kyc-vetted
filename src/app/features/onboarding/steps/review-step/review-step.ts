import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { AgtSummary, injectAgent } from '@ng-agentic/core';
import { createSummaryTransport } from '../../../../core/agent/transports';
import { CaseService } from '../../../../core/services/case.service';
import { COUNTRIES, countryLabel } from '../../../../core/data/countries.const';
import { injectTexts } from '../../../../core/i18n/i18n';
import { LocaleService } from '../../../../core/i18n/locale.service';
import { snapshotFromLiveCase } from '../../../../core/models/case-snapshot';
import { FIELD_KEYS, type FieldKey } from '../../../../core/models/case.model';
import { ProvenanceChip } from '../../../../shared/ui/provenance-chip/provenance-chip';
import { STEPS_I18N } from '../steps.i18n';

@Component({
  selector: 'app-review-step',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgtSummary, ProvenanceChip],
  templateUrl: './review-step.html',
  styleUrl: './review-step.scss',
})
export class ReviewStep {
  private readonly caseSvc = inject(CaseService);
  private readonly locale = inject(LocaleService).locale;

  /** Real case data — the summary narrates exactly what the form holds. */
  private readonly snapshot = computed(() =>
    snapshotFromLiveCase(
      this.caseSvc.caseId,
      this.caseSvc.fields(),
      this.caseSvc.riskScore(),
      this.locale(),
    ),
  );

  private readonly summary = injectAgent({
    transport: createSummaryTransport(this.snapshot, this.locale),
  });

  readonly submitted = output<void>();
  readonly back = output<void>();

  protected readonly text = injectTexts(STEPS_I18N);
  protected readonly fields = this.caseSvc.fields;
  protected readonly fieldKeys = FIELD_KEYS;

  /** Values ready for display — the country code resolves to a localized label. */
  protected readonly displayValues = computed(() => {
    const fields = this.fields();
    const locale = this.locale();
    return Object.fromEntries(
      FIELD_KEYS.map((key) => {
        let value = fields[key].value;
        if (key === 'country' && value) {
          const country = COUNTRIES.find((c) => c.code === value);
          if (country) value = countryLabel(country, locale);
        }
        return [key, value];
      }),
    ) as Record<FieldKey, string>;
  });

  private readonly lastAgentMessage = computed(() => {
    const msgs = this.summary.messages();
    return [...msgs].reverse().find((m) => m.role === 'agent');
  });

  protected readonly summaryContent = computed(() => this.lastAgentMessage()?.content ?? '');
  protected readonly summaryStreaming = computed(() => this.lastAgentMessage()?.streaming ?? false);
  protected readonly summaryLoading = computed(
    () => this.summary.isRunning() && !this.summaryContent(),
  );

  constructor() {
    this.summary.send('Summarize this case');
  }

  protected regenerate(): void {
    this.summary.reset();
    this.summary.send('Summarize this case');
  }

  protected submit(): void {
    this.caseSvc.submit();
    this.submitted.emit();
  }
}
