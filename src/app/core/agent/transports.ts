import { InjectionToken, type Signal, inject } from '@angular/core';
import type { AgentTransport } from '@ng-agentic/core';
import type { Locale } from '../i18n/i18n';
import { LocaleService } from '../i18n/locale.service';
import type { CaseSnapshot } from '../models/case-snapshot';
import {
  createDynamicFixtureTransport,
  createLocalizedFixtureTransport,
  createRoutedFixtureTransport,
} from './routed-fixture';
import { buildApprovalScript } from './fixtures/approval.fixture';
import { buildCaseChatScript } from './fixtures/case-chat.fixture';
import { buildSummaryScript } from './fixtures/summary.fixture';
import { ASSISTANT_FALLBACK, ASSISTANT_ROUTES } from './fixtures/assistant.fixture';
import { EXTRACTION_SCRIPT } from './fixtures/extraction.fixture';

/**
 * One transport per agent surface, all locale-aware. Fixture-backed today;
 * Phase 2 swaps these factories for SSE transports hitting Supabase Edge
 * Functions — nothing else in the app changes.
 *
 * Assistant and extraction are case-independent (tokens); summary, approval
 * and case chat are built PER CASE from a snapshot signal, so their copy
 * always cites the real applicant, residence, document and risk.
 */
export const ASSISTANT_TRANSPORT = new InjectionToken<AgentTransport>('ASSISTANT_TRANSPORT', {
  factory: () =>
    createRoutedFixtureTransport(
      inject(LocaleService).locale,
      ASSISTANT_ROUTES,
      ASSISTANT_FALLBACK,
    ),
});

export const EXTRACTION_TRANSPORT = new InjectionToken<AgentTransport>('EXTRACTION_TRANSPORT', {
  factory: () => createLocalizedFixtureTransport(inject(LocaleService).locale, EXTRACTION_SCRIPT),
});

export function createSummaryTransport(
  snapshot: Signal<CaseSnapshot>,
  locale: Signal<Locale>,
): AgentTransport {
  return createDynamicFixtureTransport(() =>
    buildSummaryScript(snapshot(), locale()),
  );
}

export function createApprovalTransport(
  snapshot: Signal<CaseSnapshot>,
  locale: Signal<Locale>,
): AgentTransport {
  return createDynamicFixtureTransport(() =>
    buildApprovalScript(snapshot(), locale()),
  );
}

export function createCaseChatTransport(
  snapshot: Signal<CaseSnapshot>,
  locale: Signal<Locale>,
): AgentTransport {
  return createDynamicFixtureTransport((input) =>
    buildCaseChatScript(input.message, snapshot(), locale()),
  );
}
