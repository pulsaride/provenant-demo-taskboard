import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-store-variant-report',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): panel_group_attribute:id -->
      <!-- TODO(widget): p:dataTable bound to variantAdjustment.stockVarientBillItems not emitted: table_attributes_unsupported (column:headerText) -->
    </form>
  `,
})
export class StoreVariantReportComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
