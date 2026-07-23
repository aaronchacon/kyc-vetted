import { Injectable, computed, inject, signal } from '@angular/core';
import { AuditActor, AuditKind } from '../models/audit.model';
import {
  CaseStatus,
  FIELD_KEYS,
  Provenance,
  type CaseField,
  type FieldKey,
} from '../models/case.model';
import { AuditLogService } from './audit-log.service';

const EMPTY_FIELDS: Record<FieldKey, CaseField> = Object.fromEntries(
  FIELD_KEYS.map((key) => [key, { value: '', provenance: Provenance.Empty }]),
) as Record<FieldKey, CaseField>;

/**
 * The live onboarding case, shared wizard → review → compliance console.
 * Tracks per-field provenance so the reviewer always knows who produced
 * every value.
 */
@Injectable({ providedIn: 'root' })
export class CaseService {
  readonly caseId = 'KYC-2041';

  private readonly audit = inject(AuditLogService);

  private readonly _fields = signal<Record<FieldKey, CaseField>>(EMPTY_FIELDS);
  readonly fields = this._fields.asReadonly();

  readonly status = signal<CaseStatus>(CaseStatus.Draft);
  readonly riskScore = signal<number | null>(null);

  readonly aiFieldCount = computed(() => this.countByProvenance(Provenance.Ai));
  readonly humanFieldCount = computed(() => this.countByProvenance(Provenance.Human));

  /** Record a value typed by the user. */
  setHuman(key: FieldKey, value: string): void {
    this.patch(key, {
      value,
      provenance: value.trim() ? Provenance.Human : Provenance.Empty,
    });
  }

  /** Record a value accepted from an AI suggestion. */
  applyAi(key: FieldKey, value: string, confidence: number): void {
    this.patch(key, { value, provenance: Provenance.Ai, confidence });
  }

  /** Hand the case over to compliance review — the trail goes on the record. */
  submit(): void {
    this.status.set(CaseStatus.InReview);
    this.audit.record(this.caseId, AuditActor.Officer, AuditKind.CaseCreated);
    this.audit.record(this.caseId, AuditActor.Ai, AuditKind.AiExtraction);
    this.audit.record(this.caseId, AuditActor.Ai, AuditKind.Screening);
  }

  private patch(key: FieldKey, field: CaseField): void {
    this._fields.update((fields) => ({ ...fields, [key]: field }));
  }

  private countByProvenance(provenance: Provenance): number {
    return Object.values(this.fields()).filter((field) => field.provenance === provenance).length;
  }
}
