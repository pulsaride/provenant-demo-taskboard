import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bundles-professional-payments-opd',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to cc.attrs.bundle.reportTemplateRows not emitted: repeat_source_unproven -->
      <!-- TODO(p:commandButton class=m-1 event=action) bound to billSearch.navigateToViewOpdProfessionalPaymentsDone: ajax_attribute_unsupported:class -->
    </form>
  `,
})
export class BundlesProfessionalPaymentsOpdComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
