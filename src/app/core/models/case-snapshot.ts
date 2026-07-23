import { Locale } from '../i18n/locale.model';
import { COUNTRIES, countryLabel } from '../data/countries.const';
import {
  type CaseField,
  type CaseRow,
  type FieldKey,
} from './case.model';
import { RiskLevel, riskLevel } from './case-view.utils';

/**
 * Everything the agent fixtures need to talk about a case with REAL data —
 * the same values the user typed/accepted, so summaries and approval cards
 * never contradict the form (traceability is the whole thesis).
 */
export interface CaseSnapshot {
  caseId: string;
  applicant: string;
  /** e.g. 'Utopian (UTO)' for the live case, localized country for synthetic. */
  nationality: string;
  /** e.g. 'Passport L898902C3 · expires 2031-04-15', or a generic line. */
  document: string;
  /** Localized residence-country label. */
  residence: string;
  risk: number;
  riskLevel: RiskLevel;
}

const FALLBACK_RESIDENCE = '—';

function residenceLabel(code: string, locale: Locale): string {
  const country = COUNTRIES.find((c) => c.code === code);
  return country ? countryLabel(country, locale) : code || FALLBACK_RESIDENCE;
}

/** Snapshot of the live onboarding case, from the actual form state. */
export function snapshotFromLiveCase(
  caseId: string,
  fields: Record<FieldKey, CaseField>,
  riskScore: number | null,
  locale: Locale,
): CaseSnapshot {
  const es = locale === Locale.Spanish;
  const risk = riskScore ?? 18;
  const docType = fields.docType.value || (es ? 'Pasaporte' : 'Passport');
  const docNumber = fields.docNumber.value;
  const expiry = fields.expiry.value;
  const expiryPart = expiry
    ? es
      ? ` · vence ${expiry}`
      : ` · expires ${expiry}`
    : '';
  return {
    caseId,
    applicant:
      fields.fullName.value || (es ? 'la persona solicitante' : 'the applicant'),
    nationality: fields.nationality.value || FALLBACK_RESIDENCE,
    document: docNumber
      ? `${docType} ${docNumber}${expiryPart}`
      : es
        ? `${docType} en expediente`
        : `${docType} on file`,
    residence: residenceLabel(fields.country.value, locale),
    risk,
    riskLevel: riskLevel(risk),
  };
}

/** Snapshot of a synthetic backlog case (no per-field data on file). */
export function snapshotFromRow(row: CaseRow, locale: Locale): CaseSnapshot {
  return {
    caseId: row.id,
    applicant: row.applicant,
    nationality: residenceLabel(row.country, locale),
    document:
      locale === Locale.Spanish ? 'Pasaporte en expediente' : 'Passport on file',
    residence: residenceLabel(row.country, locale),
    risk: row.risk,
    riskLevel: riskLevel(row.risk),
  };
}
