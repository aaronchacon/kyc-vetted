import type { FixtureScript } from '@ng-agentic/core';
import type { Localized } from '../../i18n/i18n';

interface ApprovalCopy {
  intro: string;
  action: string;
  payload: string;
  resume: string;
}

const script = (copy: ApprovalCopy): FixtureScript => [
  {
    event: { type: 'text', delta: copy.intro },
    delayMs: 300,
  },
  {
    event: {
      type: 'approval_request',
      id: 'apr-1',
      action: copy.action,
      payload: copy.payload,
    },
    delayMs: 800,
  },
  // —— replay pauses here until approve()/reject() ——
  {
    event: { type: 'text', delta: copy.resume },
    delayMs: 400,
  },
  { type: 'done' },
];

/**
 * The hero flow: the run PAUSES on approval_request until the reviewer
 * decides. Post-decision copy is decision-neutral — the app records the actual
 * outcome from the agt-approval outputs.
 */
export const APPROVAL_SCRIPT: Localized<FixtureScript> = {
  en: script({
    intro:
      'All automated checks passed for case **KYC-2041**. A human decision is required to close it.',
    action: 'Close KYC case KYC-2041',
    payload:
      '**Applicant:** Anna Maria Eriksson (ESP)\n\n**Document:** Passport L898902C3 — verified\n\n**Screening:** 0 sanctions matches · 0 adverse media hits\n\n**Risk:** 18/100 (Low)',
    resume:
      '\n\nDecision recorded and written to the audit log. The applicant will be notified by email.',
  }),
  es: script({
    intro:
      'Todas las comprobaciones automáticas del caso **KYC-2041** han pasado. Se requiere una decisión humana para cerrarlo.',
    action: 'Cerrar el caso KYC KYC-2041',
    payload:
      '**Solicitante:** Anna Maria Eriksson (ESP)\n\n**Documento:** Pasaporte L898902C3 — verificado\n\n**Cribado:** 0 coincidencias de sanciones · 0 menciones en medios adversos\n\n**Riesgo:** 18/100 (Bajo)',
    resume:
      '\n\nDecisión registrada y escrita en el registro de auditoría. El solicitante será notificado por correo electrónico.',
  }),
};
