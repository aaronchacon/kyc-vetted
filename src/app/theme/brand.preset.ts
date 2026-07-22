import { Base, definePreset, type Preset } from '@ng-agentic/themes';

/**
 * KYC Vetted brand: Base preset with a fintech slate-ink primary.
 * The red→violet AI accent from Base is kept as-is — it is the visual
 * language for "the AI did this" across the whole demo.
 */
export const BrandPreset: Preset = definePreset(Base, {
  semantic: {
    colorScheme: {
      light: {
        primary: {
          color: '#1e293b',
          hoverColor: '#0f172a',
        },
      },
      dark: {
        primary: {
          color: '#e2e8f0',
          hoverColor: '#f8fafc',
        },
      },
    },
  },
});
