import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CaseDecisionsService } from '../../../core/services/case-decisions.service';
import { CaseService } from '../../../core/services/case.service';
import { CASES } from '../../../core/data/cases.data';
import { CaseStatus, type CaseRow } from '../../../core/models/case.model';
import { riskLevel } from '../../../core/models/case-view.utils';
import { injectTexts } from '../../../core/i18n/i18n';
import { CaseDetail } from '../case-detail/case-detail';
import { CONSOLE_I18N } from '../console.i18n';

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaseDetail, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardPage {
  private readonly caseSvc = inject(CaseService);
  private readonly decisionsSvc = inject(CaseDecisionsService);

  protected readonly text = injectTexts(CONSOLE_I18N);
  protected readonly riskLevel = riskLevel;

  protected readonly selected = signal<CaseRow | null>(null);

  /**
   * The live wizard case tops the backlog once submitted, and the officer's
   * session decisions overlay the seed statuses — approving or rejecting any
   * case in the drawer is reflected in this table.
   */
  protected readonly rows = computed<CaseRow[]>(() => {
    const decisions = this.decisionsSvc.decisions();
    const backlog = CASES.map((row) => ({
      ...row,
      status: decisions[row.id] ?? row.status,
    }));
    const status = this.caseSvc.status();
    if (status === CaseStatus.Draft) return backlog;
    const liveCase: CaseRow = {
      id: this.caseSvc.caseId,
      applicant: this.caseSvc.fields().fullName.value || 'Anna Maria Eriksson',
      country: 'UTO',
      risk: this.caseSvc.riskScore() ?? 18,
      status,
      submitted: '2026-07-22',
    };
    return [liveCase, ...backlog];
  });
}
