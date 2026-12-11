import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-five-five-paper-with-headings-for-handover-reprint-view',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.bundle.selectedBundles not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bundle.selectedBundles not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bundle.reportTemplateRows not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class FiveFivePaperWithHeadingsForHandoverReprintViewComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
