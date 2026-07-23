import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { injectTexts } from '../../../core/i18n/i18n';
import { AuditLogService } from '../../../core/services/audit-log.service';
import { CONSOLE_I18N } from '../console.i18n';

/**
 * The traceability proof: every action on every case — AI extraction and
 * screening, human decisions — on one timestamped record, newest first.
 * Live events (wizard submit, drawer decisions) appear here immediately.
 */
@Component({
  selector: 'app-audit-log',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './audit-log.html',
  styleUrl: './audit-log.scss',
})
export class AuditLogPage {
  protected readonly text = injectTexts(CONSOLE_I18N);
  protected readonly events = inject(AuditLogService).events;
}
