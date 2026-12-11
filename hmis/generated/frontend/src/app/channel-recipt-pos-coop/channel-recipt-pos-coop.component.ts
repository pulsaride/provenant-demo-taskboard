import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ConversationContext } from '../api/conversation';

@Component({
  selector: 'app-channel-recipt-pos-coop',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <!-- TODO(ui_text): component_library_not_modelled -->
      <!-- TODO(ui_text): component_library_not_modelled -->
      <label>Channell Bill</label>
      <label>(Customer Copy)</label>
      <label>--------------------------</label>
      <label>Number</label>
      <label>:</label>
      <!-- TODO(widget): ui:repeat bound to cc.attrs.bill.billItems not emitted: repeat_source_unproven -->
      <label>Name</label>
      <label>:</label>
      <label>Ref. Number</label>
      <label>:</label>
      <label>Phone</label>
      <label>:</label>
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
      <label>VAT(15%)</label>
      <label>:</label>
      <label>Total</label>
      <label>:</label>
      <label>Session Name</label>
      <label>:</label>
      <label>Bill At</label>
      <label>:</label>
      <label>Cashier Sign.</label>
      <label>:</label>
      <label>...............................</label>
      <label>Cashier Name</label>
      <label>:</label>
      <span>{{ displayValues.code }}</span>
      <label>Vat Register No</label>
      <label>:</label>
      <label>409198465-2525</label>
    </form>
  `,
})
export class ChannelReciptPosCoopComponent {
  // TODO(display): values come from the legacy bean properties; not extracted yet
  protected readonly displayValues: { code: string } = { code: '' };
  protected readonly form = this.fb.nonNullable.group({
  });


  constructor(
    private readonly fb: FormBuilder,
    protected readonly conversation: ConversationContext,
  ) {}
}
