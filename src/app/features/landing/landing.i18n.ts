import type { Localized } from '../../core/i18n/i18n';

const EN = {
  topbar: {
    mode: 'fixture mode · zero API keys',
    builtWith: 'Built with ng-agentic ↗',
    console: 'Console',
  },
  hero: {
    eyebrow: '// AI-ASSISTED ONBOARDING · DEMO',
    /** Rendered via [innerHTML]; `.land__grad` is styled globally from landing.scss. */
    title: 'KYC onboarding<br />that <span class="land__grad">fills itself.</span>',
    lead: 'Upload a document and watch the form complete itself — every AI-filled field labelled, every agent action visible, and a human approval gate before anything is final.',
    ctaDemo: 'Try the demo →',
    ctaConsole: 'Open the console',
    fine: 'no backend · no data stored · sample documents only',
  },
  extract: {
    title: 'extract_document()',
    fullNameLabel: 'Full name',
    fullNameValue: 'Anna Maria Eriksson',
    passportLabel: 'Passport',
    passportValue: 'L898902C3',
    sanctionsLabel: 'Sanctions',
    sanctionsValue: '0 matches',
  },
  stamp: {
    title: 'APPROVED',
    meta: 'Human review · KYC-2041',
  },
  steps: {
    one: {
      num: '01',
      title: 'Extract',
      body: 'A vision model reads the document and proposes every field — with confidence scores, never silently.',
    },
    two: {
      num: '02',
      title: 'Screen',
      body: "Sanctions and adverse-media checks run as visible tool calls — the agent's work, step by step.",
    },
    three: {
      num: '03',
      title: 'Approve',
      body: 'Nothing closes without a person. The run pauses at a decision gate a compliance officer resolves.',
    },
  },
  footer: {
    builtBy: 'Built by',
    withLib: 'with',
    license: 'MIT · demo data is synthetic',
  },
};

export const LANDING_I18N: Localized<typeof EN> = {
  en: EN,
  es: {
    topbar: {
      mode: 'modo fixture · sin claves API',
      builtWith: 'Hecho con ng-agentic ↗',
      console: 'Consola',
    },
    hero: {
      eyebrow: '// ONBOARDING ASISTIDO POR IA · DEMO',
      title: 'El onboarding KYC que <span class="land__grad">se rellena solo.</span>',
      lead: 'Sube un documento y mira cómo el formulario se completa solo: cada campo rellenado por la IA está etiquetado, cada acción del agente es visible y hay una aprobación humana antes de que nada sea definitivo.',
      ctaDemo: 'Prueba la demo →',
      ctaConsole: 'Abre la consola',
      fine: 'sin backend · no se guardan datos · solo documentos de ejemplo',
    },
    extract: {
      title: 'extract_document()',
      fullNameLabel: 'Nombre completo',
      fullNameValue: 'Anna Maria Eriksson',
      passportLabel: 'Pasaporte',
      passportValue: 'L898902C3',
      sanctionsLabel: 'Sanciones',
      sanctionsValue: '0 coincidencias',
    },
    stamp: {
      title: 'APROBADO',
      meta: 'Revisión humana · KYC-2041',
    },
    steps: {
      one: {
        num: '01',
        title: 'Extraer',
        body: 'Un modelo de visión lee el documento y propone cada campo — con puntuaciones de confianza, nunca en silencio.',
      },
      two: {
        num: '02',
        title: 'Cribar',
        body: 'Las comprobaciones de sanciones y medios adversos se ejecutan como llamadas a herramientas visibles: el trabajo del agente, paso a paso.',
      },
      three: {
        num: '03',
        title: 'Aprobar',
        body: 'Nada se cierra sin una persona. La ejecución se detiene en una puerta de decisión que resuelve un responsable de cumplimiento.',
      },
    },
    footer: {
      builtBy: 'Hecho por',
      withLib: 'con',
      license: 'MIT · los datos de la demo son sintéticos',
    },
  },
};
