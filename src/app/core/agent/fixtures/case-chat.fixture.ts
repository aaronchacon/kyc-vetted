import type { FixtureScript } from '@ng-agentic/core';
import { Locale } from '../../i18n/i18n';
import { RiskLevel } from '../../models/case-view.utils';
import type { CaseSnapshot } from '../../models/case-snapshot';

const SCREEN_MATCH = /sanction|screen|check|scan|sanción|sancion|cribado|verificar/i;
const RISK_MATCH = /risk|score|why|low|high|riesgo|puntuación|bajo|alto/i;

/** Suggestion chips reflect the actual risk of the open case. */
export function buildCaseChatSuggestions(
  s: CaseSnapshot,
  locale: Locale,
): string[] {
  const es = locale === Locale.Spanish;
  const high = s.riskLevel === RiskLevel.High;
  const riskQuestion = es
    ? high
      ? '¿Por qué es de riesgo alto este caso?'
      : '¿Por qué es de riesgo bajo este caso?'
    : high
      ? 'Why is this case high risk?'
      : 'Why is this case low risk?';
  return es
    ? ['Ejecuta un screening de sanciones', riskQuestion]
    : ['Run a sanctions screen', riskQuestion];
}

function screenScript(s: CaseSnapshot, locale: Locale): FixtureScript {
  const es = locale === Locale.Spanish;
  const high = s.riskLevel === RiskLevel.High;

  const reasoning = es
    ? 'Ejecuto las herramientas de screening contra las listas consolidadas de OFAC, EU y UN, y después una búsqueda de medios adversos.'
    : 'Running screening tools against OFAC, EU and UN consolidated lists, then an adverse media scan.';

  const sanctionsResult = high
    ? { matches: 1, list: 'PEP', name: s.applicant, lists_checked: 3, elapsed_ms: 1240 }
    : { matches: 0, lists_checked: 3, elapsed_ms: 1240 };
  const mediaResult = high ? { hits: 3 } : { hits: 0 };

  const closing = es
    ? high
      ? `Screening completado. **1 coincidencia en listas PEP** para ${s.applicant} y **3 menciones en medios adversos**. Este caso obtiene **${s.risk}/100 (riesgo alto)** — recomiendo **RECHAZAR** a la espera de una debida diligencia reforzada.`
      : `Screening completado. **Sin coincidencias de sanciones** en las listas de OFAC, EU y UN, y sin menciones en medios adversos. Junto con el documento verificado, este caso obtiene **${s.risk}/100 (riesgo bajo)** y puede aprobarse con seguridad.`
    : high
      ? `Screening complete. **1 PEP-list match** for ${s.applicant} and **3 adverse-media mentions**. This case scores **${s.risk}/100 (high risk)** — I recommend **REJECT** pending enhanced due diligence.`
      : `Screening complete. **No sanctions matches** across OFAC, EU and UN lists, and no adverse media found. Combined with the verified document, this case scores **${s.risk}/100 (low risk)** and is safe to approve.`;

  return [
    { event: { type: 'reasoning', delta: reasoning }, delayMs: 300 },
    {
      event: {
        type: 'tool_call',
        id: 'tc-1',
        name: 'check_sanctions',
        status: 'running',
        detail: {
          subject: s.applicant,
          lists: ['OFAC SDN', 'EU Consolidated', 'UN Security Council'],
        },
      },
      delayMs: 400,
    },
    {
      event: {
        type: 'tool_call',
        id: 'tc-1',
        name: 'check_sanctions',
        status: 'success',
        detail: sanctionsResult,
      },
      delayMs: 1600,
    },
    {
      event: {
        type: 'tool_call',
        id: 'tc-2',
        name: 'adverse_media_scan',
        status: 'running',
        detail: { sources: 12000 },
      },
      delayMs: 300,
    },
    {
      event: {
        type: 'tool_call',
        id: 'tc-2',
        name: 'adverse_media_scan',
        status: 'success',
        detail: mediaResult,
      },
      delayMs: 1300,
    },
    { event: { type: 'text', delta: closing }, delayMs: 200 },
    { type: 'done' },
  ];
}

function riskScript(s: CaseSnapshot, locale: Locale): FixtureScript {
  const es = locale === Locale.Spanish;
  const high = s.riskLevel === RiskLevel.High;

  const reasoning = es
    ? `Desgloso la puntuación de ${s.risk}/100 en sus componentes.`
    : `Breaking the ${s.risk}/100 score into its components.`;

  const breakdown = es
    ? high
      ? `La puntuación combina cuatro señales:\n\n- **Autenticidad del documento** — checksum del MRZ y elementos de seguridad superados (+0)\n- **Coincidencia de identidad** — nombre y fecha de nacimiento consistentes entre fuentes (+4)\n- **Screening** — 1 coincidencia en listas PEP (+40) y 3 menciones en medios adversos (+25)\n- **Perfil** — exposición política y jurisdicción de riesgo elevado (+18)\n\nTodo lo que supera 60 exige revisión reforzada; la recomendación del agente es **rechazar** salvo que la debida diligencia despeje los hallazgos.`
      : `La puntuación combina cuatro señales:\n\n- **Autenticidad del documento** — checksum del MRZ y elementos de seguridad superados (+0)\n- **Coincidencia de identidad** — nombre y fecha de nacimiento consistentes entre fuentes (+3)\n- **Screening** — sin coincidencias de sanciones ni de medios adversos (+0)\n- **Perfil** — solicitante nuevo, jurisdicción de riesgo bajo (+15)\n\nTodo lo que queda por debajo de 30 se recomienda automáticamente para aprobación con una revisión estándar a 12 meses.`
    : high
      ? `The score combines four signals:\n\n- **Document authenticity** — MRZ checksum and security features passed (+0)\n- **Identity match** — name and date of birth consistent across sources (+4)\n- **Screening** — 1 PEP-list match (+40) and 3 adverse-media mentions (+25)\n- **Profile** — political exposure and elevated-risk jurisdiction (+18)\n\nAnything above 60 requires enhanced review; the agent recommendation is **reject** unless due diligence clears the findings.`
      : `The score combines four signals:\n\n- **Document authenticity** — MRZ checksum and security features passed (+0)\n- **Identity match** — name and date of birth consistent across sources (+3)\n- **Screening** — no sanctions or adverse media hits (+0)\n- **Profile** — first-time applicant, low-risk jurisdiction (+15)\n\nAnything under 30 is auto-recommended for approval with a standard 12-month review.`;

  return [
    { event: { type: 'reasoning', delta: reasoning }, delayMs: 300 },
    { event: { type: 'text', delta: breakdown }, delayMs: 200 },
    { type: 'done' },
  ];
}

function fallbackScript(locale: Locale): FixtureScript {
  const delta =
    locale === Locale.Spanish
      ? 'Puedo investigar este caso por ti — prueba **«Ejecuta un screening de sanciones»** o pregunta **por la puntuación de riesgo**.'
      : 'I can investigate this case for you — try **"Run a sanctions screen"** or ask **about the risk score**.';
  return [
    { event: { type: 'text', delta }, delayMs: 250 },
    { type: 'done' },
  ];
}

/**
 * Case-investigation chat, routed by message content and grounded in the
 * open case's real data: the screening subject is the actual applicant and
 * results branch by risk level (high risk surfaces the PEP + adverse-media
 * findings and recommends rejection).
 */
export function buildCaseChatScript(
  message: string,
  s: CaseSnapshot,
  locale: Locale,
): FixtureScript {
  if (SCREEN_MATCH.test(message)) {
    return screenScript(s, locale);
  }
  if (RISK_MATCH.test(message)) {
    return riskScript(s, locale);
  }
  return fallbackScript(locale);
}
