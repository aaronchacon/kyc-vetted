import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { injectTexts } from '../../../core/i18n/i18n';
import { Provenance } from '../../../core/models/case.model';
import { PROVENANCE_CHIP_I18N } from './provenance-chip.i18n';

/** Visual variant per provenance — typed against the model, no loose strings. */
const CHIP_CLASSES: Record<Provenance, string> = {
  [Provenance.Ai]: 'chip chip--ai',
  [Provenance.Human]: 'chip chip--human',
  [Provenance.Empty]: 'chip chip--empty',
};

/** Tiny badge telling who produced a field value: the AI, the human, or nobody. */
@Component({
  selector: 'app-provenance-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './provenance-chip.html',
  styleUrl: './provenance-chip.scss',
})
export class ProvenanceChip {
  readonly provenance = input.required<Provenance>();

  private readonly text = injectTexts(PROVENANCE_CHIP_I18N);

  protected readonly chip = computed(() => ({
    className: CHIP_CLASSES[this.provenance()],
    label: this.text()[this.provenance()],
  }));
}
