import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-opd-cc-bill-print-ruhunu-old',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.cancelledBill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.refundedBill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.cancelledBill.billItems not emitted: repeat_source_unproven -->
      <!-- TODO(widget): h:dataTable bound to cc.attrs.bill.refundedBill.billItems not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class OpdCcBillPrintRuhunuOldComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
