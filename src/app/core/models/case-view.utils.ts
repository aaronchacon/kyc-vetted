/**
 * Pure presentation helpers for case data — no Angular, no state.
 */

/** Risk buckets used for badges and filtering. */
export const RiskLevel = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;
export type RiskLevel = (typeof RiskLevel)[keyof typeof RiskLevel];

const MEDIUM_RISK_THRESHOLD = 30;
const HIGH_RISK_THRESHOLD = 60;

export function riskLevel(risk: number): RiskLevel {
  if (risk < MEDIUM_RISK_THRESHOLD) return RiskLevel.Low;
  if (risk < HIGH_RISK_THRESHOLD) return RiskLevel.Medium;
  return RiskLevel.High;
}
