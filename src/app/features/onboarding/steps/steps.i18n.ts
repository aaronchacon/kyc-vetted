import type { Localized } from '../../../core/i18n/i18n';
import type { FieldKey } from '../../../core/models/case.model';

/**
 * All user-facing copy for the four wizard steps. The localized field labels
 * live here; the English `FIELD_LABELS` in case.model.ts stays for non-UI uses.
 */
const EN = {
  continue: 'Continue →',
  back: '← Back',
  fieldLabels: {
    fullName: 'Full name',
    email: 'Email',
    country: 'Country of residence',
    docType: 'Document type',
    docNumber: 'Document number',
    dob: 'Date of birth',
    expiry: 'Document expiry',
    nationality: 'Nationality',
  } satisfies Record<FieldKey, string>,
  identity: {
    heading: 'Tell us who you are',
    lead: 'Basic contact details first — the next step verifies them against your document.',
    fullNamePlaceholder: 'As printed on your document',
    emailPlaceholder: 'you@example.com',
    countryPlaceholder: 'Select a country',
  },
  document: {
    heading: 'Verify your identity document',
    lead: 'Upload a passport or ID card. Our vision model extracts the data and fills the form for you — you stay in control of every field.',
    sampleAlt: 'Sample passport: Anna Maria Eriksson',
    hint: 'This is a public demo — use the bundled sample document.',
    useSample: 'Use sample passport',
    planTitle: 'Document analysis',
    extractedTitle: 'Extracted from your document — accept or edit each field',
    gateHint: 'Accept or fill every field to continue',
  },
  verification: {
    heading: 'Verification results',
    lead: 'Every automated check, step by step — nothing happens in a black box.',
    planTitle: 'Verification trace',
    docVerified: '✓ Document verified',
    sanctionsClear: '✓ Sanctions clear',
    riskLabel: 'Risk',
    riskLow: 'Low',
  },
  review: {
    heading: 'Review & submit',
    lead: 'A compliance officer will see exactly this: the AI summary and where every value came from.',
    summaryTitle: 'Case summary',
    submit: 'Submit for review →',
  },
};

export const STEPS_I18N: Localized<typeof EN> = {
  en: EN,
  es: {
    continue: 'Continuar →',
    back: '← Atrás',
    fieldLabels: {
      fullName: 'Nombre completo',
      email: 'Correo electrónico',
      country: 'País de residencia',
      docType: 'Tipo de documento',
      docNumber: 'Número de documento',
      dob: 'Fecha de nacimiento',
      expiry: 'Vencimiento del documento',
      nationality: 'Nacionalidad',
    },
    identity: {
      heading: 'Cuéntanos quién eres',
      lead: 'Primero tus datos de contacto básicos — el siguiente paso los verifica contra tu documento.',
      fullNamePlaceholder: 'Tal como aparece en tu documento',
      emailPlaceholder: 'tu@ejemplo.com',
      countryPlaceholder: 'Selecciona un país',
    },
    document: {
      heading: 'Verifica tu documento de identidad',
      lead: 'Sube un pasaporte o documento de identidad. Nuestro modelo de visión extrae los datos y llena el formulario por ti — tú mantienes el control de cada campo.',
      sampleAlt: 'Pasaporte de muestra: Anna Maria Eriksson',
      hint: 'Esta es una demo pública — usa el documento de muestra incluido.',
      useSample: 'Usar pasaporte de muestra',
      planTitle: 'Análisis del documento',
      extractedTitle: 'Extraído de tu documento — acepta o edita cada campo',
      gateHint: 'Acepta o completa todos los campos para continuar',
    },
    verification: {
      heading: 'Resultados de la verificación',
      lead: 'Cada comprobación automática, paso a paso — nada ocurre en una caja negra.',
      planTitle: 'Detalle de la verificación',
      docVerified: '✓ Documento verificado',
      sanctionsClear: '✓ Sin sanciones',
      riskLabel: 'Riesgo',
      riskLow: 'Bajo',
    },
    review: {
      heading: 'Revisa y envía',
      lead: 'Un oficial de compliance verá exactamente esto: el resumen de la IA y de dónde salió cada valor.',
      summaryTitle: 'Resumen del caso',
      submit: 'Enviar a revisión →',
    },
  },
};
