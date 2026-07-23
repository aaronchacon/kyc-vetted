import { Injectable, signal } from '@angular/core';
import { SEED_AUDIT_EVENTS } from '../data/audit.data';
import type { AuditActor, AuditEvent, AuditKind } from '../models/audit.model';

function now(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * The traceability record: seeded with the synthetic backlog trails, and
 * appended live — the wizard submit and every officer decision land here
 * with a real timestamp, newest first.
 */
@Injectable({ providedIn: 'root' })
export class AuditLogService {
  private seq = 0;
  private readonly _events = signal<AuditEvent[]>(SEED_AUDIT_EVENTS);
  readonly events = this._events.asReadonly();

  record(caseId: string, actor: AuditActor, kind: AuditKind): void {
    const event: AuditEvent = {
      id: `${caseId}-${kind}-${this.seq++}`,
      caseId,
      timestamp: now(),
      actor,
      kind,
    };
    this._events.update((events) => [event, ...events]);
  }
}
