import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-report-bill-fee-grouped-by-category-bill-type-atomic-and-to-department',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): p:dataTable bound to reportTemplateController.reportTemplateRowBundle.reportTemplateRows not emitted: endpoint_not_available -->
    </form>
  `,
})
export class ReportBillFeeGroupedByCategoryBillTypeAtomicAndToDepartmentComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
