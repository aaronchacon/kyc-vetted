import type { FixtureScript } from '@ng-agentic/core';
import type { Localized } from '../../i18n/i18n';

/** Fields "extracted" from the sample passport, with per-field confidence. */
export const EXTRACTED = {
  fullName: { value: 'Anna Maria Eriksson', confidence: 0.98 },
  docType: { value: 'Passport', confidence: 0.99 },
  docNumber: { value: 'L898902C3', confidence: 0.97 },
  dob: { value: '1990-08-12', confidence: 0.96 },
  expiry: { value: '2031-04-15', confidence: 0.95 },
  nationality: { value: 'Utopian (UTO)', confidence: 0.98 },
} as const;

export type ExtractedKey = keyof typeof EXTRACTED;

interface ExtractionCopy {
  extract: string;
  validate: string;
  score: string;
  closing: string;
}

const script = (copy: ExtractionCopy): FixtureScript => [
  {
    event: {
      type: 'step',
      id: 'extract',
      label: copy.extract,
      status: 'active',
    },
    delayMs: 250,
  },
  {
    event: {
      type: 'step',
      id: 'extract',
      label: copy.extract,
      status: 'done',
    },
    delayMs: 1400,
  },
  {
    event: {
      type: 'step',
      id: 'validate',
      label: copy.validate,
      status: 'active',
    },
    delayMs: 100,
  },
  {
    event: {
      type: 'step',
      id: 'validate',
      label: copy.validate,
      status: 'done',
    },
    delayMs: 1200,
  },
  {
    event: {
      type: 'step',
      id: 'score',
      label: copy.score,
      status: 'active',
    },
    delayMs: 100,
  },
  {
    event: {
      type: 'step',
      id: 'score',
      label: copy.score,
      status: 'done',
    },
    delayMs: 1100,
  },
  {
    event: { type: 'text', delta: copy.closing },
    delayMs: 300,
  },
  { type: 'done' },
];

/** Drives the agt-plan trace on the Document step. */
export const EXTRACTION_SCRIPT: Localized<FixtureScript> = {
  en: script({
    extract: 'Extracting document data',
    validate: 'Validating MRZ & security features',
    score: 'Scoring against risk model',
    closing:
      '**6 fields extracted** with high confidence. Review the suggestions below — accept them or edit anything that looks off.',
  }),
  es: script({
    extract: 'Extrayendo datos del documento',
    validate: 'Validando MRZ y elementos de seguridad',
    score: 'Evaluando contra el modelo de riesgo',
    closing:
      '**6 campos extraídos** con alta confianza. Revisa las sugerencias de abajo — acéptalas o edita cualquier dato que no cuadre.',
  }),
};
