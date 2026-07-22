import type { Localized } from '../../../core/i18n/i18n';

const EN = {
  ai: '✦ AI-filled',
  human: 'Edited by you',
  empty: '—',
};

export const PROVENANCE_CHIP_I18N: Localized<typeof EN> = {
  en: EN,
  es: {
    ai: '✦ Rellenado por IA',
    human: 'Editado por ti',
    empty: '—',
  },
};
