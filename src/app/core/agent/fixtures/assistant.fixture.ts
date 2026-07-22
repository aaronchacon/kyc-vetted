import type { FixtureScript } from '@ng-agentic/core';
import type { Locale, Localized } from '../../i18n/i18n';
import type { FixtureRoute } from '../routed-fixture';

const chunks = (text: string): FixtureScript =>
  text
    .split(/(?<= )/)
    .reduce<string[]>((acc, w, i) => {
      if (i % 4 === 0) acc.push(w);
      else acc[acc.length - 1] += w;
      return acc;
    }, [])
    .map((delta) => ({ event: { type: 'text' as const, delta }, delayMs: 90 }));

const answer = (reasoning: string, text: string): FixtureScript => [
  { event: { type: 'reasoning', delta: reasoning }, delayMs: 350 },
  ...chunks(text),
  { type: 'done' },
];

const localized = (
  byLocale: Record<Locale, [reasoning: string, text: string]>,
): Localized<FixtureScript> => ({
  en: answer(...byLocale.en),
  es: answer(...byLocale.es),
});

export const ASSISTANT_SUGGESTIONS: Localized<string[]> = {
  en: ['Why do you need my passport?', 'Is my data safe?', 'How long does this take?'],
  es: ['¿Por qué necesitan mi pasaporte?', '¿Están seguros mis datos?', '¿Cuánto tarda esto?'],
};

export const ASSISTANT_ROUTES: FixtureRoute[] = [
  {
    match: /passport|pasaporte|document|why.*(need|ask)|por qué|para qué/i,
    script: localized({
      en: [
        'The user is asking about the legal basis for document collection. Grounding the answer in AML/KYC obligations.',
        "We're required by **anti-money-laundering (AML) regulations** to verify the identity of every customer. Your passport lets us confirm your legal name, nationality and date of birth against official records. It's used only for verification — never for marketing.",
      ],
      es: [
        'El usuario pregunta por la base legal de la recogida de documentos. Fundamento la respuesta en las obligaciones de AML/KYC.',
        'La **normativa contra el blanqueo de capitales (AML)** nos obliga a verificar la identidad de cada cliente. Tu pasaporte nos permite confirmar tu nombre legal, nacionalidad y fecha de nacimiento contra registros oficiales. Se usa únicamente para la verificación — nunca con fines comerciales.',
      ],
    }),
  },
  {
    match: /safe|secur|stor|privacy|data|seguro|datos|privacidad/i,
    script: localized({
      en: [
        'Data-handling question. Answering with the retention and access policy.',
        'Your documents are encrypted in transit and at rest, stored in the EU, and automatically deleted **90 days** after your case is closed. Only compliance officers can access them, and every access is logged.',
      ],
      es: [
        'Pregunta sobre el tratamiento de datos. Respondo con la política de retención y acceso.',
        'Tus documentos se cifran en tránsito y en reposo, se almacenan en la UE y se eliminan automáticamente **90 días** después de cerrarse tu caso. Solo los oficiales de cumplimiento pueden acceder a ellos, y cada acceso queda registrado.',
      ],
    }),
  },
  {
    match: /how long|take|time|slow|wait|cuánto|tarda|tiempo/i,
    script: localized({
      en: [
        'Timing question. Quoting the standard SLA.',
        "Most verifications finish in **under 2 minutes**. If your case needs manual review by a compliance officer it can take up to 24 hours — we'll email you either way.",
      ],
      es: [
        'Pregunta sobre plazos. Cito el SLA estándar.',
        'La mayoría de las verificaciones terminan en **menos de 2 minutos**. Si tu caso requiere revisión manual por un oficial de cumplimiento, puede tardar hasta 24 horas — en cualquier caso te avisaremos por correo electrónico.',
      ],
    }),
  },
];

export const ASSISTANT_FALLBACK: Localized<FixtureScript> = localized({
  en: [
    'General question — offering the topics I can help with.',
    'I can help with questions about this verification — for example **why we ask for documents**, **how your data is handled**, or **how long review takes**.',
  ],
  es: [
    'Pregunta general — ofrezco los temas en los que puedo ayudar.',
    'Puedo ayudarte con dudas sobre esta verificación — por ejemplo **por qué pedimos documentos**, **cómo se tratan tus datos** o **cuánto tarda la revisión**.',
  ],
});
