import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { AgtApproval, AgtChat, AgtSummary, AgtToolCall, injectAgent } from '@ng-agentic/core';
import {
  APPROVAL_TRANSPORT,
  CASE_CHAT_TRANSPORT,
  SUMMARY_TRANSPORT,
} from '../../../core/agent/transports';
import { CASE_CHAT_SUGGESTIONS } from '../../../core/agent/fixtures/case-chat.fixture';
import { injectTexts } from '../../../core/i18n/i18n';
import { CaseService } from '../../../core/services/case.service';
import { CaseStatus, type CaseRow } from '../../../core/models/case.model';
import { CONSOLE_I18N } from '../console.i18n';

@Component({
  selector: 'app-case-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgtApproval, AgtChat, AgtSummary, AgtToolCall],
  templateUrl: './case-detail.html',
  styleUrl: './case-detail.scss',
})
export class CaseDetail {
  private readonly caseSvc = inject(CaseService);

  protected readonly text = injectTexts(CONSOLE_I18N);

  readonly row = input.required<CaseRow>();
  readonly closed = output<void>();

  protected readonly summary = injectAgent({
    transport: inject(SUMMARY_TRANSPORT),
  });
  protected readonly chat = injectAgent({
    transport: inject(CASE_CHAT_TRANSPORT),
  });
  protected readonly gate = injectAgent({
    transport: inject(APPROVAL_TRANSPORT),
  });

  protected readonly chatSuggestions = injectTexts(CASE_CHAT_SUGGESTIONS);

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

  constructor() {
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
    this.caseSvc.status.set(CaseStatus.Approved);
  }

  protected onReject(id: string): void {
    this.gate.reject(id);
    this.caseSvc.status.set(CaseStatus.Rejected);
  }
}
