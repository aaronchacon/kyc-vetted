import type { Localized } from '../../../core/i18n/i18n';

const EN = {
  fixtureMode: 'fixture mode',
  progressAria: 'Progress',
  steps: ['Identity', 'Document', 'Verification', 'Review'],
  success: {
    title: "You're verified — pending review",
    beforeId: 'Case',
    afterId:
      'was created. A compliance officer will take the final decision — usually within 24 hours.',
    cta: 'Open the compliance console →',
  },
  sidebarTitle: 'KYC Vetted Assistant',
  chat: {
    emptyTitle: 'Questions about your verification?',
    placeholder: 'Ask the assistant',
  },
};

export const WIZARD_I18N: Localized<typeof EN> = {
  en: EN,
  es: {
    fixtureMode: 'modo fixture',
    progressAria: 'Progreso',
    steps: ['Identidad', 'Documento', 'Verificación', 'Revisión'],
    success: {
      title: 'Verificación completada — pendiente de revisión',
      beforeId: 'El caso',
      afterId:
        'fue creado. Un oficial de cumplimiento tomará la decisión final — normalmente en menos de 24 horas.',
      cta: 'Abrir la consola de cumplimiento →',
    },
    sidebarTitle: 'Asistente de KYC Vetted',
    chat: {
      emptyTitle: '¿Dudas sobre tu verificación?',
      placeholder: 'Pregunta al asistente',
    },
  },
};
