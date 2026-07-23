import {
  ChangeDetectionStrategy,
  Component,
  type OnInit,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { AgtApproval, AgtChat, AgtSummary, AgtToolCall, injectAgent } from '@ng-agentic/core';
import {
  createApprovalTransport,
  createCaseChatTransport,
  createSummaryTransport,
} from '../../../core/agent/transports';
import { buildCaseChatSuggestions } from '../../../core/agent/fixtures/case-chat.fixture';
import { injectTexts } from '../../../core/i18n/i18n';
import { LocaleService } from '../../../core/i18n/locale.service';
import { CaseDecisionsService } from '../../../core/services/case-decisions.service';
import { CaseService } from '../../../core/services/case.service';
import {
  snapshotFromLiveCase,
  snapshotFromRow,
} from '../../../core/models/case-snapshot';
import {
  CaseStatus,
  type CaseDecision,
  type CaseRow,
} from '../../../core/models/case.model';
import { CONSOLE_I18N } from '../console.i18n';

@Component({
  selector: 'app-case-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgtApproval, AgtChat, AgtSummary, AgtToolCall],
  templateUrl: './case-detail.html',
  styleUrl: './case-detail.scss',
})
export class CaseDetail implements OnInit {
  private readonly caseSvc = inject(CaseService);
  private readonly decisionsSvc = inject(CaseDecisionsService);
  private readonly locale = inject(LocaleService).locale;

  protected readonly text = injectTexts(CONSOLE_I18N);

  readonly row = input.required<CaseRow>();
  readonly closed = output<void>();

  /**
   * Real data for the open case: the live onboarding case reuses the exact
   * form values (name accepted, residence picked); synthetic backlog rows
   * derive plausible values from the row itself.
   */
  private readonly snapshot = computed(() => {
    const row = this.row();
    return row.id === this.caseSvc.caseId
      ? snapshotFromLiveCase(
          this.caseSvc.caseId,
          this.caseSvc.fields(),
          this.caseSvc.riskScore(),
          this.locale(),
        )
      : snapshotFromRow(row, this.locale());
  });

  protected readonly summary = injectAgent({
    transport: createSummaryTransport(this.snapshot, this.locale),
  });
  protected readonly chat = injectAgent({
    transport: createCaseChatTransport(this.snapshot, this.locale),
  });
  protected readonly gate = injectAgent({
    transport: createApprovalTransport(this.snapshot, this.locale),
  });

  protected readonly chatSuggestions = computed(() =>
    buildCaseChatSuggestions(this.snapshot(), this.locale()),
  );

  /** Current status: the officer's session decision wins over the row data. */
  protected readonly status = computed(
    () => this.decisionsSvc.decisions()[this.row().id] ?? this.row().status,
  );

  private readonly lastSummaryMessage = computed(() => {
    const msgs = this.summary.messages();
    return [...msgs].reverse().find((m) => m.role === 'agent');
  });
  protected readonly summaryContent = computed(() => this.lastSummaryMessage()?.content ?? '');
  protected readonly summaryStreaming = computed(
    () => this.lastSummaryMessage()?.streaming ?? false,
  );
  protected readonly summaryLoading = computed(
    () => this.summary.isRunning() && !this.summaryContent(),
  );

  /** Last text emitted by the approval run (intro / "decision recorded"). */
  protected readonly gateNarration = computed(() => {
    const msgs = this.gate.messages();
    const content = [...msgs].reverse().find((m) => m.role === 'agent')?.content ?? '';
    // Rendered as plain text — drop the markdown bold markers.
    return content.replace(/\*\*/g, '');
  });

  ngOnInit(): void {
    // The snapshot depends on the row input, which is only set by now.
    this.summary.send('Summarize this case');
  }

  protected regenerateSummary(): void {
    this.summary.reset();
    this.summary.send('Summarize this case');
  }

  protected requestDecision(): void {
    this.gate.send('Review case for closure');
  }

  protected onApprove(id: string): void {
    this.gate.approve(id);
    this.decide(CaseStatus.Approved);
  }

  protected onReject(id: string): void {
    this.gate.reject(id);
    this.decide(CaseStatus.Rejected);
  }

  private decide(status: CaseDecision): void {
    this.decisionsSvc.decide(this.row().id, status);
    if (this.row().id === this.caseSvc.caseId) {
      this.caseSvc.status.set(status);
    }
  }
}
