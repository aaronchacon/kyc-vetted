import type { FixtureScript } from '@ng-agentic/core';
import type { Localized } from '../../i18n/i18n';
import type { FixtureRoute } from '../routed-fixture';

export const CASE_CHAT_SUGGESTIONS: Localized<string[]> = {
  en: ['Run a sanctions screen', 'Why is this case low risk?'],
  es: ['Ejecuta un cribado de sanciones', '¿Por qué es de riesgo bajo este caso?'],
};

const screenScript = (reasoning: string, closing: string): FixtureScript => [
  {
    event: { type: 'reasoning', delta: reasoning },
    delayMs: 300,
  },
  {
    event: {
      type: 'tool_call',
      id: 'tc-1',
      name: 'check_sanctions',
      status: 'running',
      detail: {
        subject: 'Anna Maria Eriksson',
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
      detail: { matches: 0, lists_checked: 3, elapsed_ms: 1240 },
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
      detail: { hits: 0 },
    },
    delayMs: 1300,
  },
  {
    event: { type: 'text', delta: closing },
    delayMs: 200,
  },
  { type: 'done' },
];

const SCREEN_SCRIPT: Localized<FixtureScript> = {
  en: screenScript(
    'Running screening tools against OFAC, EU and UN consolidated lists, then an adverse media scan.',
    'Screening complete. **No sanctions matches** across OFAC, EU and UN lists, and no adverse media found. Combined with the verified passport, this case scores **18/100 (low risk)** and is safe to approve.',
  ),
  es: screenScript(
    'Ejecuto las herramientas de cribado contra las listas consolidadas de OFAC, EU y UN, y después un escaneo de medios adversos.',
    'Cribado completado. **Sin coincidencias de sanciones** en las listas de OFAC, EU y UN, y sin menciones en medios adversos. Junto con el pasaporte verificado, este caso obtiene **18/100 (riesgo bajo)** y puede aprobarse con seguridad.',
  ),
};

const riskScript = (reasoning: string, breakdown: string): FixtureScript => [
  {
    event: { type: 'reasoning', delta: reasoning },
    delayMs: 300,
  },
  {
    event: { type: 'text', delta: breakdown },
    delayMs: 200,
  },
  { type: 'done' },
];

const RISK_SCRIPT: Localized<FixtureScript> = {
  en: riskScript(
    'Breaking the 18/100 score into its components.',
    'The score combines four signals:\n\n- **Document authenticity** — MRZ checksum and security features passed (+0)\n- **Identity match** — name and date of birth consistent across sources (+3)\n- **Screening** — no sanctions or adverse media hits (+0)\n- **Profile** — first-time applicant, low-risk jurisdiction (+15)\n\nAnything under 30 is auto-recommended for approval with a standard 12-month review.',
  ),
  es: riskScript(
    'Desgloso la puntuación de 18/100 en sus componentes.',
    'La puntuación combina cuatro señales:\n\n- **Autenticidad del documento** — checksum del MRZ y elementos de seguridad superados (+0)\n- **Coincidencia de identidad** — nombre y fecha de nacimiento consistentes entre fuentes (+3)\n- **Cribado** — sin coincidencias de sanciones ni de medios adversos (+0)\n- **Perfil** — solicitante nuevo, jurisdicción de riesgo bajo (+15)\n\nTodo lo que queda por debajo de 30 se recomienda automáticamente para aprobación con una revisión estándar a 12 meses.',
  ),
};

export const CASE_CHAT_ROUTES: FixtureRoute[] = [
  {
    match: /sanction|screen|check|scan|sanción|sancion|cribado|verificar/i,
    script: SCREEN_SCRIPT,
  },
  {
    match: /risk|score|why|low|riesgo|puntuación|bajo/i,
    script: RISK_SCRIPT,
  },
];

export const CASE_CHAT_FALLBACK: Localized<FixtureScript> = {
  en: [
    {
      event: {
        type: 'text',
        delta:
          'I can investigate this case for you — try **"Run a sanctions screen"** or ask **why the risk score is low**.',
      },
      delayMs: 250,
    },
    { type: 'done' },
  ],
  es: [
    {
      event: {
        type: 'text',
        delta:
          'Puedo investigar este caso por ti — prueba **«Ejecuta un cribado de sanciones»** o pregunta **por qué la puntuación de riesgo es baja**.',
      },
      delayMs: 250,
    },
    { type: 'done' },
  ],
};
