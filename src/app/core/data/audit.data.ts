import { AuditActor, AuditKind, type AuditEvent } from '../models/audit.model';
import { CaseStatus, type CaseRow } from '../models/case.model';
import { CASES } from './cases.data';

function stamp(date: string, hour: number, minute: number): string {
  const h = String(hour + Math.floor(minute / 60)).padStart(2, '0');
  const m = String(minute % 60).padStart(2, '0');
  return `${date} ${h}:${m}`;
}

/**
 * Intake trail for one synthetic case: created by the officer, fields
 * extracted and screened by the AI, and — for closed cases — the human
 * decision some minutes later.
 */
function trail(row: CaseRow, hour: number, minute: number): AuditEvent[] {
  const events: AuditEvent[] = [
    {
      id: `${row.id}-created`,
      caseId: row.id,
      timestamp: stamp(row.submitted, hour, minute),
      actor: AuditActor.Officer,
      kind: AuditKind.CaseCreated,
    },
    {
      id: `${row.id}-extraction`,
      caseId: row.id,
      timestamp: stamp(row.submitted, hour, minute + 2),
      actor: AuditActor.Ai,
      kind: AuditKind.AiExtraction,
    },
    {
      id: `${row.id}-screening`,
      caseId: row.id,
      timestamp: stamp(row.submitted, hour, minute + 3),
      actor: AuditActor.Ai,
      kind: AuditKind.Screening,
    },
  ];
  if (row.status !== CaseStatus.InReview) {
    events.push({
      id: `${row.id}-decision`,
      caseId: row.id,
      timestamp: stamp(row.submitted, hour, minute + 47),
      actor: AuditActor.Officer,
      kind:
        row.status === CaseStatus.Approved
          ? AuditKind.DecisionApproved
          : AuditKind.DecisionRejected,
    });
  }
  return events;
}

/** Synthetic backlog trails, newest first — dynamic events are prepended. */
export const SEED_AUDIT_EVENTS: AuditEvent[] = CASES.flatMap((row, i) =>
  // Stagger intake times so the log reads like a real workday.
  trail(row, 9 + ((i * 2) % 7), (i * 17) % 60),
).sort((a, b) => b.timestamp.localeCompare(a.timestamp));
