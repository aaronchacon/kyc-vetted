import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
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

  protected readonly text = injectTexts(CONSOLE_I18N);
  protected readonly riskLevel = riskLevel;

  protected readonly selected = signal<CaseRow | null>(null);

  /** The live wizard case tops the backlog once submitted. */
  protected readonly rows = computed<CaseRow[]>(() => {
    const status = this.caseSvc.status();
    if (status === CaseStatus.Draft) return CASES;
    const liveCase: CaseRow = {
      id: this.caseSvc.caseId,
      applicant: this.caseSvc.fields().fullName.value || 'Anna Maria Eriksson',
      country: 'UTO',
      risk: this.caseSvc.riskScore() ?? 18,
      status,
      submitted: '2026-07-22',
    };
    return [liveCase, ...CASES];
  });
}
