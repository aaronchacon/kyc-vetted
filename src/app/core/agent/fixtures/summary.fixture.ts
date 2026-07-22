import type { FixtureScript } from '@ng-agentic/core';
import type { Localized } from '../../i18n/i18n';

const SUMMARY_TEXT: Localized<string[]> = {
  en: [
    '**Anna Maria Eriksson**, a Utopian national, ',
    'applied for verification on 22 Jul 2026. ',
    'Identity was confirmed against passport **L898902C3** ',
    '(expires Apr 2031); MRZ and security features validated. ',
    'Automated screening found **no sanctions or adverse-media matches**. ',
    '\n\nRisk score: **18/100 (Low)**. ',
    'Recommended action: **approve** with a standard 12-month review.',
  ],
  es: [
    '**Anna Maria Eriksson**, de nacionalidad utopiana, ',
    'solicitó la verificación el 22 Jul 2026. ',
    'Su identidad se confirmó contra el pasaporte **L898902C3** ',
    '(caduca Apr 2031); MRZ y elementos de seguridad validados. ',
    'El cribado automático no encontró **coincidencias de sanciones ni de medios adversos**. ',
    '\n\nPuntuación de riesgo: **18/100 (Bajo)**. ',
    'Acción recomendada: **aprobar** con una revisión estándar a 12 meses.',
  ],
};

const script = (parts: string[]): FixtureScript => [
  ...parts.map((delta) => ({
    event: { type: 'text' as const, delta },
    delayMs: 260,
  })),
  { type: 'done' },
];

export const SUMMARY_SCRIPT: Localized<FixtureScript> = {
  en: script(SUMMARY_TEXT.en),
  es: script(SUMMARY_TEXT.es),
};
