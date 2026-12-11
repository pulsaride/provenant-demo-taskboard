import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bms-channel-bill-5x5',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Channel Payment Receipt</label>
      <label>Consultant</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Name</label>
      <label>:</label>
      <label>App. Date</label>
      <label>:</label>
      <label>Sex / Age </label>
      <label>:</label>
      <label>Phone</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billFeesWIthoutZeroValue not emitted: repeat_source_unproven -->
      <label>Session</label>
      <label>:</label>
      <label>Bill No</label>
      <label>:</label>
      <label>Bill At</label>
      <label>:</label>
      <label>Cashier</label>
      <label>:</label>
      <!-- TODO(widget): p:graphicImage bound to createBarcodeCode128 not emitted: widget_not_proven -->
    </form>
  `,
})
export class BmsChannelBill5x5Component {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
