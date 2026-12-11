import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bms-channel-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Channel Payment Receipt</label>
      <label>--------------------------------------------</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Consultant</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>App. Date</label>
      <label>:</label>
      <label>App. Time</label>
      <label>:</label>
      <label>Room No.</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billFeesWIthoutZeroValue not emitted: repeat_source_unproven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Name</label>
      <label>:</label>
      <label>Gender / Age </label>
      <label>:</label>
      <label>Phone</label>
      <label>:</label>
      <label>Session Name</label>
      <label>:</label>
      <label>Bill No</label>
      <label>:</label>
      <label>Booking At</label>
      <label>:</label>
      <label>Booked by</label>
      <label>:</label>
      <label>Paid At</label>
      <label>:</label>
      <label>Cashier:</label>
      <label>:</label>
      <label>Cashier Sign</label>
      <label>:</label>
      <label>...............................</label>
      <!-- TODO(widget): p:graphicImage bound to createBarcodeCode128 not emitted: widget_not_proven -->
      <label>--------------------------------------------</label>
    </form>
  `,
})
export class BmsChannelBillComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
