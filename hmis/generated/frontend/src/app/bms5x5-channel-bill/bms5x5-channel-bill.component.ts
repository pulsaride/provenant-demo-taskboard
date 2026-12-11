import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-bms5x5-channel-bill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Channel Payment Receipt</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Consultant</label>
      <label>:</label>
      <label>Date / Time</label>
      <label>:</label>
      <label>-</label>
      <label>Room No.</label>
      <label>:</label>
      <label>Name</label>
      <label>:</label>
      <label>Gender / Age </label>
      <label>:</label>
      <label>Phone</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billFeesWIthoutZeroValue not emitted: repeat_source_unproven -->
      <label>Session Name</label>
      <label>:</label>
      <label>Bill No</label>
      <label>:</label>
      <label>Issued By</label>
      <label>:</label>
      <label>Billed By</label>
      <label>:</label>
      <label>Printed By</label>
      <label>:</label>
      <label>Bill ID :</label>
      <!-- TODO(widget): p:graphicImage bound to createBarcodeCode128 not emitted: widget_not_proven -->
      <!-- TODO(widget): ui:repeat bound to cc.attrs.payments not emitted: repeat_source_unproven -->
    </form>
  `,
})
export class Bms5x5ChannelBillComponent {
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(private readonly fb: FormBuilder) {}
}
