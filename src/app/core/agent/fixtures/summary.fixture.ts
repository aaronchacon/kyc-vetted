import type { FixtureScript } from '@ng-agentic/core';
import { Locale } from '../../i18n/i18n';
import { RiskLevel } from '../../models/case-view.utils';
import type { CaseSnapshot } from '../../models/case-snapshot';

const RISK_LABELS: Record<Locale, Record<RiskLevel, string>> = {
  [Locale.English]: { low: 'Low', medium: 'Medium', high: 'High' },
  [Locale.Spanish]: { low: 'Bajo', medium: 'Medio', high: 'Alto' },
};

/** Split prose into small deltas so the summary streams naturally. */
function chunks(text: string): FixtureScript {
  return text
    .split(/(?<=\. )|(?<=\n\n)/)
    .filter(Boolean)
    .map((delta) => ({
      event: { type: 'text' as const, delta },
      delayMs: 260,
    }));
}

/**
 * Case summary built from the ACTUAL case data — the applicant name that was
 * accepted, the residence the user picked, the real risk — so the narrative
 * never contradicts the form. High-risk cases get a rejection recommendation.
 */
export function buildSummaryScript(
  s: CaseSnapshot,
  locale: Locale,
): FixtureScript {
  const risk = `${s.risk}/100 (${RISK_LABELS[locale][s.riskLevel]})`;
  const high = s.riskLevel === RiskLevel.High;

  const text =
    locale === Locale.Spanish
      ? high
        ? `**${s.applicant}**, con nacionalidad ${s.nationality} y residencia en ${s.residence}, solicitó la verificación. Su identidad se confirmó contra ${s.document}. El screening automático devolvió **1 coincidencia en listas PEP** y **3 menciones en medios adversos**.\n\nPuntuación de riesgo: **${risk}**. Acción recomendada: **rechazar** a la espera de una debida diligencia reforzada.`
        : `**${s.applicant}**, con nacionalidad ${s.nationality} y residencia en ${s.residence}, solicitó la verificación. Su identidad se confirmó contra ${s.document}; MRZ y elementos de seguridad validados. El screening automático no encontró **coincidencias de sanciones ni de medios adversos**.\n\nPuntuación de riesgo: **${risk}**. Acción recomendada: **aprobar** con una revisión estándar a 12 meses.`
      : high
        ? `**${s.applicant}**, a ${s.nationality} national residing in ${s.residence}, applied for verification. Identity was confirmed against ${s.document}. Automated screening returned **1 PEP-list match** and **3 adverse-media mentions**.\n\nRisk score: **${risk}**. Recommended action: **reject** pending enhanced due diligence.`
        : `**${s.applicant}**, a ${s.nationality} national residing in ${s.residence}, applied for verification. Identity was confirmed against ${s.document}; MRZ and security features validated. Automated screening found **no sanctions or adverse-media matches**.\n\nRisk score: **${risk}**. Recommended action: **approve** with a standard 12-month review.`;

  return [...chunks(text), { type: 'done' }];
}
