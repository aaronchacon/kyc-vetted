import { Injectable, inject, signal } from '@angular/core';
import { AuditActor, AuditKind } from '../models/audit.model';
import { CaseStatus, type CaseDecision } from '../models/case.model';
import { AuditLogService } from './audit-log.service';

/**
 * Session memory of the officer's decisions on ANY case, synthetic or live:
 * approving or rejecting in the drawer updates the backlog badge and writes
 * an audit event — decisions have visible consequences.
 */
@Injectable({ providedIn: 'root' })
export class CaseDecisionsService {
  private readonly audit = inject(AuditLogService);

  private readonly _decisions = signal<Record<string, CaseDecision>>({});
  readonly decisions = this._decisions.asReadonly();

  decide(caseId: string, status: CaseDecision): void {
    this._decisions.update((decisions) => ({ ...decisions, [caseId]: status }));
    this.audit.record(
      caseId,
      AuditActor.Officer,
      status === CaseStatus.Approved
        ? AuditKind.DecisionApproved
        : AuditKind.DecisionRejected,
    );
  }
}
