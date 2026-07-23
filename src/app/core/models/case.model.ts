/**
 * Domain model for a verification case.
 *
 * Everything UI-agnostic about a case lives here: who produced each field
 * value (provenance), the case lifecycle, and the row shape the console lists.
 */

/** Who produced the current value of a field. */
export const Provenance = {
  Empty: 'empty',
  Ai: 'ai',
  Human: 'human',
} as const;
export type Provenance = (typeof Provenance)[keyof typeof Provenance];

/** Lifecycle of a verification case. */
export const CaseStatus = {
  Draft: 'draft',
  InReview: 'in_review',
  Approved: 'approved',
  Rejected: 'rejected',
} as const;
export type CaseStatus = (typeof CaseStatus)[keyof typeof CaseStatus];

/** The outcome an officer can record on a case. */
export type CaseDecision =
  | typeof CaseStatus.Approved
  | typeof CaseStatus.Rejected;

/** A single case field with its provenance trail. */
export interface CaseField {
  value: string;
  provenance: Provenance;
  /** 0–1 confidence, present only on AI-filled fields. */
  confidence?: number;
}

/** Every field collected during onboarding. */
export const FIELD_KEYS = [
  'fullName',
  'email',
  'country',
  'docType',
  'docNumber',
  'dob',
  'expiry',
  'nationality',
] as const;
export type FieldKey = (typeof FIELD_KEYS)[number];

export const FIELD_LABELS: Record<FieldKey, string> = {
  fullName: 'Full name',
  email: 'Email',
  country: 'Country of residence',
  docType: 'Document type',
  docNumber: 'Document number',
  dob: 'Date of birth',
  expiry: 'Document expiry',
  nationality: 'Nationality',
};

/** A row in the compliance console's case list. */
export interface CaseRow {
  id: string;
  applicant: string;
  country: string;
  risk: number;
  status: Exclude<CaseStatus, typeof CaseStatus.Draft>;
  submitted: string;
}
