import { InjectionToken, inject } from '@angular/core';
import type { AgentTransport } from '@ng-agentic/core';
import { LocaleService } from '../i18n/locale.service';
import { createLocalizedFixtureTransport, createRoutedFixtureTransport } from './routed-fixture';
import { APPROVAL_SCRIPT } from './fixtures/approval.fixture';
import { CASE_CHAT_FALLBACK, CASE_CHAT_ROUTES } from './fixtures/case-chat.fixture';
import { ASSISTANT_FALLBACK, ASSISTANT_ROUTES } from './fixtures/assistant.fixture';
import { EXTRACTION_SCRIPT } from './fixtures/extraction.fixture';
import { SUMMARY_SCRIPT } from './fixtures/summary.fixture';

/**
 * One transport per agent surface, all locale-aware. Fixture-backed today;
 * Phase 2 swaps these factories for SSE transports hitting Supabase Edge
 * Functions — nothing else in the app changes.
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

export const CASE_CHAT_TRANSPORT = new InjectionToken<AgentTransport>('CASE_CHAT_TRANSPORT', {
  factory: () =>
    createRoutedFixtureTransport(
      inject(LocaleService).locale,
      CASE_CHAT_ROUTES,
      CASE_CHAT_FALLBACK,
    ),
});

export const APPROVAL_TRANSPORT = new InjectionToken<AgentTransport>('APPROVAL_TRANSPORT', {
  factory: () => createLocalizedFixtureTransport(inject(LocaleService).locale, APPROVAL_SCRIPT),
});

export const SUMMARY_TRANSPORT = new InjectionToken<AgentTransport>('SUMMARY_TRANSPORT', {
  factory: () => createLocalizedFixtureTransport(inject(LocaleService).locale, SUMMARY_SCRIPT),
});
