import type { Locale } from '../i18n/i18n';

export interface Country {
  /** ISO 3166-1 alpha-3. */
  code: string;
  en: string;
  es: string;
}

export function countryLabel(country: Country, locale: Locale): string {
  return country[locale];
}

/** Countries offered in the onboarding form (alphabetical by English name). */
export const COUNTRIES: Country[] = [
  { code: 'ARG', en: 'Argentina', es: 'Argentina' },
  { code: 'AUS', en: 'Australia', es: 'Australia' },
  { code: 'AUT', en: 'Austria', es: 'Austria' },
  { code: 'BEL', en: 'Belgium', es: 'Bélgica' },
  { code: 'BRA', en: 'Brazil', es: 'Brasil' },
  { code: 'CAN', en: 'Canada', es: 'Canadá' },
  { code: 'CHL', en: 'Chile', es: 'Chile' },
  { code: 'CHN', en: 'China', es: 'China' },
  { code: 'COL', en: 'Colombia', es: 'Colombia' },
  { code: 'CRI', en: 'Costa Rica', es: 'Costa Rica' },
  { code: 'CZE', en: 'Czech Republic', es: 'Chequia' },
  { code: 'DNK', en: 'Denmark', es: 'Dinamarca' },
  { code: 'DOM', en: 'Dominican Republic', es: 'República Dominicana' },
  { code: 'ECU', en: 'Ecuador', es: 'Ecuador' },
  { code: 'EGY', en: 'Egypt', es: 'Egipto' },
  { code: 'FIN', en: 'Finland', es: 'Finlandia' },
  { code: 'FRA', en: 'France', es: 'Francia' },
  { code: 'DEU', en: 'Germany', es: 'Alemania' },
  { code: 'GRC', en: 'Greece', es: 'Grecia' },
  { code: 'GTM', en: 'Guatemala', es: 'Guatemala' },
  { code: 'IND', en: 'India', es: 'India' },
  { code: 'IDN', en: 'Indonesia', es: 'Indonesia' },
  { code: 'IRL', en: 'Ireland', es: 'Irlanda' },
  { code: 'ISR', en: 'Israel', es: 'Israel' },
  { code: 'ITA', en: 'Italy', es: 'Italia' },
  { code: 'JPN', en: 'Japan', es: 'Japón' },
  { code: 'MEX', en: 'Mexico', es: 'México' },
  { code: 'MAR', en: 'Morocco', es: 'Marruecos' },
  { code: 'NLD', en: 'Netherlands', es: 'Países Bajos' },
  { code: 'NZL', en: 'New Zealand', es: 'Nueva Zelanda' },
  { code: 'NGA', en: 'Nigeria', es: 'Nigeria' },
  { code: 'NOR', en: 'Norway', es: 'Noruega' },
  { code: 'PAN', en: 'Panama', es: 'Panamá' },
  { code: 'PER', en: 'Peru', es: 'Perú' },
  { code: 'PHL', en: 'Philippines', es: 'Filipinas' },
  { code: 'POL', en: 'Poland', es: 'Polonia' },
  { code: 'PRT', en: 'Portugal', es: 'Portugal' },
  { code: 'ROU', en: 'Romania', es: 'Rumanía' },
  { code: 'SAU', en: 'Saudi Arabia', es: 'Arabia Saudita' },
  { code: 'SGP', en: 'Singapore', es: 'Singapur' },
  { code: 'ZAF', en: 'South Africa', es: 'Sudáfrica' },
  { code: 'KOR', en: 'South Korea', es: 'Corea del Sur' },
  { code: 'ESP', en: 'Spain', es: 'España' },
  { code: 'SWE', en: 'Sweden', es: 'Suecia' },
  { code: 'CHE', en: 'Switzerland', es: 'Suiza' },
  { code: 'THA', en: 'Thailand', es: 'Tailandia' },
  { code: 'TUR', en: 'Turkey', es: 'Turquía' },
  { code: 'ARE', en: 'United Arab Emirates', es: 'Emiratos Árabes Unidos' },
  { code: 'GBR', en: 'United Kingdom', es: 'Reino Unido' },
  { code: 'USA', en: 'United States', es: 'Estados Unidos' },
  { code: 'URY', en: 'Uruguay', es: 'Uruguay' },
  { code: 'VNM', en: 'Vietnam', es: 'Vietnam' },
];
