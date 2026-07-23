import type { FixtureScript } from '@ng-agentic/core';
import { Locale } from '../../i18n/i18n';
import { RiskLevel } from '../../models/case-view.utils';
import type { CaseSnapshot } from '../../models/case-snapshot';

const RISK_LABELS: Record<Locale, Record<RiskLevel, string>> = {
  [Locale.English]: { low: 'Low', medium: 'Medium', high: 'High' },
  [Locale.Spanish]: { low: 'Bajo', medium: 'Medio', high: 'Alto' },
};

/**
 * The hero flow, built from the real case data: the run PAUSES on
 * approval_request until the reviewer decides. Post-decision copy is
 * decision-neutral — the app records the actual outcome from the
 * agt-approval outputs. High-risk cases carry the flagged findings.
 */
export function buildApprovalScript(
  s: CaseSnapshot,
  locale: Locale,
): FixtureScript {
  const es = locale === Locale.Spanish;
  const high = s.riskLevel === RiskLevel.High;
  const risk = `${s.risk}/100 (${RISK_LABELS[locale][s.riskLevel]})`;

  const intro = es
    ? high
      ? `El screening automático encontró **hallazgos** en el caso **${s.caseId}**. Se requiere una decisión humana para cerrarlo.`
      : `Todas las comprobaciones automáticas pasaron para el caso **${s.caseId}**. Se requiere una decisión humana para cerrarlo.`
    : high
      ? `Automated screening raised **findings** for case **${s.caseId}**. A human decision is required to close it.`
      : `All automated checks passed for case **${s.caseId}**. A human decision is required to close it.`;

  const screening = es
    ? high
      ? '1 coincidencia en listas PEP · 3 menciones en medios adversos'
      : '0 coincidencias de sanciones · 0 menciones en medios adversos'
    : high
      ? '1 PEP-list match · 3 adverse-media mentions'
      : '0 sanctions matches · 0 adverse-media mentions';

  const recommendation = high
    ? es
      ? '\n\n**Recomendación del agente:** rechazar (debida diligencia reforzada)'
      : '\n\n**Agent recommendation:** reject (enhanced due diligence)'
    : '';

  const payload = es
    ? `**Solicitante:** ${s.applicant} · ${s.nationality}\n\n**Residencia:** ${s.residence}\n\n**Documento:** ${s.document}\n\n**Screening:** ${screening}\n\n**Riesgo:** ${risk}${recommendation}`
    : `**Applicant:** ${s.applicant} · ${s.nationality}\n\n**Residence:** ${s.residence}\n\n**Document:** ${s.document}\n\n**Screening:** ${screening}\n\n**Risk:** ${risk}${recommendation}`;

  return [
    { event: { type: 'text', delta: intro }, delayMs: 300 },
    {
      event: {
        type: 'approval_request',
        id: `apr-${s.caseId}`,
        action: es
          ? `Cerrar el caso KYC ${s.caseId}`
          : `Close KYC case ${s.caseId}`,
        payload,
      },
      delayMs: 800,
    },
    // —— replay pauses here until approve()/reject() ——
    {
      event: {
        type: 'text',
        delta: es
          ? '\n\nLa decisión quedó asentada en el registro de auditoría. El solicitante será notificado por correo.'
          : '\n\nDecision recorded and written to the audit log. The applicant will be notified by email.',
      },
      delayMs: 400,
    },
    { type: 'done' },
  ];
}
