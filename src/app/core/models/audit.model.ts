export const AuditActor = {
  Ai: 'ai',
  Officer: 'officer',
} as const;
export type AuditActor = (typeof AuditActor)[keyof typeof AuditActor];

export const AuditKind = {
  CaseCreated: 'case_created',
  AiExtraction: 'ai_extraction',
  Screening: 'screening',
  DecisionApproved: 'decision_approved',
  DecisionRejected: 'decision_rejected',
} as const;
export type AuditKind = (typeof AuditKind)[keyof typeof AuditKind];

/** One line of the traceability story: who did what, on which case, when. */
export interface AuditEvent {
  id: string;
  caseId: string;
  /** 'YYYY-MM-DD HH:mm' — sortable as a string. */
  timestamp: string;
  actor: AuditActor;
  kind: AuditKind;
}
